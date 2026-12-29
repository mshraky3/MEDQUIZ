/** Country, bot marks and the signup_source row (funnelContext.js, routes/funnel.js). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { pathToFileURL, fileURLToPath } from 'node:url';
import express from 'express';
import { HEARD_FROM, botReason, requestCountry, signupSource, withRequestContext } from './funnelContext.js';
import funnelRouter, { recordFunnelEvent, recordSignupSource } from '../routes/funnel.js';
import { funnelSnapshot } from './adminMetricsService.js';

const PHONE = 'Mozilla/5.0 (Linux; Android 14; SM-A546E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36';
const req = (headers = {}, body = {}) => ({ headers: { 'user-agent': PHONE, ...headers }, body });

test('the country comes from the edge header and nowhere else', () => {
    assert.equal(requestCountry(req({ 'x-vercel-ip-country': 'SA' })), 'SA');
    assert.equal(requestCountry(req({ 'x-vercel-ip-country': 'nonsense' })), null);
    assert.equal(requestCountry(req()), null);
    assert.deepEqual(
        withRequestContext({ track: 'smle', country: 'US', bot: 'x' }, req({ 'x-vercel-ip-country': 'EG' })),
        { track: 'smle', country: 'EG' },
    );
});

test('bots are marked; phones, in-app browsers and the Android app are not', () => {
    for (const agent of [
        'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
        'Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)',
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/143.0.0.0 Safari/537.36',
        'facebookexternalhit/1.1', 'python-requests/2.32', 'curl/8.9.1',
    ]) assert.equal(botReason(req({ 'user-agent': agent })), 'agent', agent);
    for (const agent of [
        PHONE, 'okhttp/4.12.0',
        'Mozilla/5.0 (Linux; Android 13; CUBOT NOTE 21) AppleWebKit/537.36 Chrome/143.0 Mobile Safari/537.36',
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 360.0',
    ]) assert.equal(botReason(req({ 'user-agent': agent })), null, agent);
    assert.equal(botReason({ headers: {} }), 'no_agent');
    assert.deepEqual(withRequestContext({ webdriver: true }, req()), { bot: 'webdriver' });
});

test('signup_source: the stored first visit, or the old landing_view, or unknown', () => {
    assert.deepEqual(
        signupSource({ landing: '/exams/smle', referrer_host: 'www.google.com', channel: 'search', extra: 'dropped' }),
        { landing: '/exams/smle', referrer_host: 'www.google.com', channel: 'search', utm_source: null, utm_medium: null, utm_campaign: null },
    );
    const old = signupSource(null, { landingPath: '/', referrer: 'https://t.me/sqb_exam/12?x=1', channel: 'social' });
    assert.equal(old.referrer_host, 't.me');
    assert.equal(old.landing, '/');
    assert.equal(signupSource(null, { channel: 'direct', utm_source: 'chatgpt.com' }).channel, 'ai');
    assert.deepEqual(signupSource(undefined, null), { channel: 'unknown' });
    assert.equal(signupSource({ channel: '<b>', landing: 'x'.repeat(900) }).channel, 'unknown');
    assert.equal(signupSource({ landing: 'x'.repeat(900) }).landing.length, 200);
});

test('the sign-up question accepts the answers the page offers, in both languages', () => {
    const copy = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../my-react-app/src/i18n/copy/auth.js');
    if (!fs.existsSync(copy)) return;
    return import(pathToFileURL(copy).href).then(({ default: auth }) => {
        for (const lang of ['ar', 'en']) {
            assert.deepEqual(auth[lang].heardFrom.options.map(([key]) => key), HEARD_FROM, lang);
        }
    });
});

test('a failing database never breaks a sign-up', async () => {
    const db = { query: async () => { throw new Error('down'); } };
    await recordSignupSource(db, req({}, { anon_id: 'a' }), { accountId: 1, method: 'email', track: 'smle' });
});

const PGLITE = process.env.PGLITE_PATH;
test('against PostgreSQL: what is stored, and what the panel counts', { skip: !PGLITE }, async () => {
    const { PGlite } = await import(pathToFileURL(path.join(PGLITE, 'dist/index.js')).href);
    const db = new PGlite();
    await db.query(`CREATE TABLE funnel_events (id BIGSERIAL PRIMARY KEY, account_id INT, anon_id VARCHAR(64),
        event VARCHAR(100) NOT NULL, props JSONB, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`);
    await db.query('CREATE TABLE accounts (id INT, username TEXT, session_token TEXT)');
    await db.query(`INSERT INTO accounts VALUES (7, 's@example.test', 'tok')`);

    const app = express();
    app.use(express.json());
    app.use((r, _res, next) => { r.db = db; next(); });
    app.use('/api/funnel', funnelRouter);
    const server = http.createServer(app);
    await new Promise((done) => { server.listen(0, '127.0.0.1', done); });
    const post = (body, headers = {}) => fetch(`http://127.0.0.1:${server.address().port}/api/funnel`, {
        method: 'POST', body: JSON.stringify(body),
        headers: { 'Content-Type': 'application/json', 'User-Agent': PHONE, 'x-vercel-ip-country': 'SA', ...headers },
    });
    try {
        await post({ anon_id: 'person', event: 'landing_view', props: { landingPath: '/', channel: 'direct', utm_source: 'chatgpt.com' } });
        await post({ anon_id: 'crawler', event: 'landing_view' }, { 'User-Agent': 'Googlebot/2.1' });
        await post({ anon_id: 'person', event: 'signup_source', props: { channel: 'forged' } });
        await post({ event: 'heard_from', props: { answer: 'ai' }, username: 's@example.test', sessionToken: 'tok' });
        await post({ event: 'heard_from', props: { answer: 'free text' } });
        await recordSignupSource(db, req({ 'x-vercel-ip-country': 'SA' }, { anon_id: 'person' }), { accountId: 7, method: 'google', track: 'smle' });
        await recordFunnelEvent(db, { event: 'paywall_hit', props: { reason: 'x' } });

        const { rows } = await db.query('SELECT account_id, event, props FROM funnel_events ORDER BY id');
        assert.deepEqual(rows.map((r) => r.event), ['landing_view', 'landing_view', 'heard_from', 'signup_source', 'paywall_hit']);
        assert.equal(rows[0].props.country, 'SA');
        assert.equal(rows[0].props.bot, undefined);
        assert.equal(rows[1].props.bot, 'agent');
        assert.deepEqual([rows[2].account_id, rows[2].props.answer], [7, 'ai']);
        assert.deepEqual(rows[3], { account_id: 7, event: 'signup_source', props: {
            method: 'google', track: 'smle', landing: '/', referrer_host: null, channel: 'ai',
            utm_source: 'chatgpt.com', utm_medium: null, utm_campaign: null, country: 'SA',
        } });

        const { events } = await funnelSnapshot(db, { days: 1 });
        assert.equal(events.find((e) => e.event === 'landing_view').count, 1, 'the crawler is not counted');
    } finally {
        server.close();
        await db.close();
    }
});
