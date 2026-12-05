import test from 'node:test';
import assert from 'node:assert/strict';
import { isAboutStoredSession } from './sessionExpiry.js';

const bearer = (t) => ({ Authorization: `Bearer ${t}` });

test('a 401 for the stored token ends the session', () => {
    assert.equal(isAboutStoredSession(bearer('abc'), 'abc'), true);
});

test('a 401 with no token (wrong password, Google, delete code) keeps the session', () => {
    assert.equal(isAboutStoredSession({}, 'abc'), false);
    assert.equal(isAboutStoredSession(undefined, 'abc'), false);
});

test('a 401 for a replaced token (old tab) keeps the newer session', () => {
    assert.equal(isAboutStoredSession(bearer('old'), 'new'), false);
});

test('with nothing stored the old behaviour stays', () => {
    assert.equal(isAboutStoredSession({}, null), true);
});
