import { test } from 'node:test';
import assert from 'node:assert/strict';
import axios from 'axios';
import { stripMarkdown, sendQuizPoll } from './telegramClient.js';

test('markdown markers are dropped, the words stay', () => {
    assert.equal(stripMarkdown('**Answer:** give *aspirin* now'), 'Answer: give aspirin now');
    assert.equal(stripMarkdown('dose 5 * body weight'), 'dose 5 * body weight');
});

test('a quiz poll explanation carries no asterisks, cut to 200 after stripping', async (t) => {
    let sent;
    t.mock.method(axios, 'post', async (_url, payload) => { sent = payload; return { data: { ok: true, result: {} } }; });
    const before = process.env.TELEGRAM_BOT_TOKEN;
    process.env.TELEGRAM_BOT_TOKEN = 'test-token';
    t.after(() => { if (before === undefined) delete process.env.TELEGRAM_BOT_TOKEN; else process.env.TELEGRAM_BOT_TOKEN = before; });

    await sendQuizPoll('@test', { question: 'Q', options: ['a', 'b', 'c', 'd'], correctOptionIndex: 0, explanation: `**Why:** ${'x'.repeat(300)}` });

    assert.equal(sent.explanation, `Why: ${'x'.repeat(195)}`);
});
