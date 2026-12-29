/** The channel of a visit, and the first visit kept for sign-up. */
import test from 'node:test';
import assert from 'node:assert/strict';

const store = new Map();
const storage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
};
const beacons = [];
const define = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
define('localStorage', storage);
define('window', { localStorage: storage, sessionStorage: storage, location: { pathname: '/past-papers', search: '?utm_source=chatgpt.com', hostname: 'www.smle-question-bank.com' } });
define('document', { referrer: '' });
define('navigator', { sendBeacon: (_url, blob) => { beacons.push(blob); return true; } });

const { captureLandingAttribution, signupAttribution, trackFunnel, visitChannel } = await import('./analytics.js');
const last = async () => JSON.parse(await beacons.at(-1).text());

test('a link ChatGPT tagged is "ai" even without a referrer', () => {
    assert.equal(visitChannel({ utmSource: 'chatgpt.com' }), 'ai');
    assert.equal(visitChannel({ utmSource: 'perplexity', referrer: 'https://www.google.com/' }), 'ai');
    assert.equal(visitChannel({ referrer: 'https://chatgpt.com/' }), 'ai');
    assert.equal(visitChannel({ utmSource: 'telegram', referrer: 'https://t.me/x' }), 'social');
    assert.equal(visitChannel({ utmSource: 'telegram' }), 'direct');
    assert.equal(visitChannel({ referrer: 'https://www.google.com.sa/' }), 'search');
    assert.equal(visitChannel(), 'direct');
});

test('the first visit is stored once and sent with the sign-up', async () => {
    captureLandingAttribution();
    assert.equal((await last()).props.channel, 'ai');
    window.location.pathname = '/signup';
    window.location.search = '';
    captureLandingAttribution();
    assert.equal(beacons.length, 1);
    const { first, anon_id: id } = signupAttribution();
    assert.deepEqual(first, { landing: '/past-papers', referrer_host: null, channel: 'ai', utm_source: 'chatgpt.com' });
    assert.ok(id);
});

test('an automated browser says so; a new session can be passed in', async () => {
    trackFunnel('heard_from', { answer: 'ai' }, { username: 'a@example.test', sessionToken: 't' });
    let sent = await last();
    assert.equal(sent.username, 'a@example.test');
    assert.equal('webdriver' in sent.props, false);
    navigator.webdriver = true;
    trackFunnel('signup_view');
    sent = await last();
    assert.equal(sent.props.webdriver, true);
});
