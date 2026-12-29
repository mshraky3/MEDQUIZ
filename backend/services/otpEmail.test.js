/** The code e-mail promises what a new account really gets, in both languages. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildOtpEmail } from './otpEmail.js';
import { FREE_QUESTION_ALLOWANCE } from './paymentService.js';

const HOUR = /ساعة|ساعت|hour/i;
const all = (mail) => `${mail.subject}\n${mail.text}\n${mail.html}`;

test('the sign-up mail names the real allowance and no free hour', () => {
    for (const lang of ['ar', 'en']) {
        const mail = buildOtpEmail({ purpose: 'signup', otp: '123456', lang });
        for (const part of [mail.text, mail.html]) {
            assert.match(part, new RegExp(`\\b${FREE_QUESTION_ALLOWANCE}\\b`), lang);
            assert.ok(part.includes('123456'));
        }
        assert.doesNotMatch(all(mail), HOUR, lang);
    }
});

test('the number follows the allowance, with the right Arabic noun', () => {
    const text = (n, lang) => buildOtpEmail({ purpose: 'signup', otp: '1', lang, freeQuestions: n }).text;
    assert.match(text(10, 'ar'), /10 أسئلة مجانية/);
    assert.match(text(40, 'ar'), /40 سؤالاً مجانياً/);
    assert.match(text(40, 'en'), /40 free questions/);
});

test('a reset mail offers nothing', () => {
    for (const lang of ['ar', 'en']) {
        assert.doesNotMatch(all(buildOtpEmail({ purpose: 'reset', otp: '123456', lang })), /free|مجان/i);
    }
});

test('language and direction follow the request; no language means Arabic', () => {
    assert.match(buildOtpEmail({ purpose: 'signup', otp: '1' }).html, /<html lang="ar" dir="rtl">/);
    const en = buildOtpEmail({ purpose: 'signup', otp: '1', lang: 'en' });
    assert.match(en.html, /<html lang="en" dir="ltr">/);
    assert.doesNotMatch(all(en), /[\u0600-\u06FF]/);
});
