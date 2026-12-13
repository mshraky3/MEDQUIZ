/**
 * Retention reminder mails (services/reminderMails.js): who is selected, that the job is off by default, that nobody
 * is mailed twice, the caps, the dry run, and the wording rules of content/reminderMailCopy.js.
 *
 * The SQL runs on PGlite (see seenService.test.js: set PGLITE_PATH, otherwise the database tests are skipped; there is
 * no local Postgres). All data is fake. Times are built from the Saudi calendar day (UTC+3) so the tests do not depend
 * on the hour they run at.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

// The gateway is switched to `on` BEFORE the mailer is imported and fetch is stubbed, so the real payload is captured.
process.env.EMAIL_GATEWAY_MODE = 'on';
process.env.EMAIL_GATEWAY_URL = 'https://gateway.example.test';
process.env.EMAIL_GATEWAY_KEY = 'ek_test';
delete process.env.MAIL_REPLY_TO;
const gatewayCalls = [];
globalThis.fetch = async (url, init) => {
    gatewayCalls.push({ url: String(url), body: JSON.parse(init.body) });
    return { ok: true, status: 200, text: async () => JSON.stringify({ ok: true, status: 'sent' }) };
};

const {
    runReminderMailsJob, reminderConfig, audienceSql, ensureReminderMailLogTable,
    REMINDER_LOG_DDL, REMINDER_LOG_DDL_LOCK_KEY, REMINDER_MAX_ATTEMPTS,
} = await import('./reminderMails.js');
const { sendRetentionReminderEmail, reminderFirstName, reminderLink } = await import('./userEmailService.js');
const { REMINDER_COPY, REMINDER_LINK_PATH } = await import('../content/reminderMailCopy.js');
const { SUPPORT_REPLY_TO } = await import('./mailer.js');

const here = path.dirname(fileURLToPath(import.meta.url));

let PGlite = null;
try {
    const mod = process.env.PGLITE_PATH
        ? await import(pathToFileURL(path.join(process.env.PGLITE_PATH, 'dist', 'index.js')).href)
        : await import('@electric-sql/pglite');
    PGlite = mod.PGlite;
} catch { /* skipped below */ }
const skip = PGlite ? false : 'PGlite not available (set PGLITE_PATH)';

// ── the wording rules (content/reminderMailCopy.js header) ─────────────────

test('copy: no prices, offers, disclaimers, counts or promises, brand is SQB, both languages exist', () => {
    const forbidden = [
        [/\d|[٠-٩]/, 'a digit (counts, prices, percentages)'],
        [/ريال|﷼|SAR|\$|خصم|عرض|سعر|أسعار|اشتراك|مجان|discount|offer|price|free|%|limited|deadline|last chance/i, 'price / offer / urgency'],
        [/غير تابع|غير رسمي|رسمي|affiliat|official/i, 'the "not affiliated / not official" line'],
        [/ضمان|نضمن|تضمن|نجاح|ناجح|guarantee|\bpass\b|\bpass(ed|ing)? rate|score/i, 'a pass-rate or score promise'],
        [/MEDQ/i, 'a brand other than SQB'],
        [/رد على هذا البريد|reply to this e-?mail/i, '"reply to this email" (the sender address has no mailbox)'],
    ];
    for (const stage of ['d1', 'd3']) {
        const copy = REMINDER_COPY[stage];
        for (const [field, langs] of Object.entries(copy)) {
            for (const lang of ['ar', 'en']) {
                const value = langs[lang];
                assert.ok(typeof value === 'string' && value.length > 5, `${stage}.${field}.${lang} is missing`);
                for (const [re, what] of forbidden) {
                    assert.ok(!re.test(value), `${stage}.${field}.${lang} contains ${what}: ${value}`);
                }
            }
        }
        assert.match(copy.text.ar, /\{link\}/);
        assert.match(copy.text.en, /\{link\}/);
        assert.match(copy.titleNamed.ar, /\{name\}/);
        assert.ok(!/\{name\}/.test(copy.titlePlain.ar) && !/\{name\}/.test(copy.titlePlain.en));
    }
});

test('first name: used only when it looks like a name', () => {
    assert.equal(reminderFirstName('ahmad@example.test'), 'ahmad');
    assert.equal(reminderFirstName('أحمد'), 'أحمد');
    assert.equal(reminderFirstName('mo_2001x@example.test'), '');
    assert.equal(reminderFirstName('a'), '');
    assert.equal(reminderFirstName(null), '');
});

test('link: weak-spots page with the UTM tags the owner asked for', () => {
    assert.equal(REMINDER_LINK_PATH, '/analysis');
    assert.equal(reminderLink('d1'), 'https://www.smle-question-bank.com/analysis?utm_source=email&utm_medium=reminder&utm_campaign=d1');
    assert.equal(reminderLink('d3'), 'https://www.smle-question-bank.com/analysis?utm_source=email&utm_medium=reminder&utm_campaign=d3');
});

test('template: payload carries event, Reply-To, idempotency key, unsubscribe link and the right UTM', async () => {
    for (const [stage, lang] of [['d1', 'ar'], ['d3', 'ar'], ['d1', 'en']]) {
        gatewayCalls.length = 0;
        await sendRetentionReminderEmail('student@example.test', 'student@example.test', stage, {
            lang, accountId: 7, idempotencyKey: `reminder:${stage}:7`,
        });
        assert.equal(gatewayCalls.length, 1);
        const p = gatewayCalls[0].body;
        assert.equal(p.event, `medqize.lifecycle.reminder_${stage}`);
        assert.equal(p.replyTo, SUPPORT_REPLY_TO);
        assert.equal(p.idempotencyKey, `reminder:${stage}:7`);
        assert.equal(p.to, 'student@example.test');
        assert.equal(p.subject, REMINDER_COPY[stage].subject[lang]);
        assert.match(p.html, /\/api\/unsubscribe\?u=7&t=/);
        assert.ok(p.html.includes(`utm_source=email&utm_medium=reminder&utm_campaign=${stage}`));
        assert.ok(p.text.includes(`utm_campaign=${stage}`));
        assert.ok(p.html.includes(lang === 'en' ? 'dir="ltr"' : 'dir="rtl"'));
        assert.ok(p.html.includes('student'), 'a name-like local part is used in the greeting');
        assert.ok(!/ريال|SAR|reply to this/i.test(p.html));
    }
    gatewayCalls.length = 0;
    await sendRetentionReminderEmail('x@example.test', 'mo_2001x', 'd1', { lang: 'ar', accountId: 8 });
    assert.ok(!gatewayCalls[0].body.html.includes('mo_2001x'), 'a handle is not put in the greeting');
    await assert.rejects(() => sendRetentionReminderEmail('x@example.test', 'x', 'd9', {}), /Unknown reminder stage/);
});

// ── configuration, switches and wiring (no database) ───────────────────────

test('config: off by default, safe defaults, bad values fall back', () => {
    assert.deepEqual(reminderConfig({}), {
        enabled: false, dryRun: false, maxPerRun: 20, maxPerDay: 40, windowDays: 7, saudiOnly: false, includeComebackAudience: false,
    });
    const c = reminderConfig({
        REMINDER_MAILS_ENABLED: 'TRUE', REMINDER_MAILS_DRY_RUN: 'true', REMINDER_MAILS_MAX_PER_RUN: '5',
        REMINDER_MAILS_MAX_PER_DAY: 'abc', REMINDER_MAILS_WINDOW_DAYS: '-3', REMINDER_MAILS_SAUDI_ONLY: 'true',
        REMINDER_MAILS_INCLUDE_COMEBACK_AUDIENCE: 'true',
    });
    assert.deepEqual(c, { enabled: true, dryRun: true, maxPerRun: 5, maxPerDay: 40, windowDays: 7, saudiOnly: true, includeComebackAudience: true });
    assert.equal(reminderConfig({ REMINDER_MAILS_ENABLED: '1' }).enabled, false, 'only the word "true" switches it on');
});

test('disabled (the default): the job touches nothing, not even the database', async () => {
    const db = { query: async () => { throw new Error('the database must not be used'); } };
    const send = async () => { throw new Error('nothing may be sent'); };
    for (const env of [{}, { REMINDER_MAILS_ENABLED: 'false' }, { REMINDER_MAILS_ENABLED: '1' }]) {
        const r = await runReminderMailsJob(db, { env, send });
        assert.deepEqual(r, { sent: 0, errors: [], skipped: 'disabled' });
    }
});

test('audience SQL keeps every guard and uses the Saudi day', () => {
    const sql = audienceSql('d1');
    for (const guard of [
        'email_verified = TRUE', 'isactive = TRUE', 'email_opt_out', 'is_admin_created = FALSE', 'grandfathered_at IS NULL',
        'free_questions_used', "subscription_status = 'active'", 'payment_events', 'livemode IS DISTINCT FROM FALSE',
        'user_question_attempts', 'user_question_progress', 'login_history', "INTERVAL '3 hours'", 'retention_reminder_log',
        'comeback_email_stage IS NULL', 'end_time IS NOT NULL',
    ]) assert.ok(sql.includes(guard), guard);
    assert.ok(!audienceSql('d1', { includeComebackAudience: true }).includes('comeback_email_stage'));
    assert.ok(audienceSql('d3').includes("l1.mail_type = 'd1'") && !sql.includes('l1.mail_type'));
    assert.ok(audienceSql('d3').includes('$6') && !sql.includes('$6'), '$6 exists only in d3 (an unused parameter is an error)');
});

test('wiring: table bootstrap, schema version, both daily job lists and the cron endpoint', () => {
    const app = fs.readFileSync(path.join(here, '..', 'app.js'), 'utf8');
    assert.match(app, /SCHEMA_BOOTSTRAP_VERSION = (20|[3-9]\d)\b/);
    assert.match(app, /await ensureReminderMailLogSchema\(\)/);
    const routes = fs.readFileSync(path.join(here, '..', 'routes', 'email-campaigns.js'), 'utf8');
    assert.equal((routes.match(/\['reminderMails', runReminderMailsJob\]/g) || []).length, 2, 'daily-emails and lifecycle-emails');
    assert.match(routes, /\/api\/cron\/reminder-mails', cronAuth/);
    assert.match(routes, /'reminder-d1'/);
    // It must not have taken a Vercel cron slot (both are used) or touched the payment code.
    const vercel = JSON.parse(fs.readFileSync(path.join(here, '..', 'vercel.json'), 'utf8'));
    assert.equal(vercel.crons.length, 2);
});

test('DDL: runs in one transaction behind the advisory lock, releases the connection, rolls back on failure', async () => {
    const log = [];
    let released = 0;
    const pool = { async connect() { return { async query(sql, params) { log.push({ sql, params }); return { rows: [] }; }, release() { released++; } }; } };
    await ensureReminderMailLogTable(pool);
    assert.equal(log[0].sql, 'BEGIN');
    assert.match(log[1].sql, /pg_advisory_xact_lock/);
    assert.deepEqual(log[1].params, [REMINDER_LOG_DDL_LOCK_KEY]);
    assert.equal(log.at(-1).sql, 'COMMIT');
    assert.equal(log.length, 2 + REMINDER_LOG_DDL.length + 1);
    assert.equal(released, 1);

    const bad = { async connect() { return { async query(sql) { log.push({ sql }); if (/CREATE TABLE/.test(sql)) throw new Error('nope'); return { rows: [] }; }, release() { released++; } }; } };
    await assert.rejects(() => ensureReminderMailLogTable(bad), /nope/);
    assert.equal(log.at(-1).sql, 'ROLLBACK');
    assert.equal(released, 2);
});

// ── the SQL and the job on PGlite ──────────────────────────────────────────

const SA_MIDNIGHT = `(date_trunc('day', (NOW() AT TIME ZONE 'UTC') + INTERVAL '3 hours') - INTERVAL '3 hours')`;
/** SQL for "Saudi calendar day `daysBack` days ago at `hour`:00" as a UTC-naive timestamp. */
const day = (daysBack, hour) => `(${SA_MIDNIGHT} - INTERVAL '${daysBack} days' + INTERVAL '${hour} hours')`;

async function setup() {
    const db = new PGlite();
    await db.exec(`
        CREATE TABLE accounts (
            id SERIAL PRIMARY KEY, username text, email text, track text DEFAULT 'medical', preferred_lang text DEFAULT 'ar',
            email_verified boolean DEFAULT TRUE, isactive boolean DEFAULT TRUE, email_opt_out boolean DEFAULT FALSE,
            is_admin_created boolean NOT NULL DEFAULT FALSE, grandfathered_at timestamptz,
            free_questions_used int NOT NULL DEFAULT 0, free_allowance int DEFAULT 10,
            subscription_status text DEFAULT 'free', subscription_expiry_date timestamptz, comeback_email_stage int);
        CREATE TABLE user_question_attempts (id SERIAL PRIMARY KEY, user_id int, attempted_at timestamp);
        CREATE TABLE user_question_progress (id SERIAL PRIMARY KEY, user_id int, completed_at timestamp);
        CREATE TABLE login_history (id SERIAL PRIMARY KEY, user_id int, login_time timestamp, country text);
        CREATE TABLE user_quiz_sessions (id SERIAL PRIMARY KEY, user_id int, end_time timestamp);
        CREATE TABLE payment_events (id SERIAL PRIMARY KEY, account_id int, status text, livemode boolean);
    `);
    for (const sql of REMINDER_LOG_DDL) await db.exec(sql);
    return db;
}

let counter = 0;
/** One account that answered at `firstAt` (SQL expr) and has done nothing since. Overrides are column values. */
async function add(db, { firstAt = day(2, 2), via = 'attempt', country = null, email, ...cols } = {}) {
    counter += 1;
    const data = { username: `student${counter}`, email: email === undefined ? `student${counter}@example.test` : email, ...cols };
    const names = Object.keys(data);
    const { rows } = await db.query(
        `INSERT INTO accounts (${names.join(', ')}) VALUES (${names.map((_, i) => `$${i + 1}`).join(', ')}) RETURNING id`,
        names.map((n) => data[n]));
    const id = rows[0].id;
    if (firstAt) {
        if (via === 'attempt') await db.query(`INSERT INTO user_question_attempts (user_id, attempted_at) VALUES ($1, ${firstAt})`, [id]);
        else await db.query(`INSERT INTO user_question_progress (user_id, completed_at) VALUES ($1, ${firstAt})`, [id]);
    }
    if (country) await db.query(`INSERT INTO login_history (user_id, login_time, country) VALUES ($1, ${firstAt || day(2, 2)}, $2)`, [id, country]);
    return id;
}
const logRows = async (db) => (await db.query('SELECT * FROM retention_reminder_log ORDER BY account_id, mail_type')).rows;

function recorder({ failFor = new Set() } = {}) {
    const calls = [];
    const send = async (to, username, stage, opts) => {
        calls.push({ to, username, stage, ...opts });
        if (failFor.has(opts.accountId)) throw new Error('gateway down');
        return { status: 'sent' };
    };
    return { calls, send };
}
const ON = { REMINDER_MAILS_ENABLED: 'true' };

test('d1: the right people are selected, everyone else is left alone', { skip }, async () => {
    const db = await setup();
    const yes = await add(db);
    const yesProgress = await add(db, { via: 'progress' });
    const twoFinished = await add(db);
    await db.query(`INSERT INTO user_quiz_sessions (user_id, end_time) VALUES ($1, NOW()), ($1, NOW())`, [twoFinished]);
    const sameDay = await add(db);
    await db.query(`INSERT INTO user_question_attempts (user_id, attempted_at) VALUES ($1, ${day(2, 20)})`, [sameDay]); // later the SAME Saudi day
    const unpaidTestPayment = await add(db);
    await db.query(`INSERT INTO payment_events (account_id, status, livemode) VALUES ($1, 'paid', FALSE)`, [unpaidTestPayment]);
    const failedPayment = await add(db);
    await db.query(`INSERT INTO payment_events (account_id, status, livemode) VALUES ($1, 'failed', TRUE)`, [failedPayment]);
    const expiredPlan = await add(db, { subscription_status: 'active', subscription_expiry_date: new Date(Date.now() - 86400000).toISOString() });
    // `expiredPlan` has no paid event in this fixture and the term has ended: not "paid" for this job's purpose.

    const no = {
        optedOut: await add(db, { email_opt_out: true }),
        admin: await add(db, { is_admin_created: true }),
        unverified: await add(db, { email_verified: false }),
        inactive: await add(db, { isactive: false }),
        grandfathered: await add(db, { grandfathered_at: new Date().toISOString() }),
        paidActive: await add(db, { subscription_status: 'active', subscription_expiry_date: new Date(Date.now() + 30 * 86400000).toISOString() }),
        allowanceSpent: await add(db, { free_questions_used: 10 }),
        noEmail: await add(db, { email: null }),
        blankEmail: await add(db, { email: '' }),
        owner: await add(db, { email: 'ALSHRAKY3@gmail.com' }),
        neverAnswered: await add(db, { firstAt: null }),
        tooYoung: await add(db, { firstAt: `((NOW() AT TIME ZONE 'UTC') - INTERVAL '6 hours')` }),
        tooOld: await add(db, { firstAt: day(9, 2) }),
        comebackSent: await add(db, { comeback_email_stage: 1 }),
        oneSession: await add(db),
        returnedLater: await add(db),
        returnedByLogin: await add(db),
    };
    await db.query(`INSERT INTO user_quiz_sessions (user_id, end_time) VALUES ($1, NOW())`, [no.oneSession]);
    await db.query(`INSERT INTO user_question_attempts (user_id, attempted_at) VALUES ($1, ${day(1, 10)})`, [no.returnedLater]);
    await db.query(`INSERT INTO login_history (user_id, login_time, country) VALUES ($1, ${day(1, 9)}, 'SA')`, [no.returnedByLogin]);
    await db.query(`INSERT INTO payment_events (account_id, status, livemode) VALUES ($1, 'paid', TRUE)`, [
        (await add(db)),
    ]); // a paid, live payment: a separate account that must also be excluded
    const paidEventId = (await db.query('SELECT MAX(account_id) AS id FROM payment_events')).rows[0].id;

    const { calls, send } = recorder();
    const r = await runReminderMailsJob(db, { env: ON, send });
    const mailed = new Set(calls.map((c) => c.accountId));
    assert.deepEqual([...mailed].sort((a, b) => a - b),
        [yes, yesProgress, twoFinished, sameDay, unpaidTestPayment, failedPayment, expiredPlan].sort((a, b) => a - b));
    assert.ok(!mailed.has(paidEventId), 'a live paid payment excludes the account');
    for (const [why, id] of Object.entries(no)) assert.ok(!mailed.has(id), `${why} must not be mailed`);
    assert.equal(r.sent, 7);
    assert.equal(r.d1, 7);
    assert.equal(r.d3, 0);
    assert.deepEqual(r.errors, []);
    assert.ok(calls.every((c) => c.stage === 'd1' && c.idempotencyKey === `reminder:d1:${c.accountId}`));
});

test('once per mail type: a second run, and two runs at the same time, send nothing twice', { skip }, async () => {
    const db = await setup();
    const ids = [await add(db), await add(db), await add(db)];
    const first = recorder();
    await runReminderMailsJob(db, { env: ON, send: first.send });
    assert.equal(first.calls.length, 3);
    const second = recorder();
    const again = await runReminderMailsJob(db, { env: ON, send: second.send });
    assert.equal(second.calls.length, 0);
    assert.equal(again.sent, 0);
    const rows = await logRows(db);
    assert.deepEqual(rows.map((x) => [x.account_id, x.mail_type, x.status, x.gateway_status]), ids.map((id) => [id, 'd1', 'sent', 'sent']));
    assert.ok(rows.every((x) => x.sent_at && x.attempts === 1));

    // Concurrent: fresh accounts, two overlapping runs. The claim INSERT lets only one of them win each account.
    const db2 = await setup();
    for (let i = 0; i < 6; i += 1) await add(db2);
    const a = recorder();
    const b = recorder();
    await Promise.all([
        runReminderMailsJob(db2, { env: ON, send: a.send }),
        runReminderMailsJob(db2, { env: ON, send: b.send }),
    ]);
    const all = [...a.calls, ...b.calls].map((c) => c.accountId);
    assert.equal(all.length, 6);
    assert.equal(new Set(all).size, 6, 'no account was mailed by both runs');
});

test('dry run: only numbers, nothing sent, nothing written, works while the job is off', { skip }, async () => {
    const db = await setup();
    await add(db, { country: 'SA' });
    await add(db);
    await add(db, { firstAt: day(4, 2) }); // d3-age, but d1 was never sent: counts as d1 only
    const { calls, send } = recorder();

    for (const [env, force] of [[{ REMINDER_MAILS_DRY_RUN: 'true' }, null], [{}, 'dry'], [{ ...ON, REMINDER_MAILS_DRY_RUN: 'true' }, null]]) {
        const out = await runReminderMailsJob(db, { env, force, send });
        assert.equal(out.dryRun, true);
        assert.deepEqual(out.d1, { candidates: 3, saudi: 1 });
        assert.deepEqual(out.d3, { candidates: 0, saudi: 0 });
        assert.equal(out.wouldSend, 3);
        assert.equal(out.sent, 0);
        assert.equal(out.alreadySentLast24h, 0);
        assert.ok(JSON.stringify(out).indexOf('@') < 0, 'no address in the output');
    }
    assert.equal(calls.length, 0);
    assert.equal((await logRows(db)).length, 0);
});

test('caps: per run, and per rolling 24 hours', { skip }, async () => {
    const db = await setup();
    for (let i = 0; i < 7; i += 1) await add(db);
    const env = { ...ON, REMINDER_MAILS_MAX_PER_RUN: '3', REMINDER_MAILS_MAX_PER_DAY: '5' };
    const one = recorder();
    assert.equal((await runReminderMailsJob(db, { env, send: one.send })).sent, 3);
    const two = recorder();
    assert.equal((await runReminderMailsJob(db, { env, send: two.send })).sent, 2, 'the daily cap of 5 leaves 2');
    const three = recorder();
    assert.equal((await runReminderMailsJob(db, { env, send: three.send })).sent, 0, 'cap reached');
    const dry = await runReminderMailsJob(db, { env, force: 'dry' });
    assert.equal(dry.wouldSend, 0);
    // The default per-run cap is 20.
    const db2 = await setup();
    for (let i = 0; i < 25; i += 1) await add(db2);
    assert.equal((await runReminderMailsJob(db2, { env: ON, send: recorder().send })).sent, 20);
});

test('time budget: stops early and the next run carries on', { skip }, async () => {
    const db = await setup();
    for (let i = 0; i < 4; i += 1) await add(db);
    let left = 2;
    const r = await runReminderMailsJob(db, { env: ON, send: recorder().send, outOfTime: () => left-- <= 0 });
    assert.ok(r.sent < 4);
    const rest = await runReminderMailsJob(db, { env: ON, send: recorder().send });
    assert.equal(r.sent + rest.sent, 4);
});

test('Saudi accounts come first inside the cap; SAUDI_ONLY drops the rest; the comeback audience is opt-in', { skip }, async () => {
    const db = await setup();
    const other = await add(db);
    const saudi = await add(db, { country: 'SA' });
    const egypt = await add(db, { country: 'EG' });
    const r1 = recorder();
    await runReminderMailsJob(db, { env: { ...ON, REMINDER_MAILS_MAX_PER_RUN: '1' }, send: r1.send });
    assert.deepEqual(r1.calls.map((c) => c.accountId), [saudi]);
    const only = recorder();
    await runReminderMailsJob(db, { env: { ...ON, REMINDER_MAILS_SAUDI_ONLY: 'true' }, send: only.send });
    assert.equal(only.calls.length, 0, 'the only Saudi account was already mailed');
    const rest = recorder();
    await runReminderMailsJob(db, { env: ON, send: rest.send });
    assert.deepEqual(rest.calls.map((c) => c.accountId).sort(), [other, egypt].sort());

    const db2 = await setup();
    const covered = await add(db2);
    await db2.query(`INSERT INTO user_quiz_sessions (user_id, end_time) VALUES ($1, NOW())`, [covered]);
    assert.equal((await runReminderMailsJob(db2, { env: ON, send: recorder().send })).sent, 0);
    const inc = recorder();
    await runReminderMailsJob(db2, { env: { ...ON, REMINDER_MAILS_INCLUDE_COMEBACK_AUDIENCE: 'true' }, send: inc.send });
    assert.deepEqual(inc.calls.map((c) => c.accountId), [covered]);
});

test('d3: only after d1, a day later, still not back; once; never both on one day', { skip }, async () => {
    const db = await setup();
    const ready = await add(db, { firstAt: day(4, 2) });       // d1 sent 2 days ago
    const tooSoon = await add(db, { firstAt: day(4, 2) });     // d1 sent 2 hours ago
    const noD1 = await add(db, { firstAt: day(4, 2) });        // d1 never sent
    const back = await add(db, { firstAt: day(4, 2) });        // d1 sent, then came back
    const failedD1 = await add(db, { firstAt: day(4, 2) });    // d1 failed, not sent
    await db.query(`INSERT INTO user_question_attempts (user_id, attempted_at) VALUES ($1, ${day(1, 10)})`, [back]);
    await db.query(`INSERT INTO retention_reminder_log (account_id, mail_type, status, sent_at, claimed_at) VALUES
        ($1, 'd1', 'sent', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'),
        ($2, 'd1', 'sent', NOW() - INTERVAL '2 hours', NOW() - INTERVAL '2 hours'),
        ($3, 'd1', 'sent', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days')`, [ready, tooSoon, back]);
    await db.query(`INSERT INTO retention_reminder_log (account_id, mail_type, status, attempts, claimed_at) VALUES ($1, 'd1', 'failed', 3, NOW() - INTERVAL '2 days')`, [failedD1]);

    const dry = await runReminderMailsJob(db, { env: {}, force: 'dry' });
    assert.equal(dry.d3.candidates, 1);
    const { calls, send } = recorder();
    const r = await runReminderMailsJob(db, { env: ON, send });
    const d3 = calls.filter((c) => c.stage === 'd3').map((c) => c.accountId);
    const d1 = calls.filter((c) => c.stage === 'd1').map((c) => c.accountId);
    assert.deepEqual(d3, [ready]);
    assert.ok(d1.includes(noD1) && !d1.includes(ready) && !d1.includes(tooSoon) && !d1.includes(back) && !d1.includes(failedD1));
    assert.ok(!d3.includes(noD1), 'an account that just got d1 must not get d3 in the same run');
    assert.equal(r.d3, 1);
    const again = recorder();
    await runReminderMailsJob(db, { env: ON, send: again.send });
    assert.deepEqual(again.calls.filter((c) => c.stage === 'd3'), []);
    assert.deepEqual(again.calls.filter((c) => c.stage === 'd1'), []);
});

test('a failed send is recorded, not counted, retried later, and gives up after the attempt limit', { skip }, async () => {
    const db = await setup();
    const id = await add(db);
    const bad = recorder({ failFor: new Set([id]) });
    const r = await runReminderMailsJob(db, { env: ON, send: bad.send });
    assert.equal(r.sent, 0);
    assert.equal(r.errors.length, 1);
    assert.equal(r.errors[0].error, 'gateway down');
    let [row] = await logRows(db);
    assert.deepEqual([row.status, row.attempts, row.error, row.sent_at], ['failed', 1, 'gateway down', null]);

    for (let attempt = 2; attempt <= REMINDER_MAX_ATTEMPTS; attempt += 1) {
        await runReminderMailsJob(db, { env: ON, send: bad.send });
        [row] = await logRows(db);
        assert.equal(row.attempts, attempt);
    }
    const after = recorder();
    await runReminderMailsJob(db, { env: ON, send: after.send });
    assert.equal(after.calls.length, 0, `gives up after ${REMINDER_MAX_ATTEMPTS} attempts`);

    // A transient failure that recovers: retried once and then marked sent.
    const db2 = await setup();
    const id2 = await add(db2);
    await runReminderMailsJob(db2, { env: ON, send: recorder({ failFor: new Set([id2]) }).send });
    const ok = recorder();
    const r2 = await runReminderMailsJob(db2, { env: ON, send: ok.send });
    assert.equal(r2.sent, 1);
    [row] = await logRows(db2);
    assert.deepEqual([row.status, row.attempts, row.error], ['sent', 2, null]);
});

test('a row stuck in "claimed" (the process died mid-send) is never sent again automatically', { skip }, async () => {
    const db = await setup();
    const id = await add(db);
    await db.query(`INSERT INTO retention_reminder_log (account_id, mail_type, status, claimed_at) VALUES ($1, 'd1', 'claimed', NOW() - INTERVAL '3 hours')`, [id]);
    const { calls, send } = recorder();
    await runReminderMailsJob(db, { env: ON, send });
    assert.equal(calls.length, 0);
    assert.equal((await logRows(db))[0].status, 'claimed');
});

test('opting out between runs stops the next mail; the job survives a missing table', { skip }, async () => {
    const db = await setup();
    const id = await add(db);
    await db.query('UPDATE accounts SET email_opt_out = TRUE WHERE id = $1', [id]);
    const { calls, send } = recorder();
    assert.equal((await runReminderMailsJob(db, { env: ON, send })).sent, 0);
    assert.equal(calls.length, 0);

    const bare = new PGlite();
    const r = await runReminderMailsJob(bare, { env: ON, send });
    assert.equal(r.sent, 0);
    assert.equal(r.errors.length, 1, 'reported as an error entry, not thrown into the other daily jobs');
});
