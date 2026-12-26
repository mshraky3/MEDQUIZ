import test from 'node:test';
import assert from 'node:assert/strict';
import { bankPct, clampPct } from './bankProgress.js';

test('the bank percentage weighs each specialty by its size', () => {
    assert.equal(bankPct({ questionsByType: { a: 900, b: 100 }, progressByType: { a: 10, b: 100 } }), 19);
});

test('nothing answered, or nothing loaded yet, is 0', () => {
    assert.equal(bankPct({ questionsByType: { a: 900 }, progressByType: {} }), 0);
    assert.equal(bankPct(null), 0);
    assert.equal(bankPct({ questionsByType: {} }), 0);
});

test('a percentage never leaves 0 to 100', () => {
    assert.equal(clampPct(130), 100);
    assert.equal(clampPct(-4), 0);
    assert.equal(clampPct(undefined), 0);
});
