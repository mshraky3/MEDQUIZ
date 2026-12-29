/**
 * The e-mail that carries a one-time code (POST /api/auth/send-otp), for a new
 * account or a forgotten password.
 *
 * The sign-up version says what the account opens with. That number is
 * FREE_QUESTION_ALLOWANCE and never a typed one: this mail went on promising the
 * retired free hour for months after new accounts were given ten questions.
 */
import { FREE_QUESTION_ALLOWANCE } from './paymentService.js';
import { normalizeLang } from './userEmailService.js';

const strong = (text) => `<strong style="color:#0f1e3d;">${text}</strong>`;

/** Arabic counts 3 to 10 with the plural noun and everything above with the singular. */
const freeQuestionsAr = (n) => (n >= 3 && n <= 10 ? `${n} أسئلة مجانية` : `${n} سؤالاً مجانياً`);
const freeQuestionsEn = (n) => `${n} free question${n === 1 ? '' : 's'}`;

function copyFor({ en, isSignup, otp, free }) {
    if (en) {
        return {
            subject: isSignup ? 'Your SQB activation code' : 'Your SQB password reset code',
            heading: isSignup ? 'Activate your account and start for free' : 'Your verification code',
            intro: isSignup
                ? `Enter this code to confirm your e-mail. Your account then opens with ${strong(freeQuestionsEn(free))}, no payment card needed.`
                : 'Enter this code to reset your password.',
            valid: `Valid for ${strong('5 minutes')}`,
            ignore: 'If you did not ask for this code, you can safely ignore this e-mail.',
            footer: '© 2026 SQB',
            noReply: 'This is an automated message, please do not reply to it.',
            text: isSignup
                ? `Your SQB activation code is: ${otp} (valid for 5 minutes). Your account then opens with ${freeQuestionsEn(free)}.`
                : `Your SQB password reset code is: ${otp} (valid for 5 minutes).`,
        };
    }
    return {
        subject: isSignup ? 'رمز تفعيل حسابك — SQB' : 'رمز إعادة تعيين كلمة المرور — SQB',
        heading: isSignup ? 'فعِّل حسابك وابدأ مجاناً' : 'رمز التحقق الخاص بك',
        intro: isSignup
            ? `أدخل الرمز أدناه لتأكيد بريدك، وبعد التأكيد يبدأ حسابك مع ${strong(freeQuestionsAr(free))} بدون بطاقة دفع.`
            : 'أدخل الرمز أدناه لإعادة تعيين كلمة المرور الخاصة بك.',
        valid: `صالح لمدة ${strong('5 دقائق')}`,
        ignore: 'إذا لم تطلب هذا الرمز، يمكنك تجاهل هذا البريد بأمان.',
        footer: '© 2026 SQB · بنك أسئلة SMLE والبرومترك',
        noReply: 'هذا البريد تلقائي، يُرجى عدم الرد عليه مباشرةً.',
        text: isSignup
            ? `رمز تفعيل حسابك في SQB هو: ${otp} — صالح لمدة 5 دقائق. بعد التأكيد يبدأ حسابك مع ${freeQuestionsAr(free)}.`
            : `رمز إعادة تعيين كلمة المرور في SQB هو: ${otp} — صالح لمدة 5 دقائق.`,
    };
}

/** @returns {{ subject: string, text: string, html: string }} */
export function buildOtpEmail({ purpose, otp, lang: requested, freeQuestions = FREE_QUESTION_ALLOWANCE }) {
    const lang = normalizeLang(requested);
    const en = lang === 'en';
    const c = copyFor({ en, isSignup: purpose === 'signup', otp, free: freeQuestions });
    const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${en ? 'ltr' : 'rtl'}">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f7fb;font-family:'Segoe UI',Tahoma,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:40px 16px;">
    <tr><td align="center">
      <table width="440" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5eaf3;max-width:440px;width:100%;box-shadow:0 8px 30px rgba(37,99,235,0.08);">
        <!-- Header -->
        <tr>
          <td align="center" style="padding:28px 40px;background:linear-gradient(135deg,#2563eb,#4f46e5);">
            <img src="https://www.smle-question-bank.com/tab_logo.png" width="34" height="34" alt="SQB" style="vertical-align:middle;border-radius:8px;margin-right:10px;">
            <span style="font-size:26px;font-weight:800;color:#ffffff;letter-spacing:2px;vertical-align:middle;">SQB</span>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td align="center" style="padding:36px 40px 8px;">
            <h1 style="margin:0 0 10px;font-size:19px;font-weight:800;color:#0f1e3d;">${c.heading}</h1>
            <p style="margin:0 0 28px;font-size:14px;color:#64748b;line-height:1.7;">${c.intro}</p>
            <!-- OTP Box -->
            <div style="background:#f4f7fb;border:1px solid #dbe4f3;border-radius:12px;padding:20px 40px;display:inline-block;margin-bottom:12px;">
              <span style="font-size:42px;font-weight:800;color:#2563eb;letter-spacing:14px;">${otp}</span>
            </div>
            <p style="margin:0 0 24px;font-size:12.5px;color:#94a3b8;">${c.valid}</p>
            <p style="margin:0;font-size:12.5px;color:#94a3b8;line-height:1.7;">${c.ignore}</p>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td align="center" style="padding:22px 40px 26px;border-top:1px solid #eef2f8;">
            <p style="margin:0 0 4px;font-size:12px;color:#94a3b8;">${c.footer}</p>
            <p style="margin:0;font-size:11px;color:#cbd5e1;">${c.noReply}</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
    return { subject: c.subject, text: c.text, html };
}
