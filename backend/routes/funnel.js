/**
 * Pre-signup/pre-login funnel events.
 *
 * Everything logged-in is already measurable (login_history, page_engagement,
 * quiz sessions). Landing → signup → trial → paywall → subscribe → payment is
 * not: Vercel Analytics events are unauthenticated and can't be joined to
 * `accounts`, `trial_grants`, or `payment_events`. This table is that missing
 * first-party copy — write-mostly, small, and only ever queried by admin
 * tooling (adminMetricsService.funnelSnapshot) or an audit script.
 *
 * The endpoint is necessarily open (a visitor has no session before signing
 * up), so it whitelists event names and rate-limits by IP rather than trusting
 * the client. `recordFunnelEvent` is exported so server-side events — the
 * paywall 402, which is the one event a client could otherwise suppress by
 * just not sending the beacon — can be written directly without a self HTTP
 * call.
 */
import express from 'express';
import { adminAuth } from '../middleware/adminAuth.js';
import { funnelSnapshot } from '../services/adminMetricsService.js';
import { HEARD_FROM, signupSource, withRequestContext } from '../services/funnelContext.js';
import { logger } from '../utils/observability.js';

const router = express.Router();

/**
 * Every event a client or the server is allowed to record. Anything else is dropped.
 *
 * The whitelist is a security control, not a schedule — but it silently drops
 * unknown names, so an event added to the frontend and not added here is not a
 * gap anyone notices: it is 204 No Content forever. Three had been in that
 * state (`subscribe_plan_select` since the five-plan ladder shipped), which is
 * why funnel.test.js now fails the build when the two lists disagree. Add the
 * name here in the same commit that emits it.
 */
export const FUNNEL_EVENTS = new Set([
    // Added 2026-12-10: the free timed mini mock (/mock-exam/*). props.track
    // is the study track; finish adds score/answered/total/timedOut.
    'mock_exam_start',
    'mock_exam_finish',
    'mock_exam_signup_click',
    'landing_view',
    'landing_cta_signup_click',
    'signup_view',
    'signup_track_selected',
    'signup_otp_sent',
    'signup_otp_verified',
    'signup_otp_failed',
    'trial_started',
    'paywall_hit',
    'subscribe_view',
    // The price ladder a visitor was actually shown, and which tier they moved
    // to. Together these are the denominator and the middle of any price test:
    // subscribe_view says someone arrived, but not what they were quoted, and
    // a price that was never displayed cannot be reconstructed afterwards from
    // env vars that carry no history. See scripts/priceTestReport.js.
    'subscribe_prices_shown',
    'subscribe_plan_select',
    'subscribe_pay_click',
    'payment_success',
    'payment_failed',
    // Added 2026-10-11. `campaign_touch`: a page load that carried UTM tags (any
    // page, once per tab session). `signup_google_created`: written by the
    // SERVER when POST /api/auth/google creates an account (Google sign-ups were
    // not in the funnel at all). `subscribe_form_*`: whether the Moyasar card
    // form actually appeared, did not appear in time, or failed to start.
    'campaign_touch',
    'signup_google_created',
    'subscribe_form_ready',
    'subscribe_form_blocked',
    'subscribe_form_error',
    // Added 2026-11-26: the Android testers offer on the landing page. `view`:
    // the section was on screen (once per tab per state); `click`: one of its
    // buttons or links (props.button); `joined`: the join call succeeded.
    'android_offer_view',
    'android_offer_click',
    'android_offer_joined',
    // Why a card payment did not complete (added 2026-11-26), from the Moyasar
    // form (client: utils/paymentSignals.js). `invalid`: the form rejected a
    // field itself; `created`: Moyasar created a payment (status initiated
    // means it goes on to 3-D Secure); `error`: the form showed an error;
    // `no_session`: back from the gateway while signed out. No card data.
    'subscribe_pay_invalid',
    'subscribe_pay_created',
    'subscribe_pay_error',
    'payment_return_no_session',
    // Added 2026-11-27: a click on a link to one of the SQB Telegram channels.
    // props.track is the channel (medical | nursing | dental), props.placement
    // where the link sat (landing, hub, result_nudge, public_page, contact,
    // footer, study_home, mock_result). Client: utils/telegramClick.js.
    'telegram_channel_click',
    // Added 2026-12-10: continuing an unfinished quiz. `shown`: a new quiz was
    // refused because one is still open (402 unanswered_backlog; deliberately
    // not a paywall_hit); props.has_saved says whether this browser could offer
    // it back. `resume_click`: "continue your quiz" (props.placement hub |
    // backlog). Both carry answered / total.
    'quiz_backlog_shown',
    'quiz_resume_click',
    // Added 2026-12-29: the subscription card under the quiz that used the last
    // free question (ResultSubscribeCard.jsx). `view`: it was on screen; `click`:
    // its button. The visit it makes is subscribe_view with props.from
    // quiz_result; `from` is also banner and paywall (the "free questions used"
    // screen).
    'result_offer_view',
    'result_offer_click',
    // Added 2026-12-29. signup_source: one row per new account (e-mail and Google)
    // with its first visit, written by recordSignupSource below. heard_from: the
    // optional question at sign-up (HeardFrom.jsx), props.answer.
    'signup_source',
    'heard_from',
]);

/** Written by this server alone: a browser that posts one is ignored. */
const SERVER_ONLY = new Set(['signup_source']);

const MAX_PROPS_BYTES = 2000;
const MAX_TEXT_PROP = 150;

/**
 * Second line of defence for the free-text props that can carry gateway text.
 * The client already scrubs (utils/paymentSignals.js), but an old tab or a
 * direct POST need not: cap the length and mask any run of four or more digits.
 */
export function scrubProps(props) {
    const safe = { ...(props ?? {}) };
    for (const key of ['message', 'status']) {
        if (safe[key] == null) continue;
        safe[key] = typeof safe[key] === 'string'
            ? safe[key].slice(0, 1000)
                .replace(/\p{Nd}(?:[^\p{L}\p{Nd}]{0,3}\p{Nd}){3,}/gu, '#')
                .slice(0, MAX_TEXT_PROP)
            : null;
    }
    return safe;
}

/**
 * Best-effort insert — callers (client beacon, subscriptionGuard) must never
 * be blocked or broken by a telemetry failure. Pass `req` whenever there is one:
 * it adds the visitor's country and marks bots.
 */
export async function recordFunnelEvent(db, { accountId = null, anonId = null, event, props = {}, req = null }) {
    if (!FUNNEL_EVENTS.has(event)) return;
    try {
        const safeProps = JSON.stringify(scrubProps(req ? withRequestContext(props, req) : props)).slice(0, MAX_PROPS_BYTES);
        await db.query(
            `INSERT INTO funnel_events (account_id, anon_id, event, props) VALUES ($1, $2, $3, $4::jsonb)`,
            [accountId, anonId ? String(anonId).slice(0, 64) : null, event, safeProps]
        );
    } catch (err) {
        logger.error('[funnel] insert failed:', err.message);
    }
}

/**
 * Where a new account came from: one `signup_source` row. `req.body.first` is
 * the first visit the browser stored; without it, this browser's landing_view
 * answers. Best-effort: it never throws, so sign-up cannot fail on it.
 */
export async function recordSignupSource(db, req, { accountId, method, track }) {
    try {
        const { first, anon_id: anonId } = req.body || {};
        const anon = typeof anonId === 'string' ? anonId.slice(0, 64) : null;
        let landing = null;
        if (!first && anon) {
            const { rows } = await db.query(
                `SELECT props FROM funnel_events WHERE anon_id = $1 AND event = 'landing_view' ORDER BY created_at LIMIT 1`,
                [anon]
            );
            landing = rows[0]?.props || null;
        }
        await recordFunnelEvent(db, {
            accountId, anonId: anon, event: 'signup_source', req,
            props: { method, track, ...signupSource(first, landing) },
        });
    } catch (err) {
        logger.error('[funnel] signup source failed:', err.message);
    }
}

// ── IP rate limit ────────────────────────────────────────────────────────
// In-memory sliding window. Resets on cold start / redeploy — acceptable for
// a best-effort telemetry gate, not a security control. Prevents one client
// from flooding the table; it does not need to be exact.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 60;
const hits = new Map(); // ip -> { count, windowStart }

function rateLimited(ip) {
    const now = Date.now();
    const entry = hits.get(ip);
    if (!entry || now - entry.windowStart > WINDOW_MS) {
        hits.set(ip, { count: 1, windowStart: now });
        return false;
    }
    entry.count += 1;
    return entry.count > MAX_PER_WINDOW;
}

// Occasional sweep so the map doesn't grow unbounded on a long-lived process.
setInterval(() => {
    const now = Date.now();
    for (const [ip, entry] of hits) {
        if (now - entry.windowStart > WINDOW_MS) hits.delete(ip);
    }
}, 5 * 60_000).unref?.();

/**
 * POST /api/funnel   { anon_id, event, props, username?, sessionToken? }
 *
 * Unauthenticated by necessity. If a matching session is presented (the
 * client may not have one yet — that's the whole point of anon_id), the
 * event is attributed to the account too, the same way engagement.js
 * verifies a beacon's claimed identity.
 */
router.post('/', async (req, res) => {
    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    if (rateLimited(ip)) return res.status(204).end();

    const event = req.body?.event;
    if (!FUNNEL_EVENTS.has(event) || SERVER_ONLY.has(event)) return res.status(204).end();

    const anonId = typeof req.body?.anon_id === 'string' ? req.body.anon_id : null;
    const props = (req.body?.props && typeof req.body.props === 'object') ? req.body.props : {};
    if (event === 'heard_from' && !HEARD_FROM.includes(props.answer)) return res.status(204).end();

    let accountId = null;
    const username = req.body?.username;
    const sessionToken = req.headers['authorization']?.startsWith('Bearer ')
        ? req.headers['authorization'].slice(7).trim()
        : req.body?.sessionToken;
    if (username && sessionToken) {
        try {
            const { rows } = await req.db.query(
                'SELECT id, session_token FROM accounts WHERE username = $1', [username]
            );
            if (rows.length && rows[0].session_token === sessionToken) accountId = rows[0].id;
        } catch (_) { /* attribution is best-effort */ }
    }

    await recordFunnelEvent(req.db, { accountId, anonId, event, props, req });
    res.status(204).end();
});

/**
 * GET /admin/funnel?days=30 — event counts for the Growth panel.
 */
router.get('/admin', adminAuth, async (req, res) => {
    const days = Math.min(365, Math.max(1, Number(req.query.days) || 30));
    try {
        const snapshot = await funnelSnapshot(req.db, { days });
        res.json({ success: true, ...snapshot });
    } catch (err) {
        logger.error('[funnel] admin query failed:', err);
        res.status(500).json({ success: false, message: 'Failed to load funnel data' });
    }
});

export default router;
