/**
 * Client-side analytics — two channels.
 *
 * `safeTrack()` wraps @vercel/analytics with a try/catch, since a blocked
 * script (adblock, privacy mode) must never break the calling component.
 * Previously every caller re-implemented this same try/catch inline.
 *
 * `trackFunnel()` additionally beacons to our own POST /api/funnel. It exists
 * because Vercel Analytics events are unauthenticated and un-joinable to
 * `accounts` — they live only in the Vercel dashboard. This first-party copy
 * lands in Postgres (`funnel_events`) keyed by a stable anon_id, so a later
 * audit can join landing/signup/subscribe behaviour to trial_grants and
 * payment_events, the way logged-in behaviour already can.
 */
import { track as vercelTrack } from '@vercel/analytics';
import Globals from '../global.js';
import { safeGetItem, safeSetItem } from './safeStorage.js';
import { readMockTag } from './mockTag.js';

export function safeTrack(eventName, payload) {
    try {
        vercelTrack(eventName, payload);
    } catch (error) {
        console.debug('Analytics track skipped:', error);
    }
}

const ANON_ID_KEY = 'sqb_anon_id';

/** Stable per-browser id for pre-signup funnel events. Not tied to an account. */
function anonId() {
    try {
        let id = safeGetItem(ANON_ID_KEY);
        if (!id) {
            id = (crypto.randomUUID ? crypto.randomUUID() : `a${Date.now()}${Math.random().toString(16).slice(2)}`);
            safeSetItem(ANON_ID_KEY, id);
        }
        return id;
    } catch (_) {
        return null;
    }
}

/**
 * Credentials for a funnel beacon, when the person already has them.
 *
 * POST /api/funnel has always been able to attribute an event to an account —
 * it verifies the pair against `accounts` the way the engagement beacon does —
 * but nothing here ever sent them, so account_id was NULL on every client-side
 * row and the join to payment_events promised in this file's header did not
 * exist. It matters most late in the funnel: /subscribe is behind a login, so
 * every price and payment event can be attributed, and the anon_id alone dies
 * with a cleared browser or a payment finished on a different device.
 *
 * Read from storage rather than passed in, so no call site has to remember.
 */
function credentials() {
    try {
        const user = JSON.parse(safeGetItem('user') || 'null');
        const sessionToken = safeGetItem('sessionToken');
        if (!user?.username || !sessionToken) return null;
        return { username: user.username, sessionToken };
    } catch (_) {
        return null;
    }
}

/**
 * Beacon a funnel event to the server and mirror it to Vercel Analytics.
 * Best-effort and silent — a blocked or failed beacon must never affect the
 * page a student is using. `session` ({ username, sessionToken }) is for the
 * moment right after sign-up, before the new session reaches storage.
 */
export function trackFunnel(event, props = {}, session = credentials()) {
    safeTrack(event, props);
    try {
        const url = `${Globals.URL}/api/funnel`;
        // The campaign this person last arrived from rides on every event, so any
        // step (signup, /subscribe, pay click, payment) can be grouped by
        // utm_campaign in the admin funnel. An event's own props win.
        const payload = JSON.stringify({
            anon_id: anonId(),
            event,
            props: {
                ...(readTouch() || {}), ...readMockTag(), ...props,
                // An automated browser; the server marks its events.
                ...(navigator.webdriver && { webdriver: true }),
            },
            ...(session || {}),
        });
        if (navigator.sendBeacon) {
            navigator.sendBeacon(url, new Blob([payload], { type: 'application/json' }));
        } else {
            fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: payload,
                keepalive: true,
            }).catch(() => { /* telemetry must never surface to the student */ });
        }
    } catch (_) {
        /* ignore */
    }
}

/**
 * Last-touch campaign memory (added 2026-10-11).
 *
 * `captureLandingAttribution` below records UTM once per browser and only on the
 * landing page, so an email link to /subscribe?utm_campaign=... and every
 * returning visitor were invisible, and nothing could be grouped by campaign.
 * This keeps the most recent tagged visit (any page, any visitor, 30 days) and
 * trackFunnel() attaches it to every event. Only utm_* fields, never personal
 * data. A visit without tags leaves the stored touch alone.
 */
const TOUCH_KEY = 'sqb_touch';
const TOUCH_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const TOUCH_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

function readTouch() {
    try {
        const stored = JSON.parse(safeGetItem(TOUCH_KEY) || 'null');
        if (!stored?.utm || !stored.ts || Date.now() - stored.ts > TOUCH_TTL_MS) return null;
        return stored.utm;
    } catch (_) {
        return null;
    }
}

/** What the server needs to say where a new account came from (both sign-up routes). */
export function signupAttribution() {
    let first = null;
    try { first = JSON.parse(safeGetItem(FIRST_TOUCH_KEY) || 'null'); } catch (_) { /* unknown */ }
    return { anon_id: anonId(), touch: { ...(readTouch() || {}), ...readMockTag() }, ...(first && { first }) };
}

/**
 * Call once at app start. If this page load carries UTM tags, remember them and
 * beacon one `campaign_touch` per distinct touch per tab session.
 */
export function captureTouch() {
    try {
        const params = new URLSearchParams(window.location.search);
        const utm = {};
        for (const key of TOUCH_FIELDS) {
            const value = params.get(key);
            if (value) utm[key] = value.slice(0, 100);
        }
        if (!Object.keys(utm).length) return;
        safeSetItem(TOUCH_KEY, JSON.stringify({ utm, ts: Date.now() }));

        const signature = TOUCH_FIELDS.map((key) => utm[key] || '').join('|');
        try {
            if (window.sessionStorage.getItem('sqb_touch_sent') === signature) return;
            window.sessionStorage.setItem('sqb_touch_sent', signature);
        } catch (_) { /* no session storage: beacon anyway, the server only counts people */ }
        trackFunnel('campaign_touch', { landingPath: window.location.pathname });
    } catch (_) {
        /* attribution is best-effort and must never affect the page */
    }
}

const ATTRIBUTION_KEY = 'sqb_attribution_captured';
// The first visit itself (page, referrer host, channel, utm), kept for sign-up.
const FIRST_TOUCH_KEY = 'sqb_first_touch';
const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

/**
 * Referrer hosts worth naming, newest channel first.
 *
 * The assistants are here because they are already a channel: more visits
 * arrived from ChatGPT and Perplexity last month than from Bing. The raw
 * referrer was being stored, but counting a channel meant eyeballing free text
 * — so `landing_view` now carries a `channel` alongside it and the raw string
 * stays for anything this list gets wrong.
 *
 * Matched on the registrable host and its subdomains, so `www.perplexity.ai`
 * and `search.marginalia.nu` both resolve. Order matters only in that the
 * first match wins.
 */
const REFERRER_CHANNELS = [
    ['ai', ['chatgpt.com', 'openai.com', 'perplexity.ai', 'claude.ai', 'anthropic.com',
        'gemini.google.com', 'copilot.microsoft.com', 'you.com', 'phind.com', 'poe.com']],
    ['search', ['google.', 'bing.com', 'duckduckgo.com', 'yandex.', 'yahoo.', 'ecosia.org',
        'brave.com', 'search.marginalia.nu']],
    ['social', ['t.me', 'telegram.me', 'twitter.com', 'x.com', 'instagram.com', 'facebook.com',
        'linkedin.com', 'tiktok.com', 'snapchat.com', 'reddit.com', 'youtube.com']],
    ['chat', ['whatsapp.com', 'wa.me', 'wa.link']],
];

/**
 * Bucket a referrer into a channel.
 *
 * Returns 'direct' for no referrer, 'internal' for our own pages, and
 * 'other' for a host we do not recognise — never null, so a count of
 * landing_view events by channel always adds up to the total.
 *
 * A caveat worth remembering before trusting the 'ai' number: assistants that
 * open a link inside their own app often send no referrer at all, so this
 * undercounts them and inflates 'direct'. It is a floor, not a measurement.
 * ChatGPT does tag its links (utm_source=chatgpt.com): visitChannel reads that.
 */
export function classifyReferrer(referrer, selfHost = '') {
    if (!referrer) return 'direct';
    let host;
    try {
        host = new URL(referrer).hostname.toLowerCase();
    } catch (_) {
        return 'other';
    }
    if (selfHost && (host === selfHost || host.endsWith(`.${selfHost}`))) return 'internal';
    for (const [channel, hosts] of REFERRER_CHANNELS) {
        // A trailing dot in the pattern ('google.') matches every ccTLD.
        if (hosts.some((h) => (h.endsWith('.')
            ? host === h.slice(0, -1) || host.includes(h)
            : host === h || host.endsWith(`.${h}`)))) {
            return channel;
        }
    }
    return 'other';
}

/** The channel of a visit: an assistant named in utm_source wins over the referrer. */
export function visitChannel({ utmSource = '', referrer = '', selfHost = '' } = {}) {
    const source = String(utmSource || '').toLowerCase();
    if (/^(chatgpt|openai|perplexity|claude|gemini|copilot)$/.test(source)
        || classifyReferrer(`https://${source}`) === 'ai') return 'ai';
    return classifyReferrer(referrer, selfHost);
}

/**
 * Records where a visitor came from — once per browser, on their first ever
 * page, whichever it is (called from main.jsx; `landingPath` says which). Until this, there was no UTM capture and no
 * document.referrer capture anywhere in the frontend (see
 * MONETIZATION_ANALYSIS_2026-08.md §3.5), so signups had no attributable
 * cause and a single riyal spent on ads would have been untraceable.
 *
 * Deliberately fires only once (guarded by localStorage, the same mechanism
 * anonId() uses) rather than on every landing visit — a returning visitor
 * bouncing back to the landing page must never overwrite their true original
 * source with "referrer: smle-question-bank.com".
 */
export function captureLandingAttribution() {
    try {
        // The owner's admin pages are not visits.
        if (window.location.pathname.startsWith('/admin')) return;
        if (safeGetItem(ATTRIBUTION_KEY)) return;
        safeSetItem(ATTRIBUTION_KEY, '1');
        // A browser that is already signed in is not a new visitor.
        if (safeGetItem('sessionToken')) return;

        const params = new URLSearchParams(window.location.search);
        const utm = {};
        for (const key of UTM_PARAMS) {
            const value = params.get(key);
            if (value) utm[key] = value.slice(0, 200);
        }

        const referrer = document.referrer || '';
        const channel = visitChannel({ utmSource: utm.utm_source, referrer, selfHost: window.location.hostname });
        let referrerHost = null;
        try { referrerHost = new URL(referrer).hostname; } catch (_) { /* none */ }
        safeSetItem(FIRST_TOUCH_KEY, JSON.stringify({
            landing: window.location.pathname,
            referrer_host: referrerHost,
            channel,
            utm_source: utm.utm_source,
            utm_medium: utm.utm_medium,
            utm_campaign: utm.utm_campaign,
        }));
        trackFunnel('landing_view', {
            referrer: referrer ? referrer.slice(0, 300) : null,
            channel,
            landingPath: window.location.pathname,
            ...utm,
        });
    } catch (_) {
        /* ignore — attribution is best-effort and must never affect the page */
    }
}
