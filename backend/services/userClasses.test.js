/**
 * User classes and the Saudi-first marketing filter (services/userClasses.js).
 *
 * The pure functions are tested directly. The SQL is tested on PGlite (no local
 * Postgres): it is not a repo dependency, install it outside the repo and set
 * PGLITE_PATH to node_modules/@electric-sql/pglite (those tests are skipped
 * otherwise). The jobs run for real against PGlite with the mail gateway stubbed
 * at fetch, so what would leave the process is captured.
 */
process.env.EMAIL_GATEWAY_MODE = 'on';
process.env.EMAIL_GATEWAY_URL = 'https://gateway.example.test';
process.env.EMAIL_GATEWAY_KEY = 'ek_test';
delete process.env.MARKETING_SAUDI_ONLY;
delete process.env.ADMIN_KEY;

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

const sent = [];
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
    // Only the gateway is stubbed; the test server below is reached with http.request.
    if (String(url).startsWith('https://gateway.example.test')) {
        sent.push(JSON.parse(init.body));
        return { ok: true, status: 200, text: async () => JSON.stringify({ ok: true }) };
    }
    return realFetch(url, init);
};

const U = await import('./userClasses.js');
const {
    countryGroup, classifyAccount, canBeMarketedTo, marketingFilterEnabled, marketingAudienceSql,
    parseClassAudience, classAudienceSql, classSql, groupSql, marketableSql, classCounts, foldClassRows,
    CLASS_KEYS, DEFAULT_CLASS_AUDIENCE,
} = U;
const { runTrialEndedJob, runComebackJob, runNeverStartedJob, runRenewalSequenceJob, runExamReminderJob } =
    await import('./lifecycleJobs.js');

let PGlite;
try {
    const mod = process.env.PGLITE_PATH
        ? await import(pathToFileURL(path.join(process.env.PGLITE_PATH, 'dist', 'index.js')).href)
        : await import('@electric-sql/pglite');
    PGlite = mod.PGlite;
} catch { /* skipped below */ }
const skip = PGlite ? false : 'PGlite not available (set PGLITE_PATH)';

// ─── pure functions ──────────────────────────────────────────────────────────

test('countryGroup: Saudi codes and names, outside, and unknown', () => {
    for (const c of ['SA', 'sa', ' SA ', 'Saudi Arabia', 'saudi arabia', 'SAU']) assert.equal(countryGroup(c), 'saudi', c);
    for (const c of ['PK', 'EG', 'AE', 'BH', 'US', 'Pakistan']) assert.equal(countryGroup(c), 'outside', c);
    for (const c of [null, undefined, '', '   ']) assert.equal(countryGroup(c), 'unknown', String(c));
});

test('classifyAccount: precedence paying > paid before > finished > started > never answered', () => {
    const f = { activeNow: false, paidBefore: false, finishedQuiz: false, answered: false };
    assert.equal(classifyAccount(f), 'never_answered');
    assert.equal(classifyAccount({ ...f, answered: true }), 'started');
    assert.equal(classifyAccount({ ...f, answered: true, finishedQuiz: true }), 'finished_first_quiz');
    assert.equal(classifyAccount({ ...f, finishedQuiz: true }), 'finished_first_quiz');
    assert.equal(classifyAccount({ ...f, answered: true, finishedQuiz: true, paidBefore: true }), 'paid_before');
    assert.equal(classifyAccount({ ...f, paidBefore: true, activeNow: true }), 'paying_now');
    assert.equal(classifyAccount({ ...f, activeNow: true }), 'paying_now');
});

test('canBeMarketedTo: Saudi, or a real paid payment before; nobody else', () => {
    assert.equal(canBeMarketedTo({ country: 'SA', paidBefore: false }), true);
    assert.equal(canBeMarketedTo({ country: 'PK', paidBefore: false }), false);
    assert.equal(canBeMarketedTo({ country: null, paidBefore: false }), false);
    assert.equal(canBeMarketedTo({ country: 'PK', paidBefore: true }), true);
    assert.equal(canBeMarketedTo({ country: null, paidBefore: true }), true);
});

test('MARKETING_SAUDI_ONLY: on by default, off for off/0/false/no, and the SQL turns into TRUE', () => {
    assert.equal(marketingFilterEnabled({}), true);
    assert.equal(marketingFilterEnabled({ MARKETING_SAUDI_ONLY: 'on' }), true);
    assert.equal(marketingFilterEnabled({ MARKETING_SAUDI_ONLY: '' }), true);
    for (const v of ['off', 'OFF', '0', 'false', 'no', ' off ']) assert.equal(marketingFilterEnabled({ MARKETING_SAUDI_ONLY: v }), false, v);
    assert.equal(marketingAudienceSql('a', { MARKETING_SAUDI_ONLY: 'off' }), 'TRUE');
    assert.match(marketingAudienceSql('a', {}), /login_history/);
    assert.match(marketingAudienceSql('x', {}), /x\.id/);
});

test('class audiences: parse and reject', () => {
    assert.deepEqual(parseClassAudience(DEFAULT_CLASS_AUDIENCE).scope, 'mkt');
    assert.deepEqual(parseClassAudience('cls:never:sa').classes, ['never_answered']);
    assert.equal(parseClassAudience('cls:prospects:mkt').classes.length, 4);
    for (const bad of ['all', 'cls:nope:mkt', 'cls:never:xx', 'cls:never', "cls:never:sa'; DROP", '', null, 'track:medical']) {
        assert.equal(parseClassAudience(bad), null, String(bad));
    }
    // every audience string fits the VARCHAR(30) column
    for (const t of Object.keys(U.AUDIENCE_CLASS_TOKENS)) {
        for (const s of Object.keys(U.AUDIENCE_SCOPES)) assert.ok(`cls:${t}:${s}`.length <= 30);
    }
});

test('foldClassRows: shape, marketable and unknown rows', () => {
    const r = foldClassRows([
        { cls: 'started', grp: 'saudi', mkt: true, n: 3 },
        { cls: 'started', grp: 'outside', mkt: false, n: 4 },
        { cls: 'paid_before', grp: 'outside', mkt: true, n: 1 },
        { cls: 'never_answered', grp: 'unknown', mkt: false, n: 2 },
        { cls: 'bogus', grp: 'saudi', mkt: true, n: 99 },
    ]);
    assert.equal(r.total, 10);
    assert.equal(r.marketable, 4);
    assert.deepEqual(r.byGroup, { saudi: 3, outside: 5, unknown: 2 });
    assert.deepEqual(r.byClass.started, { saudi: 3, outside: 4, unknown: 0, total: 7, marketable: 3 });
    assert.deepEqual(Object.keys(r.byClass), CLASS_KEYS);
});

// ─── PGlite fixtures ─────────────────────────────────────────────────────────

const SCHEMA = `
    CREATE TABLE accounts (
        id INT PRIMARY KEY, username TEXT, email TEXT, track TEXT DEFAULT 'medical', preferred_lang TEXT DEFAULT 'en',
        created_at TIMESTAMPTZ DEFAULT NOW() - INTERVAL '2 days',
        isactive BOOLEAN DEFAULT TRUE, email_verified BOOLEAN DEFAULT TRUE, email_opt_out BOOLEAN DEFAULT FALSE,
        is_admin_created BOOLEAN NOT NULL DEFAULT FALSE, grandfathered_at TIMESTAMPTZ,
        subscription_status TEXT DEFAULT 'free', subscription_expiry_date TIMESTAMPTZ,
        free_questions_used INT DEFAULT 0, free_allowance INT,
        trial_ended_email_sent_at TIMESTAMPTZ, never_started_email_sent_at TIMESTAMPTZ,
        comeback_email_stage INT, renewal_reminder_stage INT, exam_date DATE, exam_reminder_stage INT,
        logged_date TIMESTAMPTZ, inactivity_email_sent_at TIMESTAMPTZ, last_study_email_at TIMESTAMPTZ);
    CREATE TABLE login_history (id SERIAL PRIMARY KEY, user_id INT, country VARCHAR(100));
    CREATE TABLE payment_events (id BIGSERIAL PRIMARY KEY, account_id INT, event_type TEXT DEFAULT 'payment_paid',
        status TEXT, livemode BOOLEAN);
    CREATE TABLE user_quiz_sessions (id SERIAL PRIMARY KEY, user_id INT, start_time TIMESTAMPTZ DEFAULT NOW(),
        end_time TIMESTAMPTZ, total_questions INT DEFAULT 0, correct_answers INT DEFAULT 0);
    CREATE TABLE user_question_progress (id SERIAL PRIMARY KEY, user_id INT, question_id INT);
    CREATE TABLE user_question_attempts (id SERIAL PRIMARY KEY, quiz_session_id INT, user_id INT, question_id INT,
        is_correct BOOLEAN, selected_option TEXT, attempted_at TIMESTAMPTZ DEFAULT NOW());
    CREATE TABLE user_notifications (id SERIAL PRIMARY KEY, user_id INT, type TEXT, title TEXT, body TEXT, cta_url TEXT, dedupe_key TEXT);
    CREATE TABLE questions (id INT PRIMARY KEY, question_text TEXT, correct_option TEXT, explanation TEXT, question_type TEXT);
`;

async function newDb() {
    const pg = new PGlite();
    await pg.exec(SCHEMA);
    return pg;
}
const addAccount = (pg, id, extra = {}) => {
    const cols = { id, username: `u${id}@example.test`, email: `u${id}@example.test`, ...extra };
    const keys = Object.keys(cols);
    return pg.query(`INSERT INTO accounts (${keys.join(',')}) VALUES (${keys.map((_, i) => `$${i + 1}`).join(',')})`, Object.values(cols));
};
const logins = (pg, id, ...countries) => Promise.all(countries.map((c) => pg.query('INSERT INTO login_history (user_id, country) VALUES ($1,$2)', [id, c])));
const pay = (pg, id, status, livemode = true) => pg.query('INSERT INTO payment_events (account_id, status, livemode) VALUES ($1,$2,$3)', [id, status, livemode]);
const quiz = (pg, id, { ended = true, hoursAgo = 48 } = {}) =>
    pg.query(`INSERT INTO user_quiz_sessions (user_id, start_time, end_time, total_questions, correct_answers)
              VALUES ($1, NOW() - ($2::int * INTERVAL '1 hour'), ${ended ? "NOW() - ($2::int * INTERVAL '1 hour') + INTERVAL '10 minutes'" : 'NULL'}, 10, 6)`, [id, hoursAgo]);
const answer = (pg, id) => pg.query('INSERT INTO user_question_progress (user_id, question_id) VALUES ($1, 1)', [id]);
const future = () => new Date(Date.now() + 30 * 86400000).toISOString();
const past = () => new Date(Date.now() - 30 * 86400000).toISOString();

/** A spread of accounts covering every class, group and trap. Returns the expected table. */
async function seedClasses(pg) {
    await addAccount(pg, 1);                       // PK, finished quiz, never paid
    await logins(pg, 1, 'PK', 'PK'); await quiz(pg, 1);
    await addAccount(pg, 2);                       // SA, started
    await logins(pg, 2, 'SA'); await answer(pg, 2);
    await addAccount(pg, 3);                       // no logins at all, never answered
    await addAccount(pg, 4, { subscription_status: 'active', subscription_expiry_date: future() });   // EG, paying now
    await logins(pg, 4, 'EG'); await pay(pg, 4, 'paid');
    await addAccount(pg, 5, { subscription_status: 'active', subscription_expiry_date: past() });     // EG, paid before, expired
    await logins(pg, 5, 'EG'); await pay(pg, 5, 'paid');
    await addAccount(pg, 6);                       // PK, only a free grant: NOT paid
    await logins(pg, 6, 'PK'); await pay(pg, 6, 'granted');
    await addAccount(pg, 7);                       // 'Saudi Arabia' spelled out, never answered
    await logins(pg, 7, 'Saudi Arabia');
    await addAccount(pg, 8, { is_admin_created: true });   // admin-created: outside the classes
    await logins(pg, 8, 'SA');
    await addAccount(pg, 9);                       // SA, only a TEST-mode payment: NOT paid
    await logins(pg, 9, 'SA'); await pay(pg, 9, 'paid', false);
    await addAccount(pg, 10);                      // most frequent login country wins (PK 2 vs SA 1)
    await logins(pg, 10, 'SA', 'PK', 'PK');
    await addAccount(pg, 11);                      // SA, finished quiz
    await logins(pg, 11, 'SA'); await quiz(pg, 11);
    await addAccount(pg, 12, { isactive: false }); // inactive: outside the classes
    await logins(pg, 12, 'SA');
    await addAccount(pg, 13);                      // null/empty countries only = unknown; started
    await logins(pg, 13, null, ''); await answer(pg, 13);
    await addAccount(pg, 14);                      // 1 SA vs 1 PK: tie goes alphabetically (PK)
    await logins(pg, 14, 'SA', 'PK');
    await addAccount(pg, 15, { subscription_status: 'active', subscription_expiry_date: past() });   // unknown country, paid before
    await pay(pg, 15, 'paid', null);               // livemode NULL counts as live (same as the rest of the app)
    return {
        1: ['finished_first_quiz', 'outside', false],
        2: ['started', 'saudi', true],
        3: ['never_answered', 'unknown', false],
        4: ['paying_now', 'outside', true],
        5: ['paid_before', 'outside', true],
        6: ['never_answered', 'outside', false],
        7: ['never_answered', 'saudi', true],
        9: ['never_answered', 'saudi', true],
        10: ['never_answered', 'outside', false],
        11: ['finished_first_quiz', 'saudi', true],
        13: ['started', 'unknown', false],
        14: ['never_answered', 'outside', false],
        15: ['paid_before', 'unknown', true],
    };
}

test('SQL: class, country group and marketable agree with the plain functions', { skip }, async () => {
    const pg = await newDb();
    const expected = await seedClasses(pg);
    const { rows } = await pg.query(`
        SELECT id, ${classSql('accounts')} AS cls, ${groupSql('accounts.id')} AS grp, ${marketableSql('accounts.id')} AS mkt
          FROM accounts ORDER BY id`);
    for (const r of rows) {
        if (!expected[r.id]) continue;
        assert.deepEqual([r.cls, r.grp, r.mkt], expected[r.id], `account ${r.id}`);
    }
    // and the plain functions give the same answers from the same facts
    assert.equal(classifyAccount({ activeNow: false, paidBefore: true, finishedQuiz: false, answered: false }), expected[15][0]);
    assert.equal(canBeMarketedTo({ country: null, paidBefore: true }), expected[15][2]);
    assert.equal(canBeMarketedTo({ country: 'SA', paidBefore: false }), expected[9][2]);
    assert.equal(canBeMarketedTo({ country: 'PK', paidBefore: false }), expected[10][2]);
});

test('SQL: counts per class and group leave out admin-created and inactive accounts', { skip }, async () => {
    const pg = await newDb();
    await seedClasses(pg);
    const c = await classCounts(pg);
    assert.equal(c.total, 13);
    assert.deepEqual(c.byGroup, { saudi: 4, outside: 6, unknown: 3 });
    assert.deepEqual(c.byClass.paying_now, { saudi: 0, outside: 1, unknown: 0, total: 1, marketable: 1 });
    assert.deepEqual(c.byClass.paid_before, { saudi: 0, outside: 1, unknown: 1, total: 2, marketable: 2 });
    assert.deepEqual(c.byClass.finished_first_quiz, { saudi: 1, outside: 1, unknown: 0, total: 2, marketable: 1 });
    assert.deepEqual(c.byClass.started, { saudi: 1, outside: 0, unknown: 1, total: 2, marketable: 1 });
    assert.deepEqual(c.byClass.never_answered, { saudi: 2, outside: 3, unknown: 1, total: 6, marketable: 2 });
    assert.equal(c.marketable, 7);
});

test('SQL: class audience WHERE returns exactly the right ids per scope', { skip }, async () => {
    const pg = await newDb();
    await seedClasses(pg);
    const ids = async (aud) => (await pg.query(`SELECT id FROM accounts WHERE ${classAudienceSql(parseClassAudience(aud))} ORDER BY id`)).rows.map((r) => r.id);
    assert.deepEqual(await ids('cls:prospects:mkt'), [2, 5, 7, 9, 11, 15]);        // not paying now, Saudi or paid before
    assert.deepEqual(await ids('cls:prospects:sa'), [2, 7, 9, 11]);
    assert.deepEqual(await ids('cls:prospects:out'), [1, 5, 6, 10, 14]);
    assert.deepEqual(await ids('cls:prospects:unk'), [3, 13, 15]);
    assert.deepEqual(await ids('cls:prospects:any'), [1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15]);
    assert.deepEqual(await ids('cls:paying:any'), [4]);
    assert.deepEqual(await ids('cls:paid_before:mkt'), [5, 15]);
    assert.deepEqual(await ids('cls:finished:mkt'), [11]);
    assert.deepEqual(await ids('cls:started:sa'), [2]);
    assert.deepEqual(await ids('cls:never:mkt'), [7, 9]);
});

// ─── the jobs, for real, on PGlite ───────────────────────────────────────────

const campaignMail = () => sent.splice(0, sent.length);
const stamped = async (pg, col) => (await pg.query(`SELECT id FROM accounts WHERE ${col} IS NOT NULL ORDER BY id`)).rows.map((r) => r.id);

async function trialFixture() {
    const pg = await newDb();
    for (const [id, c] of [[1, 'PK'], [2, 'SA'], [3, null], [4, 'AE'], [5, 'SA']]) {
        await addAccount(pg, id, { free_questions_used: 10, free_allowance: 10 });
        if (c) await logins(pg, id, c);
    }
    await pay(pg, 5, 'paid'); // Saudi but paid: excluded by the job's own old guard, not by the new one
    return pg;
}

test('trial ended: only Saudi (or paid-before) accounts, skipped ones are not stamped and do not use the LIMIT', { skip }, async () => {
    const pg = await trialFixture();
    campaignMail();
    // LIMIT 1: the lowest ids (1 PK, 3 unknown) must not starve the Saudi account 2.
    const r1 = await runTrialEndedJob(pg, { limit: 1 });
    assert.equal(r1.sent, 1, JSON.stringify(r1.errors));
    assert.deepEqual(await stamped(pg, 'trial_ended_email_sent_at'), [2]);
    assert.equal(campaignMail().length, 1);
    // Again with room: still nobody else, and nobody skipped is stamped.
    const r2 = await runTrialEndedJob(pg, { limit: 50 });
    assert.equal(r2.sent, 0);
    assert.deepEqual(await stamped(pg, 'trial_ended_email_sent_at'), [2]);
    assert.equal(campaignMail().length, 0);
});

test('trial ended: MARKETING_SAUDI_ONLY=off gives the old behaviour (everyone eligible)', { skip }, async () => {
    const pg = await trialFixture();
    process.env.MARKETING_SAUDI_ONLY = 'off';
    try {
        const r = await runTrialEndedJob(pg, { limit: 50 });
        assert.equal(r.sent, 4);
        assert.deepEqual(await stamped(pg, 'trial_ended_email_sent_at'), [1, 2, 3, 4]);
    } finally { delete process.env.MARKETING_SAUDI_ONLY; }
});

test('trial ended: a paid-before account outside Saudi still counts as marketable', { skip }, async () => {
    const pg = await newDb();
    await addAccount(pg, 1, { free_questions_used: 10, free_allowance: 10 });
    await logins(pg, 1, 'PK');
    const { rows } = await pg.query(`SELECT ${marketableSql('accounts.id')} AS m FROM accounts`);
    assert.equal(rows[0].m, false);
    await pay(pg, 1, 'paid');
    assert.equal((await pg.query(`SELECT ${marketableSql('accounts.id')} AS m FROM accounts`)).rows[0].m, true);
});

test('never started: Saudi only, LIMIT not starved, nothing stamped for skipped accounts', { skip }, async () => {
    const pg = await newDb();
    for (const [id, c] of [[1, 'PK'], [2, null], [3, 'SA'], [4, 'SA']]) {
        await addAccount(pg, id, { free_allowance: 10 });
        if (c) await logins(pg, id, c);
    }
    campaignMail();
    const r = await runNeverStartedJob(pg, { limit: 1 });
    assert.equal(r.sent, 1, JSON.stringify(r.errors));
    assert.deepEqual(await stamped(pg, 'never_started_email_sent_at'), [3]);
    const r2 = await runNeverStartedJob(pg, { limit: 10 });
    assert.equal(r2.sent, 1);
    assert.deepEqual(await stamped(pg, 'never_started_email_sent_at'), [3, 4]);
    assert.equal(campaignMail().length, 2);
});

test('comeback: Saudi only, LIMIT not starved, stage not stamped for skipped accounts', { skip }, async () => {
    const pg = await newDb();
    await addAccount(pg, 1); await logins(pg, 1, 'PK'); await quiz(pg, 1, { hoursAgo: 100 });   // earliest session
    await addAccount(pg, 2); await logins(pg, 2, 'SA'); await quiz(pg, 2, { hoursAgo: 60 });
    await addAccount(pg, 3); await logins(pg, 3, 'EG'); await quiz(pg, 3, { hoursAgo: 80 }); await pay(pg, 3, 'paid'); // paid before: marketable
    campaignMail();
    const r = await runComebackJob(pg, { limit: 2 });
    assert.equal(r.sent, 2);
    const rows = (await pg.query('SELECT id, comeback_email_stage AS s FROM accounts ORDER BY id')).rows;
    assert.deepEqual(rows.map((x) => x.s !== null), [false, true, true]);
    assert.equal(campaignMail().length, 2);
});

test('service mails are untouched: renewal sequence and exam reminders reach non-Saudi students', { skip }, async () => {
    const pg = await newDb();
    // PK student whose paid term ends in 2 days; PK student with an exam in 3 days.
    await addAccount(pg, 1, { subscription_status: 'active', subscription_expiry_date: new Date(Date.now() + 2 * 86400000).toISOString() });
    await logins(pg, 1, 'PK');
    await addAccount(pg, 2, { exam_date: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10) });
    await logins(pg, 2, 'PK');
    campaignMail();
    const renew = await runRenewalSequenceJob(pg, {});
    assert.equal(renew.sent, 1, JSON.stringify(renew.errors));
    const exam = await runExamReminderJob(pg, {});
    assert.equal(exam.sent, 1, JSON.stringify(exam.errors));
    assert.equal(campaignMail().length, 2);
});

test('the promotional jobs carry the filter and the service jobs do not (source check)', () => {
    const jobs = fs.readFileSync(path.join(here, 'lifecycleJobs.js'), 'utf8');
    const grab = (name) => {
        const i = jobs.indexOf(`export async function ${name}(`);
        const next = jobs.indexOf('\nexport ', i + 10);
        return jobs.slice(i, next === -1 ? undefined : next);
    };
    for (const j of ['runTrialEndedJob', 'runComebackJob', 'runNeverStartedJob']) {
        assert.match(grab(j), /marketingAudienceSql\('a'\)/, j);
    }
    for (const j of ['runRenewalSequenceJob', 'runProgressDigestJob', 'runExamReminderJob']) {
        assert.doesNotMatch(grab(j), /marketingAudienceSql/, j);
    }
    const routes = fs.readFileSync(path.join(here, '..', 'routes', 'email-campaigns.js'), 'utf8');
    const inactivity = routes.slice(routes.indexOf('── 1. Inactivity'), routes.indexOf('── 2. Streak reminders'));
    assert.match(inactivity, /marketingAudienceSql\('a'\)/);
    for (const [from, to] of [['── 2. Streak reminders', '── 3. Feedback requests'], ['── 3. Feedback requests', '── 3b. Conversion']]) {
        assert.doesNotMatch(routes.slice(routes.indexOf(from), routes.indexOf(to)), /marketingAudienceSql/, from);
    }
});

// ─── broadcast routes ────────────────────────────────────────────────────────

test('broadcast: class-counts, class audience campaign, unknown audience refused', { skip }, async () => {
    const pg = await newDb();
    await seedClasses(pg);
    const { default: router } = await import('../routes/admin-broadcast.js');
    const app = express();
    app.use(express.json());
    app.use('/admin/broadcast', (req, res, next) => { req.db = pg; next(); }, router);
    const server = await new Promise((resolve) => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
    const base = `http://127.0.0.1:${server.address().port}/admin/broadcast`;
    const call = async (method, url, body) => {
        const r = await realFetch(base + url, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
        return { status: r.status, json: await r.json() };
    };
    try {
        const counts = await call('GET', '/class-counts');
        assert.equal(counts.status, 200);
        assert.equal(counts.json.total, 13);
        assert.equal(counts.json.byClass.never_answered.marketable, 2);
        assert.equal(counts.json.defaultAudience, 'cls:prospects:mkt');

        const bad = await call('POST', '/campaigns', { subject: 's', bodyHtml: 'b', audience: 'cls:nope:mkt' });
        assert.equal(bad.status, 400);

        const made = await call('POST', '/campaigns', { subject: 's', bodyHtml: 'b', audience: 'cls:prospects:mkt' });
        assert.equal(made.status, 200, JSON.stringify(made.json));
        assert.equal(made.json.recipients, 6);
        const rec = (await pg.query('SELECT account_id FROM broadcast_recipients ORDER BY account_id')).rows.map((r) => r.account_id);
        assert.deepEqual(rec, [2, 5, 7, 9, 11, 15]);
        assert.equal(made.json.campaign.audience, 'cls:prospects:mkt');

        const outside = await call('POST', '/campaigns', { subject: 's', bodyHtml: 'b', audience: 'cls:prospects:out' });
        assert.equal(outside.json.recipients, 5);
    } finally {
        await new Promise((r) => server.close(r));
    }
});
