import test from 'node:test';
import assert from 'node:assert/strict';
import resumeCopy from './resumeCopy.js';

test('Arabic and English carry the same strings', () => {
    assert.deepEqual(Object.keys(resumeCopy.ar).sort(), Object.keys(resumeCopy.en).sort());
    for (const lang of ['ar', 'en']) {
        for (const [key, value] of Object.entries(resumeCopy[lang])) {
            const text = typeof value === 'function' ? value('4', '10') : value;
            assert.ok(typeof text === 'string' && text.trim(), `${lang}.${key} is empty`);
        }
    }
    assert.equal(resumeCopy.en.cardTitle('4', '10'), 'Continue your quiz (4/10)');
});
