import { test } from 'node:test';
import assert from 'node:assert/strict';

// safeStorage looks for a window when it is imported, so give it one first.
const store = new Map();
globalThis.window = {
    localStorage: {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v)),
        removeItem: (k) => store.delete(k),
    },
};
const { MOCK_TAG_TTL_MS, readMockTag, rememberMockSignup } = await import('./mockTag.js');

test('the sign-up tag holds the track only, and expires', () => {
    assert.deepEqual(readMockTag(), {});
    rememberMockSignup('nursing', 1000);
    assert.deepEqual(readMockTag(2000), { from_mock: 'nursing' });
    assert.deepEqual(readMockTag(1000 + MOCK_TAG_TTL_MS + 1), {});
});

test('a broken stored value reads as no tag', () => {
    store.set('sqb_from_mock', '{not json');
    assert.deepEqual(readMockTag(), {});
});
