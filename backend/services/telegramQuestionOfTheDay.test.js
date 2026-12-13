import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import axios from 'axios';
import { runDailyChannelPostJob } from './telegramJobs.js';

const ROW = {
    id: 1, question_text: 'Which one?', option1: 'a', option2: 'b', option3: 'c', option4: 'd',
    correct_option: 'b', explanation: 'because', question_type: 'x',
};

/** `postedToday` answers every cap count; the picker always finds ROW. */
function fakeDb(postedToday = 0) {
    return { query: async (sql) => ({ rows: /COUNT\(\*\)/.test(sql) ? [{ c: postedToday }] : sql.includes('FROM questions q') ? [ROW] : [] }) };
}

/** Runs the job with three channels configured and Telegram replaced: nothing leaves the machine. */
async function run(db, options) {
    const env = { TELEGRAM_BOT_TOKEN: 'test', TELEGRAM_CHANNEL: '@test_exam', TELEGRAM_CHANNEL_SNLE: '@test_snle', TELEGRAM_CHANNEL_SDLE: '@test_sdle' };
    const saved = Object.fromEntries(Object.keys(env).map((k) => [k, process.env[k]]));
    Object.assign(process.env, env);
    const post = mock.method(axios, 'post', async () => ({ data: { ok: true, result: { message_id: 7 } } }));
    try {
        const result = await runDailyChannelPostJob(db, options);
        return { result, polls: post.mock.calls.map((c) => c.arguments[1]) };
    } finally {
        post.mock.restore();
        for (const [k, v] of Object.entries(saved)) {
            if (v === undefined) delete process.env[k]; else process.env[k] = v;
        }
    }
}

const MORNING = new Date('2026-12-04T09:00:00Z');

test('one labelled question of the day goes to each channel', async () => {
    const { polls } = await run(fakeDb(0), { now: MORNING });
    assert.deepEqual(polls.map((p) => p.chat_id), ['@test_exam', '@test_snle', '@test_sdle']);
    assert.deepEqual(polls.map((p) => p.question), ['SMLE', 'SNLE', 'SDLE'].map((t) => `📌 Question of the day · ${t}\n\nWhich one?`));
});

test('a channel that already has today\'s question gets no second one', async () => {
    const { result, polls } = await run(fakeDb(1), { now: MORNING });
    assert.equal(polls.length, 0);
    assert.equal(result.sent, false);
});

test('nothing goes out before 06:00 UTC, except from the manual trigger', async () => {
    const early = new Date('2026-12-04T01:02:00Z');
    assert.equal((await run(fakeDb(0), { now: early })).polls.length, 0);
    assert.equal((await run(fakeDb(0), { now: early, anyHour: true })).polls.length, 3);
});
