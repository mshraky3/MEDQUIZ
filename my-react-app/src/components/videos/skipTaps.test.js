import test from 'node:test';
import assert from 'node:assert/strict';
import { nextTap, sideOf } from './skipTaps.js';

test('right is forward and left is back; the middle is neither', () => {
    assert.equal(sideOf(900, 1000), 1);
    assert.equal(sideOf(100, 1000), -1);
    assert.equal(sideOf(500, 1000), 0);
    assert.equal(sideOf(0, 0), 0);
});

test('two quick taps on one side make a double, a third keeps going', () => {
    const one = nextTap(null, 1, 1000);
    const two = nextTap(one, 1, 1200);
    const three = nextTap(two, 1, 1400);
    assert.deepEqual([one.count, two.count, three.count], [1, 2, 3]);
});

test('slow taps, or taps on different sides, are single taps', () => {
    const one = nextTap(null, 1, 1000);
    assert.equal(nextTap(one, 1, 1400).count, 1);
    assert.equal(nextTap(one, -1, 1100).count, 1);
});
