import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
    INDEXNOW_ENDPOINT,
    buildPayloads,
    chunk,
    findKey,
    shouldSubmit,
    submitFromBuild,
    submitIndexNow,
    urlsFromSitemap,
} from '../../scripts/indexnow.mjs';

const HOST = 'www.smle-question-bank.com';
const KEY = '0123456789abcdef0123456789abcdef';

test('only a Vercel production build submits', () => {
    assert.equal(shouldSubmit({ VERCEL_ENV: 'production' }), true);
    assert.equal(shouldSubmit({ VERCEL_ENV: 'preview' }), false);
    assert.equal(shouldSubmit({ VERCEL_ENV: 'development' }), false);
    assert.equal(shouldSubmit({}), false);
});

test('urlsFromSitemap reads every loc once and decodes entities', () => {
    const xml = `<urlset><url><loc>https://${HOST}/</loc></url>
      <url><loc> https://${HOST}/a?x=1&amp;y=2 </loc></url><url><loc>https://${HOST}/</loc></url></urlset>`;
    assert.deepEqual(urlsFromSitemap(xml), [`https://${HOST}/`, `https://${HOST}/a?x=1&y=2`]);
});

test('chunk splits at the 10,000 URL IndexNow limit', () => {
    const list = Array.from({ length: 25000 }, (_, i) => i);
    assert.deepEqual(chunk(list).map((c) => c.length), [10000, 10000, 5000]);
    assert.deepEqual(chunk([]), []);
});

test('buildPayloads: host, key, keyLocation, and only URLs on our host', () => {
    const urls = [`https://${HOST}/`, `https://${HOST}/en`, 'https://other.example/x', 'not a url'];
    const [body, ...rest] = buildPayloads({ host: HOST, key: KEY, urls });
    assert.equal(rest.length, 0);
    assert.equal(body.host, HOST);
    assert.equal(body.key, KEY);
    assert.equal(body.keyLocation, `https://${HOST}/${KEY}.txt`);
    assert.deepEqual(body.urlList, [`https://${HOST}/`, `https://${HOST}/en`]);
});

test('findKey accepts only <32 hex>.txt whose content equals its name', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'indexnow-'));
    fs.writeFileSync(path.join(dir, 'ads.txt'), 'x');
    fs.writeFileSync(path.join(dir, `${'a'.repeat(32)}.txt`), 'wrong content');
    assert.equal(findKey(dir), null);
    fs.writeFileSync(path.join(dir, `${KEY}.txt`), KEY);
    assert.equal(findKey(dir), KEY);
    assert.equal(findKey(path.join(dir, 'missing')), null);
});

test('the committed key file exists, matches its own name, and is not blocked by robots.txt', () => {
    const publicDir = new URL('../../public/', import.meta.url);
    const key = findKey(fileURLToPath(publicDir));
    assert.match(key || '', /^[0-9a-f]{32}$/);
    const robots = fs.readFileSync(new URL('robots.txt', publicDir), 'utf8');
    assert.ok(!/Disallow:\s*\/?\s*$/m.test(robots), 'robots.txt must not disallow everything');
    assert.ok(!robots.includes(key));
});

test('submitIndexNow POSTs JSON to the endpoint and reports one line', async () => {
    const calls = [];
    const fetchImpl = async (url, init) => {
        calls.push({ url, init });
        return { status: 200 };
    };
    const line = await submitIndexNow({ host: HOST, key: KEY, urls: [`https://${HOST}/`], fetchImpl });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, INDEXNOW_ENDPOINT);
    assert.equal(calls[0].init.method, 'POST');
    assert.equal(JSON.parse(calls[0].init.body).key, KEY);
    assert.match(line, /submitted 1 URL\(s\) in 1 request\(s\), HTTP 200/);
    assert.ok(!line.includes('\n'));
});

test('submitIndexNow never throws: network error, missing key, empty list', async () => {
    const boom = async () => { throw new Error('network down'); };
    const a = await submitIndexNow({ host: HOST, key: KEY, urls: [`https://${HOST}/`], fetchImpl: boom });
    assert.match(a, /submit failed \(network down\)/);
    assert.match(await submitIndexNow({ host: HOST, key: null, urls: [`https://${HOST}/`] }), /no key/);
    assert.match(await submitIndexNow({ host: HOST, key: KEY, urls: [] }), /no URLs/);
});

test('submitFromBuild is a no-op outside a production build', async () => {
    assert.equal(await submitFromBuild({ distDir: '/nope', publicDir: '/nope', host: HOST, env: {} }), null);
    assert.equal(await submitFromBuild({ distDir: '/nope', publicDir: '/nope', host: HOST, env: { VERCEL_ENV: 'preview' } }), null);
    // A production build with a broken dist still must not throw.
    const line = await submitFromBuild({ distDir: '/nope', publicDir: '/nope', host: HOST, env: { VERCEL_ENV: 'production' } });
    assert.match(line, /skipped/);
});
