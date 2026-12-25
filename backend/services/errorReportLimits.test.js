// The privacy scrub, the de-duplication key and the daily ceiling of the alert mails.
// Nothing here may send mail: every case that reaches the throttle is one it refuses.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    scrubReport, getErrorKey, configureAlertThrottle, sendErrorNotification, notifyJobErrors,
} from './errorNotificationService.js';

test('tokens, codes and emails are removed before a report is mailed', () => {
    const out = scrubReport({
        page: '/signup/abc123def?x=1',
        endpoint: '/api/thing?username=someone@example.com&n=2',
        message: 'no account for someone@example.com',
        stackTrace: 'at f (https://www.smle-question-bank.com/assets/index-B7kh.js:1:2)',
        additionalInfo: { route: '/api/groups/seat/zzz999', note: 'Bearer abcdef' },
    });
    assert.equal(out.page, '/signup/***?x=1');
    assert.equal(out.endpoint, '/api/thing?username=***&n=2');
    assert.equal(out.message, 'no account for [email]');
    assert.equal(out.stackTrace, 'at f (https://www.smle-question-bank.com/assets/index-B7kh.js:1:2)');
    assert.deepEqual(out.additionalInfo, { route: '/api/groups/seat/***', note: 'Bearer ***' });
    assert.equal(scrubReport({ endpoint: '/api/signup/free' }).endpoint, '/api/signup/free');
});

test('the server and the browser give one failing request the same key', () => {
    const server = getErrorKey({ errorType: 'TypeError', endpoint: '/api/videos/12?a=1', statusCode: 500, additionalInfo: { middleware: 'alertOn5xx' } });
    const browser = getErrorKey({ errorType: 'SERVER_ERROR', endpoint: 'https://medquiz.vercel.app/api/videos/99', statusCode: 500 });
    assert.equal(server, browser);
});

test('two different script errors do not share a key, one repeating error does', () => {
    const key = (message) => getErrorKey({ errorType: 'GLOBAL_JS_ERROR', statusCode: 500, message });
    assert.notEqual(key('a is undefined'), key('b is undefined'));
    assert.equal(key('row 12 failed'), key('row 13 failed'));
});

test('a problem that already used its mails for the day sends none', async () => {
    const seen = [];
    configureAlertThrottle({
        query: async (sql, params) => {
            if (!params) return { rows: [] };
            seen.push(params[0]);
            return { rows: [{ count: params[0] === 'alert_day' ? 5 : 1 }] };
        },
    });
    const result = await sendErrorNotification({ errorType: 'SERVER_ERROR', endpoint: '/api/x', statusCode: 500, message: 'boom', timestamp: new Date().toISOString() });
    assert.equal(result.success, false);
    assert.match(result.message, /Rate limited/);
    assert.ok(seen.includes('alert_day'));
});

test('a cron run with only dropped connections reports nothing', async () => {
    assert.equal(await notifyJobErrors('/api/cron/x', []), null);
    assert.equal(await notifyJobErrors('/api/cron/x', [{ error: 'Connection terminated unexpectedly' }]), null);
});
