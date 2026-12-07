// Fake client only: nothing here touches a database. Fake data throughout.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
    resetUserProgress, RESET_STEPS, recordProgressReset, ensureProgressResetLogTable,
    RESET_LOG_DDL, RESET_LOG_DDL_LOCK_KEY,
} from './progressResetService.js';

const here = path.dirname(fileURLToPath(import.meta.url));

function fakeClient({ missing = [], boom = null } = {}) {
    const log = [];
    return {
        log,
        async query(sql, params) {
            const s = sql.replace(/\s+/g, ' ').trim();
            log.push({ s, params });
            if (missing.some((m) => s.startsWith(`DELETE FROM ${m} `))) {
                const e = new Error('relation does not exist'); e.code = '42P01'; throw e;
            }
            if (boom && s.startsWith(`DELETE FROM ${boom} `)) throw new Error('disk on fire');
            return { rows: [], rowCount: 3 };
        },
    };
}
const deletes = (c) => c.log.filter((l) => l.s.startsWith('DELETE'));

test('clears quizzes, mock exams, stats and progress, scoped to the one account id', async () => {
    const c = fakeClient();
    const out = await resetUserProgress(c, 7);
    for (const t of ['final_quiz_attempts', 'final_review_sessions', 'user_question_attempts', 'user_quiz_sessions',
        'user_topic_analysis', 'user_question_progress', 'user_streaks', 'user_analysis']) {
        assert.equal(out[t], 3, t);
    }
    for (const d of deletes(c)) assert.deepEqual(d.params, [7], d.s);
    assert.ok(deletes(c).every((d) => d.s.includes('user_id = $1')));
});

test('exam attempts are removed before the exam sessions they hang off', () => {
    const names = RESET_STEPS.map(([t]) => t);
    assert.ok(names.indexOf('final_quiz_attempts') < names.indexOf('final_review_sessions'));
});

test('never touches the account, subscription, payments or free allowance', async () => {
    const c = fakeClient();
    await resetUserProgress(c, 7);
    for (const l of c.log) {
        assert.ok(!/accounts|payment|subscription|group_seats|user_achievements|user_goals|free_questions/i.test(l.s), l.s);
        assert.ok(!/^(UPDATE|INSERT)/.test(l.s), l.s);
    }
});

test('a missing table is skipped inside its savepoint and the rest still run', async () => {
    const c = fakeClient({ missing: ['user_streaks'] });
    const out = await resetUserProgress(c, 7);
    assert.equal(out.user_streaks, null);
    assert.equal(out.user_analysis, 3);
    const i = c.log.findIndex((l) => l.s.startsWith('DELETE FROM user_streaks'));
    assert.match(c.log[i - 1].s, /^SAVEPOINT/);
    assert.match(c.log[i + 1].s, /^ROLLBACK TO SAVEPOINT/);
});

test('any other error propagates so the caller can ROLLBACK the whole reset', async () => {
    const c = fakeClient({ boom: 'user_topic_analysis' });
    await assert.rejects(() => resetUserProgress(c, 7), /disk on fire/);
    assert.ok(!c.log.some((l) => l.s.startsWith('DELETE FROM user_analysis')), 'must stop at the failure');
});

test('refuses to run without an account id', async () => {
    await assert.rejects(() => resetUserProgress(fakeClient(), undefined), TypeError);
});

// ---- audit record (progress_reset_log) ----------------------------------

const warnings = () => { const w = []; return { w, warn: (...a) => w.push(a) }; };

test('audit: a record is written in the same transaction, after the reset, in its own savepoint', async () => {
    const c = fakeClient();
    const { warn } = warnings();
    await c.query('BEGIN');
    const deleted = await resetUserProgress(c, 7);
    const ok = await recordProgressReset(c, { userId: 7, source: 'POST /user-analysis/:userId/reset', deleted, log: { warn } });
    await c.query('COMMIT');
    assert.equal(ok, true);
    const i = c.log.findIndex((l) => l.s.startsWith('INSERT INTO progress_reset_log'));
    assert.ok(i > 0, 'insert issued on the same client');
    assert.match(c.log[i - 1].s, /^SAVEPOINT sp_reset_log$/);
    assert.match(c.log[i + 1].s, /^RELEASE SAVEPOINT sp_reset_log$/);
    assert.ok(i > c.log.findIndex((l) => l.s.startsWith('DELETE FROM user_analysis')), 'written after the deletes');
    assert.ok(i < c.log.findIndex((l) => l.s === 'COMMIT'), 'written before COMMIT, so it commits with the reset');
    assert.deepEqual(c.log[i].params.slice(0, 2), [7, 'POST /user-analysis/:userId/reset']);
    const counts = JSON.parse(c.log[i].params[2]);
    assert.equal(counts.user_question_progress, 3);
    assert.equal(Object.keys(counts).length, RESET_STEPS.length);
    assert.ok(!c.log.some((l) => /ROLLBACK/.test(l.s)));
});

test('audit: a failing insert (table missing) rolls back to its savepoint, warns, and the reset still commits', async () => {
    const c = fakeClient();
    const origQuery = c.query.bind(c);
    c.query = async (sql, params) => {
        if (/^\s*INSERT INTO progress_reset_log/.test(sql)) {
            c.log.push({ s: sql.replace(/\s+/g, ' ').trim(), params });
            const e = new Error('relation "progress_reset_log" does not exist'); e.code = '42P01'; throw e;
        }
        return origQuery(sql, params);
    };
    const { w, warn } = warnings();
    await c.query('BEGIN');
    const deleted = await resetUserProgress(c, 7);
    const ok = await recordProgressReset(c, { userId: 7, source: 'POST /api/reset-progress', deleted, log: { warn } });
    await c.query('COMMIT');
    assert.equal(ok, false, 'does not throw');
    assert.equal(w.length, 1);
    assert.match(String(w[0][0]), /not written/);
    const stmts = c.log.map((l) => l.s);
    const i = stmts.findIndex((s) => s.startsWith('INSERT INTO progress_reset_log'));
    assert.equal(stmts[i + 1], 'ROLLBACK TO SAVEPOINT sp_reset_log');
    assert.equal(stmts[i + 2], 'RELEASE SAVEPOINT sp_reset_log');
    assert.equal(stmts.at(-1), 'COMMIT', 'transaction is still usable and commits');
    assert.ok(!stmts.includes('ROLLBACK'), 'the whole transaction is never rolled back');
    assert.equal(deleted.user_analysis, 3, 'the reset result is untouched');
});

test('audit: even if the rollback-to-savepoint and the logger both fail, the helper does not throw', async () => {
    const client = { async query(sql) { throw new Error('connection gone: ' + sql); } };
    const ok = await recordProgressReset(client, { userId: 7, source: 'x', deleted: {}, log: { warn() { throw new Error('log down'); } } });
    assert.equal(ok, false);
});

test('audit: the table gets created under an advisory lock, in one transaction, idempotently', async () => {
    const log = [];
    let released = 0;
    const pool = { async connect() { return { async query(sql, p) { log.push({ s: sql.replace(/\s+/g, ' ').trim(), p }); return { rows: [] }; }, release() { released++; } }; } };
    await ensureProgressResetLogTable(pool);
    assert.equal(log[0].s, 'BEGIN');
    assert.match(log[1].s, /^SELECT pg_advisory_xact_lock\(\$1\)$/);
    assert.deepEqual(log[1].p, [RESET_LOG_DDL_LOCK_KEY]);
    assert.match(log[2].s, /^CREATE TABLE IF NOT EXISTS progress_reset_log \(/);
    assert.match(log[3].s, /^CREATE INDEX IF NOT EXISTS \w+ ON progress_reset_log \(user_id, reset_at\)$/);
    assert.equal(log.at(-1).s, 'COMMIT');
    assert.equal(released, 1);
    const ddl = RESET_LOG_DDL.join(' ').replace(/\s+/g, ' ');
    for (const col of ['id BIGSERIAL PRIMARY KEY', 'user_id INTEGER NOT NULL', 'reset_at TIMESTAMPTZ NOT NULL DEFAULT NOW()', 'deleted JSONB', 'source TEXT']) assert.ok(ddl.includes(col), col);
    assert.ok(!/ALTER|REFERENCES|DROP/i.test(ddl), 'additive only, no foreign key to accounts');
});

test('audit: a failing DDL rolls back, releases the connection and rejects (bootstrap reports it)', async () => {
    const log = [];
    let released = 0;
    const pool = { async connect() { return { async query(sql) { log.push(sql); if (/CREATE TABLE/.test(sql)) throw new Error('nope'); return { rows: [] }; }, release() { released++; } }; } };
    await assert.rejects(() => ensureProgressResetLogTable(pool), /nope/);
    assert.equal(log.at(-1), 'ROLLBACK');
    assert.equal(released, 1);
});

test('audit: both reset routes, the bootstrap and the version bump are wired in app.js', () => {
    const src = fs.readFileSync(path.join(here, '..', 'app.js'), 'utf8');
    assert.match(src, /SCHEMA_BOOTSTRAP_VERSION = (19|[2-9]\d)\b/);
    assert.match(src, /await ensureProgressResetLogSchema\(\)/);
    // /user-analysis/:userId/reset: reset, then audit, then COMMIT
    const a = src.slice(src.indexOf("app.post('/user-analysis/:userId/reset'"));
    const a1 = a.indexOf('resetUserProgress(client'), a2 = a.indexOf('recordProgressReset(client'), a3 = a.indexOf("COMMIT");
    assert.ok(a1 > 0 && a1 < a2 && a2 < a3, 'user-analysis reset: delete -> audit -> COMMIT');
    // /api/reset-progress: BEGIN, delete, audit, COMMIT on a dedicated client (not the pool)
    const b = src.slice(src.indexOf("app.post('/api/reset-progress'"));
    const idx = (re) => b.search(re);
    const order = [/db\.connect\(\)/, /'BEGIN'/, /DELETE FROM user_question_progress/, /recordProgressReset\(client/, /'COMMIT'/].map(idx);
    assert.ok(order.every((n) => n > 0) && order.every((n, i) => i === 0 || n > order[i - 1]), 'reset-progress: connect -> BEGIN -> delete -> audit -> COMMIT: ' + order);
    assert.ok(!/db\.query\(\s*`DELETE FROM user_question_progress/.test(src), 'no un-audited reset left');
});

test('audit: account deletion removes the reset-log rows (and tolerates the table being absent)', async () => {
    const { deleteAccountData } = await import('./accountDeletionService.js');
    const log = [];
    const c = { async query(sql) {
        const s = sql.replace(/\s+/g, ' ').trim(); log.push(s);
        if (s.startsWith('SELECT id, email')) return { rows: [{ id: 7, email: 'fake@example.test', username: 'fake', subscription_expiry_date: null }] };
        if (s.includes('FROM payment_events')) return { rows: [] };
        if (s.startsWith('DELETE FROM progress_reset_log')) { const e = new Error('missing'); e.code = '42P01'; throw e; }
        return { rows: [], rowCount: 1 };
    } };
    const r = await deleteAccountData(c, 7);
    assert.equal(r.outcome, 'deleted', 'a missing log table does not stop the deletion');
    const i = log.findIndex((s) => s.startsWith('DELETE FROM progress_reset_log WHERE user_id = $1'));
    assert.ok(i > 0 && log[i - 1].startsWith('SAVEPOINT') && log[i + 1].startsWith('ROLLBACK TO SAVEPOINT'));
    assert.ok(i < log.findIndex((s) => s.startsWith('DELETE FROM accounts')));
});
