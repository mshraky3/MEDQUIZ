import test from 'node:test';
import assert from 'node:assert/strict';

test('adds the missing methods on an old browser, and they behave like the real ones', async () => {
    const native = [[1, 2, 3].at(-1), [1, 2, 3].findLast((n) => n < 3), [1, 2, 3].findLastIndex((n) => n > 9), 'ab'.at(5)];
    delete Array.prototype.at;
    delete String.prototype.at;
    delete Array.prototype.findLast;
    delete Array.prototype.findLastIndex;
    delete Object.hasOwn;
    await import('./polyfills.js');
    assert.deepEqual(
        [[1, 2, 3].at(-1), [1, 2, 3].findLast((n) => n < 3), [1, 2, 3].findLastIndex((n) => n > 9), 'ab'.at(5)],
        native
    );
    assert.equal(Object.hasOwn({ a: 1 }, 'a'), true);
    assert.equal(Object.hasOwn({}, 'toString'), false);
    assert.deepEqual(Object.keys([]), []); // not enumerable
});
