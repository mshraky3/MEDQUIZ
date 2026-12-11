/**
 * User classes and the "can be marketed to" rule: one shared definition.
 *
 * WHY: SQB's payment gateway (Moyasar) only accepts Saudi-issued cards, so a
 * student outside Saudi Arabia cannot pay and a marketing mail to them is wasted
 * volume (owner decision, 11 Dec 2026; numbers in marketing/GROWTH-PLAN-2026-12-11.md
 * sections 8 and 9). This file is the ONE place that says who is who, used by:
 *   - the automatic marketing mails (services/lifecycleJobs.js, the inactivity
 *     job in routes/email-campaigns.js): they only mail people who can be
 *     marketed to;
 *   - the admin panel (class counts) and the broadcast tool (class audiences).
 *
 * Nothing here writes anything and nothing needs a schema change: country, class
 * and "paid before" are all derived from tables that already exist
 * (login_history, payment_events, accounts, user_quiz_sessions,
 * user_question_progress). The SQL fragments below and the plain functions
 * (countryGroup / classifyAccount / canBeMarketedTo) express the same rules; the
 * test file runs both against each other.
 *
 * Definitions (same as _private-data/SQB/db-access/cls-2026-12-11.sql):
 *   country  = the country seen most often in the account's logins (a VPN can
 *              hide it; no recorded country = "unknown");
 *   group    = saudi | outside | unknown;
 *   class    = paying_now (active subscription) > paid_before (a real paid
 *              payment, access ended) > finished_first_quiz (ended a quiz,
 *              never paid) > started (answered, never finished) >
 *              never_answered;
 *   marketable = Saudi, OR has a real paid payment before (live mode; free
 *              grants have status 'granted' and do not count).
 *
 * MARKETING_SAUDI_ONLY=off turns the mail filter off (everything else in this
 * file stays: counts and the broadcast tool still work).
 */

export const COUNTRY_GROUPS = ['saudi', 'outside', 'unknown'];

export const CLASS_KEYS = [
    'paying_now',
    'paid_before',
    'finished_first_quiz',
    'started',
    'never_answered',
];

/** Short, human labels (admin panel is English). */
export const CLASS_LABELS = {
    paying_now: 'Paying now',
    paid_before: 'Paid before',
    finished_first_quiz: 'Finished first quiz',
    started: 'Started',
    never_answered: 'Never answered',
};

export const GROUP_LABELS = { saudi: 'Saudi Arabia', outside: 'Outside Saudi', unknown: 'Unknown' };

// ─── Plain functions (used by tests, scripts and anything holding the facts) ──

const SAUDI_NAMES = new Set(['SA', 'SAU', 'SAUDI ARABIA']);

/** 'saudi' | 'outside' | 'unknown' for a country value as stored in login_history.country. */
export function countryGroup(country) {
    const c = String(country ?? '').trim().toUpperCase();
    if (!c) return 'unknown';
    return SAUDI_NAMES.has(c) ? 'saudi' : 'outside';
}

/**
 * The class of one account from its facts:
 *   activeNow    subscription active and not expired
 *   paidBefore   at least one real paid payment (live mode) ever
 *   finishedQuiz at least one quiz session with an end time
 *   answered     at least one answered question on record
 */
export function classifyAccount({ activeNow, paidBefore, finishedQuiz, answered }) {
    if (activeNow) return 'paying_now';
    if (paidBefore) return 'paid_before';
    if (finishedQuiz) return 'finished_first_quiz';
    if (answered) return 'started';
    return 'never_answered';
}

/** Saudi, or has a real paid payment before. Everyone else gets product and service mail only. */
export function canBeMarketedTo({ country, paidBefore }) {
    return countryGroup(country) === 'saudi' || !!paidBefore;
}

/** The env switch: MARKETING_SAUDI_ONLY=off|0|false|no turns the mail filter off. Default on. */
export function marketingFilterEnabled(env = process.env) {
    const v = String(env.MARKETING_SAUDI_ONLY ?? '').trim().toLowerCase();
    return !['off', '0', 'false', 'no'].includes(v);
}

// ─── SQL fragments (all take the SQL expression of the account id column) ──

/** Most frequent non-empty country of the account's logins (NULL = unknown). Ties: alphabetical. */
export function countrySql(idExpr = 'accounts.id') {
    return `(SELECT UPPER(TRIM(lh.country)) FROM login_history lh
              WHERE lh.user_id = ${idExpr} AND lh.country IS NOT NULL AND TRIM(lh.country) <> ''
              GROUP BY UPPER(TRIM(lh.country))
              ORDER BY COUNT(*) DESC, UPPER(TRIM(lh.country))
              LIMIT 1)`;
}

/** TRUE when the account has a real paid payment (live mode; a 'granted' free month is not one). */
export function paidBeforeSql(idExpr = 'accounts.id') {
    return `EXISTS (SELECT 1 FROM payment_events pe
                     WHERE pe.account_id = ${idExpr} AND pe.status = 'paid'
                       AND pe.livemode IS DISTINCT FROM FALSE)`;
}

/** 'saudi' | 'outside' | 'unknown' as a SQL expression. */
export function groupSql(idExpr = 'accounts.id') {
    return `(CASE WHEN ${countrySql(idExpr)} IS NULL THEN 'unknown'
                  WHEN ${countrySql(idExpr)} IN ('SA', 'SAU', 'SAUDI ARABIA') THEN 'saudi'
                  ELSE 'outside' END)`;
}

/** TRUE when the account can be marketed to (Saudi, or paid before). */
export function marketableSql(idExpr = 'accounts.id') {
    // COALESCE: an unknown country makes the IN test NULL, and a NULL here would
    // turn into NULL (not FALSE) under NOT or in a SELECT.
    return `(${paidBeforeSql(idExpr)} OR COALESCE(${countrySql(idExpr)} IN ('SA', 'SAU', 'SAUDI ARABIA'), FALSE))`;
}

/**
 * The WHERE fragment that keeps a promotional mail to people who can be marketed to.
 * `alias` is the accounts alias of the query. With the env switch off it is a
 * plain TRUE, so the query reads exactly as before.
 *
 * It belongs in the candidate query's WHERE, not in the send loop: rows dropped
 * there never reach the loop, are never stamped as mailed, and cannot use up the
 * job's LIMIT ahead of Saudi accounts.
 */
export function marketingAudienceSql(alias = 'a', env = process.env) {
    return marketingFilterEnabled(env) ? marketableSql(`${alias}.id`) : 'TRUE';
}

const ACTIVE_NOW_SQL = (t) =>
    `COALESCE(${t}.subscription_status = 'active' AND ${t}.subscription_expiry_date > NOW(), FALSE)`;
const FINISHED_SQL = (id) =>
    `EXISTS (SELECT 1 FROM user_quiz_sessions s WHERE s.user_id = ${id} AND s.end_time IS NOT NULL)`;
const ANSWERED_SQL = (id) =>
    `EXISTS (SELECT 1 FROM user_question_progress q WHERE q.user_id = ${id})`;

/** The class of an account as a SQL expression (same precedence as classifyAccount). */
export function classSql(table = 'accounts') {
    const id = `${table}.id`;
    return `(CASE WHEN ${ACTIVE_NOW_SQL(table)} THEN 'paying_now'
                  WHEN ${paidBeforeSql(id)} THEN 'paid_before'
                  WHEN ${FINISHED_SQL(id)} THEN 'finished_first_quiz'
                  WHEN ${ANSWERED_SQL(id)} THEN 'started'
                  ELSE 'never_answered' END)`;
}

/** Accounts that belong in the classes at all: active, not created by an admin or a grant. */
export const CLASSIFIED_WHERE = (table = 'accounts') =>
    `COALESCE(${table}.isactive, TRUE) AND NOT COALESCE(${table}.is_admin_created, FALSE)`;

// ─── Broadcast audiences by class ───────────────────────────────────────────
// Audience string: "cls:<class>:<scope>", at most 30 characters (the column is
// VARCHAR(30)). Class tokens are short; `prospects` = everyone except paying now.
export const AUDIENCE_CLASS_TOKENS = {
    paying: ['paying_now'],
    paid_before: ['paid_before'],
    finished: ['finished_first_quiz'],
    started: ['started'],
    never: ['never_answered'],
    prospects: ['paid_before', 'finished_first_quiz', 'started', 'never_answered'],
};
// Scope tokens: mkt = Saudi or paid before (the default for marketing).
export const AUDIENCE_SCOPES = {
    mkt: 'Saudi or paid before',
    sa: 'Saudi only',
    out: 'Outside Saudi',
    unk: 'Unknown country',
    any: 'Any country',
};
export const DEFAULT_CLASS_AUDIENCE = 'cls:prospects:mkt';

/** Parse "cls:<class>:<scope>" → { token, scope, classes } or null. */
export function parseClassAudience(audience) {
    const m = /^cls:([a-z_]+):([a-z]+)$/.exec(String(audience || ''));
    if (!m || !AUDIENCE_CLASS_TOKENS[m[1]] || !AUDIENCE_SCOPES[m[2]]) return null;
    return { token: m[1], scope: m[2], classes: AUDIENCE_CLASS_TOKENS[m[1]] };
}

/** WHERE fragment (on the unaliased accounts table) for a class audience, without the base rules. */
export function classAudienceSql({ classes, scope }, table = 'accounts') {
    const id = `${table}.id`;
    const list = classes.map((c) => `'${c}'`).join(', ');
    const parts = [CLASSIFIED_WHERE(table), `${classSql(table)} IN (${list})`];
    if (scope === 'mkt') parts.push(marketableSql(id));
    else if (scope === 'sa') parts.push(`${groupSql(id)} = 'saudi'`);
    else if (scope === 'out') parts.push(`${groupSql(id)} = 'outside'`);
    else if (scope === 'unk') parts.push(`${groupSql(id)} = 'unknown'`);
    return parts.join(' AND ');
}

/**
 * Counts for the admin panel: per class, per country group, plus how many of each
 * class can be marketed to. Read only, one query.
 * Returns { total, byClass: { <class>: { saudi, outside, unknown, total, marketable } },
 *           byGroup: { saudi, outside, unknown }, marketable }.
 */
export async function classCounts(db) {
    const { rows } = await db.query(`
        SELECT ${classSql('accounts')} AS cls,
               ${groupSql('accounts.id')} AS grp,
               ${marketableSql('accounts.id')} AS mkt,
               COUNT(*)::int AS n
          FROM accounts
         WHERE ${CLASSIFIED_WHERE('accounts')}
         GROUP BY 1, 2, 3
    `);
    return foldClassRows(rows);
}

/** Pure: fold (cls, grp, mkt, n) rows into the response shape (exported for tests). */
export function foldClassRows(rows) {
    const byClass = {};
    for (const c of CLASS_KEYS) byClass[c] = { saudi: 0, outside: 0, unknown: 0, total: 0, marketable: 0 };
    const byGroup = { saudi: 0, outside: 0, unknown: 0 };
    let total = 0;
    let marketable = 0;
    for (const r of rows) {
        const cell = byClass[r.cls];
        if (!cell || !(r.grp in byGroup)) continue;
        const n = Number(r.n) || 0;
        cell[r.grp] += n;
        cell.total += n;
        byGroup[r.grp] += n;
        total += n;
        if (r.mkt) { cell.marketable += n; marketable += n; }
    }
    return { total, byClass, byGroup, marketable };
}
