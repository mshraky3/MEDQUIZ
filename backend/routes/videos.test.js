/**
 * Video endpoints with a made-up bucket (no network) and a stand-in database.
 * The signature is checked against the worked example in AWS's SigV4 documentation.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import express from 'express';
import { videosRouter } from './videos.js';
import { presign } from '../services/videoStorage.js';
import { createVideoLibrary } from '../services/videoLibrary.js';

process.env.PAYMENT_ENFORCEMENT_ENABLED = 'true';

const ENV = {
    VIDEO_OCI_NAMESPACE: 'ns', VIDEO_OCI_REGION: 'me-riyadh-1', VIDEO_OCI_BUCKET: 'oci-bucket',
    VIDEO_OCI_ACCESS_KEY_ID: 'id', VIDEO_OCI_SECRET_ACCESS_KEY: 'secret',
    VIDEO_B2_ENDPOINT: 'https://s3.eu-central-003.backblazeb2.com', VIDEO_B2_BUCKET: 'b2-bucket',
    VIDEO_B2_KEY_ID: 'id', VIDEO_B2_APPLICATION_KEY: 'secret',
};

const lesson = (id, exam, extra) => ({ id, exam, lesson: id.split('-')[1], part: 1, title: 'T', sub: '', seconds: 60, questions: 1, poster: true, ...extra });
const BODY = { chapters: [{ at: 3, label: 'Start' }], clues: [{ clue: 'c', answer: 'a' }], traps: [], quiz: [{ stem: 'SECRET QUESTION', options: ['a', 'b'], answer: 0, clues: [], why: [] }] };
const VTT = 'WEBVTT\n\n00:00:03.000 --> 00:00:05.000\nSECRET WORDS\n';

function bucket() {
    const objects = {
        'b2-bucket': {
            '_site/catalog.json': JSON.stringify({ videos: [
                lesson('SMLE-open', 'SMLE', { free: true }),
                lesson('SMLE-shut-p1', 'SMLE', { free: false, part: 1 }),
                lesson('SMLE-shut-p2', 'SMLE', { free: false, part: 2 }),
                lesson('SMLE-standby', 'SMLE', { free: false }),
                lesson('SMLE-missing', 'SMLE', { free: true }),
                lesson('SNLE-other', 'SNLE', { free: true }),
            ] }),
            '_site/video/SMLE-open.json': JSON.stringify(BODY),
            '_site/video/SMLE-shut-p2.json': JSON.stringify(BODY),
            '_site/video/SMLE-standby.json': JSON.stringify(BODY),
            'SMLE/SMLE-standby.mp4': 'x', 'SMLE/SMLE-standby.vtt': VTT,
            'SNLE/SNLE-other.mp4': 'x', 'SNLE/SNLE-other.vtt': VTT,
        },
        'oci-bucket': {
            'SMLE/SMLE-open.mp4': 'x', 'SMLE/SMLE-open.vtt': VTT,
            'SMLE/SMLE-shut-p2.mp4': 'x', 'SMLE/SMLE-shut-p2.vtt': VTT,
            // Captions not up yet: not offered.
            'SMLE/SMLE-missing.mp4': 'x',
        },
    };
    const fetchImpl = async (url) => {
        const { pathname, searchParams } = new URL(url);
        assert.ok(searchParams.get('X-Amz-Signature'));
        const [, name, ...rest] = decodeURIComponent(pathname).split('/');
        if (searchParams.get('list-type')) {
            const keys = Object.keys(objects[name]).filter((k) => k.startsWith(searchParams.get('prefix')));
            return new Response(`<r>${keys.map((k) => `<Contents><Key>${k}</Key></Contents>`).join('')}</r>`);
        }
        const body = objects[name][rest.join('/')];
        return body === undefined ? new Response('', { status: 404 }) : new Response(body);
    };
    return { objects, fetchImpl };
}

async function serve({ env = ENV, track = 'medical', paid = false, store = bucket(), now } = {}) {
    const app = express();
    app.use('/api/videos', (req, res, next) => {
        req.userTrack = track;
        req.accountId = 1;
        req.db = { query: async () => ({ rows: [paid
            ? { subscription_status: 'active', subscription_expiry_date: new Date(Date.now() + 86400000) }
            : { subscription_status: 'free' }] }) };
        next();
    }, videosRouter(createVideoLibrary({ env, fetchImpl: store.fetchImpl, ...(now ? { now } : {}) })));
    const server = http.createServer(app).listen(0);
    const get = async (url) => {
        const res = await fetch(`http://127.0.0.1:${server.address().port}/api/videos${url}`);
        return { status: res.status, cache: res.headers.get('cache-control'), body: await res.json() };
    };
    return { get, store, close: () => server.close() };
}

test('signs a link the way AWS documents it', () => {
    const url = presign(
        { host: 'examplebucket.s3.amazonaws.com', region: 'us-east-1', bucket: '', keyId: 'AKIAIOSFODNN7EXAMPLE', secret: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY' },
        'test.txt', { expires: 86400, now: new Date('2013-05-24T00:00:00Z') },
    );
    assert.ok(url.endsWith('X-Amz-Signature=aeeed9bbccd4d02ee5c0109b86d86835f995330da4c265957d157751f604d404'), url);
});

test('no storage variables, or nothing published: the screens are off', async () => {
    const none = await serve({ env: {} });
    assert.deepEqual((await none.get('/catalog')).body, { enabled: false, videos: [] });
    assert.equal((await none.get('/SMLE-open')).status, 404);
    none.close();

    const store = bucket();
    delete store.objects['b2-bucket']['_site/catalog.json'];
    const empty = await serve({ store });
    assert.equal((await empty.get('/catalog')).body.enabled, false);
    empty.close();
});

test('lists only this track\'s videos that are fully uploaded, and numbers the parts that are here', async () => {
    const app = await serve();
    const { body, cache } = await app.get('/catalog');
    assert.equal(cache, 'private, no-store');
    assert.deepEqual(body.videos.map((v) => [v.id, v.part]).sort(), [['SMLE-open', 1], ['SMLE-shut-p2', 1], ['SMLE-standby', 1]]);
    assert.ok(body.videos.every((v) => v.ready));
    assert.equal((await app.get('/SNLE-other')).status, 404);
    assert.equal((await app.get('/SMLE-missing')).status, 404);
    app.close();

    const radiology = await serve({ track: 'radiology' });
    assert.deepEqual((await radiology.get('/catalog')).body.videos, []);
    radiology.close();
});

test('a free account plays a free lesson and gets nothing of a locked one', async () => {
    const app = await serve();
    const open = (await app.get('/SMLE-open')).body;
    assert.match(open.media.mp4, /^https:\/\/ns\.compat\.objectstorage\.me-riyadh-1\.oraclecloud\.com\/oci-bucket\/SMLE\/SMLE-open\.mp4\?.*X-Amz-Expires=7200/);
    assert.match(open.media.poster, /backblazeb2\.com\/b2-bucket\/_site\/poster\/SMLE-open\.jpg/);
    assert.equal(open.captions, VTT);
    assert.equal(open.quiz.length, 1);

    for (const id of ['SMLE-shut-p2', 'SMLE-standby']) {
        const { body } = await app.get(`/${id}`);
        assert.equal(body.locked, true);
        assert.deepEqual([body.media, body.quiz, body.clues, body.chapters, body.captions], [{}, [], [], [], undefined]);
        assert.ok(!/SECRET|X-Amz/.test(JSON.stringify(body)));
    }
    app.close();
});

test('a subscriber gets the locked lesson, from the standby when the exam\'s store lacks it', async () => {
    const app = await serve({ paid: true });
    assert.match((await app.get('/SMLE-shut-p2')).body.media.mp4, /oraclecloud\.com/);
    const standby = (await app.get('/SMLE-standby')).body;
    assert.match(standby.media.mp4, /backblazeb2\.com\/b2-bucket\/SMLE\/SMLE-standby\.mp4/);
    assert.equal(standby.captions, VTT);
    app.close();
});

test('a new upload appears after the cache runs out', async () => {
    let clock = Date.now();
    const app = await serve({ now: () => clock });
    const has = async () => (await app.get('/catalog')).body.videos.some((v) => v.id === 'SMLE-missing');
    assert.equal(await has(), false);
    app.store.objects['oci-bucket']['SMLE/SMLE-missing.vtt'] = VTT;
    assert.equal(await has(), false);
    clock += 6 * 60_000;
    assert.equal(await has(), true);
    app.close();
});
