/**
 * The private buckets the video lessons live in (all S3-compatible).
 *
 * Oracle holds SMLE and SRTLE, R2 holds SNLE, SDLE and SPHLE, Backblaze B2 holds a
 * standby copy of everything, and the lesson text (catalog, questions, posters).
 * Signing is AWS Signature V4 in the query string with node's own crypto, so the
 * same function signs the links a browser plays and the reads this server makes.
 */
import crypto from 'node:crypto';

const sha256 = (text) => crypto.createHash('sha256').update(text).digest('hex');
const hmac = (key, text) => crypto.createHmac('sha256', key).update(text).digest();
const encode = (text) => encodeURIComponent(text)
    .replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

/** The stores that have every one of their variables set; the others are absent. */
export function videoStores(env = process.env) {
    const read = (...names) => {
        const values = names.map((name) => String(env[name] || '').trim());
        return values.every(Boolean) ? values : null;
    };
    const stores = {};

    const oci = read('VIDEO_OCI_NAMESPACE', 'VIDEO_OCI_REGION', 'VIDEO_OCI_BUCKET',
        'VIDEO_OCI_ACCESS_KEY_ID', 'VIDEO_OCI_SECRET_ACCESS_KEY');
    if (oci) {
        const [namespace, region, bucket, keyId, secret] = oci;
        stores.oci = { host: `${namespace}.compat.objectstorage.${region}.oraclecloud.com`, region, bucket, keyId, secret };
    }

    const r2 = read('VIDEO_R2_ACCOUNT_ID', 'VIDEO_R2_BUCKET', 'VIDEO_R2_ACCESS_KEY_ID', 'VIDEO_R2_SECRET_ACCESS_KEY');
    if (r2) {
        const [account, bucket, keyId, secret] = r2;
        stores.r2 = { host: `${account}.r2.cloudflarestorage.com`, region: 'auto', bucket, keyId, secret };
    }

    const b2 = read('VIDEO_B2_ENDPOINT', 'VIDEO_B2_BUCKET', 'VIDEO_B2_KEY_ID', 'VIDEO_B2_APPLICATION_KEY');
    if (b2) {
        const [endpoint, bucket, keyId, secret] = b2;
        const host = endpoint.replace(/^https?:\/\//, '').replace(/\/+$/, '');
        stores.b2 = { host, region: host.split('.')[1], bucket, keyId, secret };
    }

    return stores;
}

/** A link that works for `expires` seconds and needs no headers. */
export function presign(store, key, { expires, method = 'GET', query = {}, now = new Date() }) {
    const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, '');
    const day = stamp.slice(0, 8);
    const scope = `${day}/${store.region}/s3/aws4_request`;
    const path = `/${[store.bucket, ...key.split('/')].filter(Boolean).map(encode).join('/')}`;
    const params = {
        ...query,
        'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
        'X-Amz-Credential': `${store.keyId}/${scope}`,
        'X-Amz-Date': stamp,
        'X-Amz-Expires': String(expires),
        'X-Amz-SignedHeaders': 'host',
    };
    const search = Object.keys(params).sort().map((name) => `${encode(name)}=${encode(params[name])}`).join('&');
    const canonical = [method, path, search, `host:${store.host}\n`, 'host', 'UNSIGNED-PAYLOAD'].join('\n');
    const signingKey = [day, store.region, 's3', 'aws4_request']
        .reduce((key2, part) => hmac(key2, part), `AWS4${store.secret}`);
    const signature = hmac(signingKey, ['AWS4-HMAC-SHA256', stamp, scope, sha256(canonical)].join('\n')).toString('hex');
    return `https://${store.host}${path}?${search}&X-Amz-Signature=${signature}`;
}

const TIMEOUT_MS = 8000;

/** One object as text, or null when it is not there. */
export async function readText(store, key, fetchImpl = fetch) {
    const res = await fetchImpl(presign(store, key, { expires: 60 }), { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (res.status === 404) return null;
    // The body of an S3 error can repeat the key id, so only the status is kept.
    if (!res.ok) throw new Error(`video storage read failed with ${res.status}`);
    return res.text();
}

/** Every object name under a prefix. */
export async function listKeys(store, prefix, fetchImpl = fetch) {
    const keys = [];
    let token = null;
    do {
        const query = { 'list-type': '2', prefix, ...(token ? { 'continuation-token': token } : {}) };
        const res = await fetchImpl(presign(store, '', { expires: 60, query }), { signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (!res.ok) throw new Error(`video storage listing failed with ${res.status}`);
        const xml = await res.text();
        for (const [, key] of xml.matchAll(/<Key>([^<]*)<\/Key>/g)) keys.push(key);
        token = /<NextContinuationToken>([^<]*)<\/NextContinuationToken>/.exec(xml)?.[1] || null;
    } while (token);
    return keys;
}
