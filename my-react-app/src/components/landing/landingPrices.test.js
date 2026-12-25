import test from 'node:test';
import assert from 'node:assert/strict';
import landingCopy from '../../i18n/copy/landing.js';

test('the three price cards quote the same prices as the rest of the page', () => {
    for (const lang of ['ar', 'en']) {
        const { tiers, amount, perMonth } = landingCopy[lang].value;
        assert.equal(tiers.month.price, amount);
        for (const number of [tiers.four.price, tiers.four.was, tiers.year.price]) {
            assert.ok(perMonth.includes(number), `${lang}: ${number} missing from perMonth`);
        }
    }
});
