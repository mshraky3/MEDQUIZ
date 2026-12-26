// What the browser reporter sends and what it keeps quiet about.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const store = () => {
    const data = new Map();
    return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)), removeItem: (k) => data.delete(k) };
};
const sent = [];
const net = { onLine: true, userAgent: 'test' };
let serverUp = true;
globalThis.window = { location: { pathname: '/quizs', search: '', hostname: 'site.test' }, addEventListener() {} };
Object.defineProperty(globalThis, 'navigator', { value: net, configurable: true });
globalThis.localStorage = store();
globalThis.sessionStorage = store();
globalThis.fetch = async (url, options = {}) => {
    if (!serverUp) throw new TypeError('Failed to fetch');
    if (options.body) sent.push(JSON.parse(options.body));
    return { ok: true, json: async () => ({ success: true }) };
};
console.log = () => {};
console.error = () => {};

const { reportIssue, reportApiError, reportCaught, reportUnhandledRejection } = await import('./errorTracking.js');
const settle = () => new Promise((resolve) => setImmediate(resolve));

test('a failed login never sends or stores the password', async () => {
    const config = { url: '/login', method: 'post', data: '{"password":"example-value"}' };
    const error = { message: 'Request failed with status code 500', config, response: { status: 500, data: { x: 1 } } };
    await reportApiError(error, config, error.response);
    serverUp = false;
    await reportApiError(error, { ...config, url: '/signup' }, error.response);
    serverUp = true;
    assert.equal(sent.length, 1);
    assert.equal(JSON.stringify(sent).includes('example-value'), false);
    assert.equal(localStorage.getItem('errorQueue').includes('example-value'), false);
});

test('reportIssue sends one mail per problem and nothing while offline', async () => {
    sent.length = 0;
    reportIssue('CAPTIONS_ERROR', 'no captions');
    reportIssue('CAPTIONS_ERROR', 'no captions');
    net.onLine = false;
    reportIssue('PAYMENT_FORM_ERROR', 'no form');
    net.onLine = true;
    await settle();
    assert.deepEqual(sent.map((r) => r.errorType), ['CAPTIONS_ERROR']);
});

test('a caught refusal is quiet, a caught code fault is not', async () => {
    sent.length = 0;
    reportCaught('signup', new Error('This email is already used'));
    reportCaught('signup', Object.assign(new TypeError('x'), { isAxiosError: true }));
    reportCaught('signup', new TypeError('Failed to fetch'));
    reportCaught('login', new TypeError('user is undefined'));
    reportUnhandledRejection({ reason: Object.assign(new Error('404'), { isAxiosError: true, response: { status: 404 } }) });
    await settle();
    assert.deepEqual(sent.map((r) => r.message), ['login: user is undefined']);
});

test('every screen that uses axios directly also reports its failures', () => {
    const root = fileURLToPath(new URL('../components', import.meta.url));
    const missing = readdirSync(root, { recursive: true })
        .filter((f) => f.endsWith('.jsx'))
        .filter((f) => {
            const code = readFileSync(`${root}/${f}`, 'utf8');
            return /from ['"]axios['"]/.test(code) && !code.includes('utils/axiosReporting.js');
        });
    assert.deepEqual(missing, []);
});
