/**
 * Retention reminder mails: a day-1 and a day-3 e-mail to people who answered at
 * least one question, did not come back and have not paid.
 *
 * WHY: of 128 signups in 30 days (Dec 2026), 56 answered a question, 5 came back
 * after day 1 and 7 paid. The leak is activation and return, not traffic. The
 * owner approved a two-mail test. The wording is in content/reminderMailCopy.js.
 *
 * SAFE BY DEFAULT: nothing is sent unless REMINDER_MAILS_ENABLED=true.
 *
 *   REMINDER_MAILS_ENABLED        'true' to send. Anything else (or unset): the job does nothing.
 *   REMINDER_MAILS_DRY_RUN        'true': count who WOULD get a mail and log only the numbers.
 *                                 Works even when ENABLED is off (that is the way to look before switching on).
 *                                 When both are set, dry run wins: nothing is sent or written.
 *   REMINDER_MAILS_MAX_PER_RUN    most mails in one run (default 20).
 *   REMINDER_MAILS_MAX_PER_DAY    most mails in any rolling 24 hours (default 40, counts this job only).
 *   REMINDER_MAILS_WINDOW_DAYS    only people whose FIRST answer is at most this many days old (default 7), so
 *                                 switching on never sweeps up old dormant accounts.
 *   REMINDER_MAILS_SAUDI_ONLY     'true': only accounts that have logged in from Saudi Arabia (default: all,
 *                                 Saudi accounts first inside the cap).
 *   REMINDER_MAILS_INCLUDE_COMEBACK_AUDIENCE
 *                                 'true': also mail people the existing one-session comeback job covers (default
 *                                 off, so nobody gets two ladders at once; see below).
 *
 * WHO (all must hold): an e-mail address, verified, account active, not opted out, not admin-created, not
 * grandfathered, not the owner's own address, free allowance not spent (those get the trial-ended mail instead),
 * no paid term and no paid payment event, at least one answered question (an attempt row or a "seen on answer"
 * progress row), and NO activity (answer or login) on any later Saudi calendar day than the day of the first answer.
 *
 * OVERLAP: runComebackJob (lifecycleJobs.js) already runs its own day-1/day-3 ladder for accounts with exactly ONE
 * finished quiz. By default those accounts, and any account that already got a comeback mail, are left out here.
 * What remains are the people who answered and left WITHOUT finishing a quiz, or finished several on one day.
 *
 * ONCE PER MAIL TYPE: retention_reminder_log has one row per (account, d1|d3). The row is written BEFORE the send
 * (an INSERT that only one caller can win), the gateway also gets an idempotency key, and a crash between send and
 * stamp therefore cannot send twice. A row stuck in 'claimed' is never retried automatically (at most once); a
 * 'failed' row is retried by a later run, at most 3 attempts in total.
 *
 * d1: first answer at least 24 h ago.
 * d3: first answer at least 72 h ago AND d1 was sent at least 24 h ago, so nobody gets both on the same day.
 *
 * Unsubscribe: the template carries the one-click link (email_opt_out), and opted-out accounts are never selected.
 * All mail goes through services/mailer.js and the central gateway; nothing here talks to a provider.
 */
import { sendRetentionReminderEmail } from './userEmailService.js';
import { OWNER_EMAIL } from '../config/recipients.js';
import { logger } from '../utils/observability.js';
import { LEGACY_FREE_QUESTION_ALLOWANCE } from './paymentService.js';

export const REMINDER_STAGES = Object.freeze(['d1', 'd3']);
export const REMINDER_MAX_ATTEMPTS = 3;
const MIN_AGE_HOURS = { d1: 24, d3: 72 };
const D3_AFTER_D1_HOURS = 24;

// ── table ──────────────────────────────────────────────────────────────────

export const REMINDER_LOG_DDL = Object.freeze([
    `CREATE TABLE IF NOT EXISTS retention_reminder_log (
        account_id     INTEGER     NOT NULL,
        mail_type      TEXT        NOT NULL,
        status         TEXT        NOT NULL DEFAULT 'claimed',
        attempts       INTEGER     NOT NULL DEFAULT 1,
        claimed_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        sent_at        TIMESTAMPTZ,
        gateway_status TEXT,
        error          TEXT,
        PRIMARY KEY (account_id, mail_type)
    )`,
    `CREATE INDEX IF NOT EXISTS idx_retention_reminder_log_claimed ON retention_reminder_log (claimed_at)`,
]);

/** First key of pg_advisory_xact_lock for this DDL (see progressResetService: concurrent cold starts collide on the catalog). */
export const REMINDER_LOG_DDL_LOCK_KEY = 7_731_0043;

/** Creates the log table (idempotent). Called from bootstrapAll() after a SCHEMA_BOOTSTRAP_VERSION bump. */
export async function ensureReminderMailLogTable(pool) {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        await client.query('SELECT pg_advisory_xact_lock($1)', [REMINDER_LOG_DDL_LOCK_KEY]);
        for (const sql of REMINDER_LOG_DDL) await client.query(sql);
        await client.query('COMMIT');
    } catch (err) {
        await client.query('ROLLBACK').catch(() => {});
        throw err;
    } finally {
        client.release();
    }
}

// ── configuration ──────────────────────────────────────────────────────────

const isTrue = (v) => String(v ?? '').trim().toLowerCase() === 'true';
const positiveInt = (v, fallback) => {
    const n = Number.parseInt(String(v ?? ''), 10);
    return Number.isFinite(n) && n > 0 ? n : fallback;
};

export function reminderConfig(env = process.env) {
    return {
        enabled: isTrue(env.REMINDER_MAILS_ENABLED),
        dryRun: isTrue(env.REMINDER_MAILS_DRY_RUN),
        maxPerRun: positiveInt(env.REMINDER_MAILS_MAX_PER_RUN, 20),
        maxPerDay: positiveInt(env.REMINDER_MAILS_MAX_PER_DAY, 40),
        windowDays: positiveInt(env.REMINDER_MAILS_WINDOW_DAYS, 7),
        saudiOnly: isTrue(env.REMINDER_MAILS_SAUDI_ONLY),
        includeComebackAudience: isTrue(env.REMINDER_MAILS_INCLUDE_COMEBACK_AUDIENCE),
    };
}

// ── who is due ─────────────────────────────────────────────────────────────

/**
 * SQL of the audience of one stage. Params: $1 owner address, $2 min age (hours), $3 max age (hours),
 * $4 saudiOnly (bool), $5 max attempts, $6 hours after d1 (d3 only; ignored for d1).
 * Timestamps in the answer tables are UTC-naive, so every comparison is against NOW() AT TIME ZONE 'UTC', and the
 * Saudi calendar day is UTC+3 (same rule as the daily signups report).
 */
export function audienceSql(stage, { includeComebackAudience = false } = {}) {
    const comeback = includeComebackAudience ? '' : `
           AND a.comeback_email_stage IS NULL
           AND (SELECT COUNT(*) FROM user_quiz_sessions s
                 WHERE s.user_id = a.id AND s.end_time IS NOT NULL) <> 1`;
    const d3Gate = stage === 'd3' ? `
           AND EXISTS (SELECT 1 FROM retention_reminder_log l1
                        WHERE l1.account_id = b.id AND l1.mail_type = 'd1' AND l1.status = 'sent'
                          AND l1.sent_at <= NOW() - make_interval(hours => $6::int))` : '';
    return `
        WITH base AS (
            SELECT a.id, a.username, a.email, a.track, a.preferred_lang, fa.first_at,
                   (date_trunc('day', fa.first_at + INTERVAL '3 hours') + INTERVAL '1 day' - INTERVAL '3 hours') AS next_day_start,
                   EXISTS (SELECT 1 FROM login_history h WHERE h.user_id = a.id AND h.country = 'SA') AS saudi
              FROM accounts a
             CROSS JOIN LATERAL (
                   SELECT LEAST(
                       (SELECT MIN(attempted_at) FROM user_question_attempts WHERE user_id = a.id),
                       (SELECT MIN(completed_at) FROM user_question_progress WHERE user_id = a.id)
                   ) AS first_at
             ) fa
             WHERE fa.first_at IS NOT NULL
               AND a.email IS NOT NULL AND a.email <> ''
               AND a.email_verified = TRUE
               AND a.isactive = TRUE
               AND COALESCE(a.email_opt_out, FALSE) = FALSE
               AND a.is_admin_created = FALSE
               AND a.grandfathered_at IS NULL
               AND LOWER(a.email) <> LOWER($1)
               AND COALESCE(a.free_questions_used, 0) < COALESCE(a.free_allowance, ${LEGACY_FREE_QUESTION_ALLOWANCE})
               AND NOT (a.subscription_status = 'active' AND a.subscription_expiry_date > NOW())
               AND NOT EXISTS (
                     SELECT 1 FROM payment_events pe
                      WHERE pe.account_id = a.id AND pe.status = 'paid'
                        AND pe.livemode IS DISTINCT FROM FALSE)${comeback}
        )
        SELECT b.id, b.username, b.email, b.track, b.preferred_lang, b.first_at, b.saudi
          FROM base b
         WHERE b.first_at <= (NOW() AT TIME ZONE 'UTC') - make_interval(hours => $2::int)
           AND b.first_at >= (NOW() AT TIME ZONE 'UTC') - make_interval(hours => $3::int)
           AND ($4::boolean = FALSE OR b.saudi)
           AND NOT EXISTS (SELECT 1 FROM user_question_attempts x WHERE x.user_id = b.id AND x.attempted_at >= b.next_day_start)
           AND NOT EXISTS (SELECT 1 FROM user_question_progress x WHERE x.user_id = b.id AND x.completed_at >= b.next_day_start)
           AND NOT EXISTS (SELECT 1 FROM login_history x WHERE x.user_id = b.id AND x.login_time >= b.next_day_start)
           AND NOT EXISTS (SELECT 1 FROM retention_reminder_log l
                            WHERE l.account_id = b.id AND l.mail_type = '${stage}'
                              AND NOT (l.status = 'failed' AND l.attempts < $5::int))${d3Gate}
         ORDER BY b.saudi DESC, b.first_at ASC, b.id ASC`;
}

async function audience(db, stage, cfg) {
    const maxAgeDays = stage === 'd3' ? cfg.windowDays + 3 : cfg.windowDays;
    const params = [OWNER_EMAIL, MIN_AGE_HOURS[stage], maxAgeDays * 24, cfg.saudiOnly, REMINDER_MAX_ATTEMPTS];
    if (stage === 'd3') params.push(D3_AFTER_D1_HOURS); // $6 exists only in the d3 SQL (an unused parameter is an error)
    const { rows } = await db.query(audienceSql(stage, cfg), params);
    return rows;
}

/** Mails this job sent or has in flight in the last 24 hours (for the daily cap). */
async function sentLast24h(db) {
    const { rows } = await db.query(
        `SELECT COUNT(*)::int AS n FROM retention_reminder_log
          WHERE claimed_at >= NOW() - INTERVAL '24 hours' AND status IN ('claimed', 'sent')`);
    return rows[0]?.n ?? 0;
}

// ── the job ────────────────────────────────────────────────────────────────

/**
 * @param {{query: Function}} db
 * @param {{outOfTime?: () => boolean, env?: object, force?: 'dry'|null, send?: Function}} [opts]
 *        `force: 'dry'` is the admin/cron "?dry=1": counts only, whatever the flags say.
 *        `send` replaces the real mail function (tests).
 * @returns {Promise<{sent:number, errors:object[], skipped?:string, dryRun?:boolean, [k:string]:any}>}
 */
export async function runReminderMailsJob(db, { outOfTime = () => false, env = process.env, force = null, send = sendRetentionReminderEmail } = {}) {
    const cfg = reminderConfig(env);
    const result = { sent: 0, errors: [] };
    const dry = force === 'dry' || cfg.dryRun;

    if (!cfg.enabled && !dry) return { ...result, skipped: 'disabled' };

    try {
        if (dry) {
            const out = { ...result, dryRun: true, enabled: cfg.enabled };
            for (const stage of REMINDER_STAGES) {
                const rows = await audience(db, stage, cfg);
                out[stage] = { candidates: rows.length, saudi: rows.filter((r) => r.saudi).length };
            }
            out.alreadySentLast24h = await sentLast24h(db);
            out.wouldSend = Math.max(0, Math.min(
                cfg.maxPerRun, cfg.maxPerDay - out.alreadySentLast24h, out.d1.candidates + out.d3.candidates));
            // Numbers only. No address, name or id goes into the log.
            logger.info(`reminder-mails dry run: d1=${out.d1.candidates} (saudi ${out.d1.saudi}), d3=${out.d3.candidates} (saudi ${out.d3.saudi}), wouldSend=${out.wouldSend}, last24h=${out.alreadySentLast24h}`);
            return out;
        }

        let room = Math.min(cfg.maxPerRun, cfg.maxPerDay - await sentLast24h(db));
        result.d1 = 0;
        result.d3 = 0;
        for (const stage of REMINDER_STAGES) {
            if (room <= 0 || outOfTime()) break;
            const rows = await audience(db, stage, cfg);
            for (const user of rows) {
                if (room <= 0 || outOfTime()) break; // see utils/cronBudget.js
                // Claim first. The primary key lets exactly one caller win; a 'failed' row may be re-claimed up to
                // REMINDER_MAX_ATTEMPTS times; a 'sent' or 'claimed' row never.
                const claim = await db.query(
                    `INSERT INTO retention_reminder_log (account_id, mail_type, status, attempts, claimed_at)
                     VALUES ($1, $2, 'claimed', 1, NOW())
                     ON CONFLICT (account_id, mail_type) DO UPDATE
                        SET status = 'claimed', attempts = retention_reminder_log.attempts + 1,
                            claimed_at = NOW(), error = NULL
                      WHERE retention_reminder_log.status = 'failed' AND retention_reminder_log.attempts < $3
                     RETURNING attempts`,
                    [user.id, stage, REMINDER_MAX_ATTEMPTS]);
                if (!claim.rows.length) continue;
                room -= 1;
                try {
                    const answer = await send(user.email, user.username, stage, {
                        lang: user.preferred_lang,
                        accountId: user.id,
                        idempotencyKey: `reminder:${stage}:${user.id}`,
                    });
                    await db.query(
                        `UPDATE retention_reminder_log SET status = 'sent', sent_at = NOW(), gateway_status = $3
                          WHERE account_id = $1 AND mail_type = $2`,
                        [user.id, stage, String(answer?.status || 'ok').slice(0, 40)]);
                    result.sent += 1;
                    result[stage] += 1;
                } catch (err) {
                    await db.query(
                        `UPDATE retention_reminder_log SET status = 'failed', error = $3
                          WHERE account_id = $1 AND mail_type = $2`,
                        [user.id, stage, String(err?.message || err).slice(0, 300)]).catch(() => {});
                    result.errors.push({ job: `reminder_${stage}`, userId: user.id, error: err?.message || String(err) });
                }
            }
        }
        if (result.sent || result.errors.length) {
            logger.info(`reminder-mails: sent d1=${result.d1}, d3=${result.d3}, errors=${result.errors.length}`);
        }
        return result;
    } catch (err) {
        // A missing table (bootstrap not applied yet) or a database blip must not take the other daily jobs down.
        result.errors.push({ job: 'reminder_mails', error: err?.message || String(err) });
        return result;
    }
}
