// Fake client only: nothing here touches a database. Fake data throughout.
import test from 'node:test';
import assert from 'node:assert/strict';
import { resetUserProgress, RESET_STEPS } from './progressResetService.js';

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
