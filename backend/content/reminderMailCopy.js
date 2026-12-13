/**
 * Copy of the two retention reminder e-mails (services/reminderMails.js).
 *
 * THIS IS THE FILE TO EDIT to change what the mails say. Nothing else holds
 * wording. Plain strings only, no code. Edit, run `npm test` in backend/ (the
 * tests check the rules below), open a pull request.
 *
 * Which accounts get which mail:
 *   d1  answered at least one question, has not come back since the day they
 *       started, has not paid. Sent about a day after they started.
 *   d3  the same person, still not back, about three days after they started
 *       and at least a day after d1. Sent once.
 *
 * Rules for the wording (the tests enforce the ones marked [test]):
 *   - Warm, short, Saudi Arabic. English is only for accounts whose language
 *     setting is English.
 *   - No prices, no offers, no discounts, no "limited time".          [test]
 *   - No "not affiliated / not official" line (owner rule: that line lives
 *     only in the Terms and the site footer).                          [test]
 *   - No question counts and no pass-rate or score promises.          [test]
 *   - Brand is "SQB" only.                                              [test]
 *   - Never write "reply to this email" (the sender address has no mailbox);
 *     the support address is added by the template as plain text.
 *
 * Placeholders: {name} is replaced by the student's first name, or removed
 * together with the comma before it when the account name does not look like a
 * real first name (digits, symbols). Use `titleNamed` when you want the name
 * and `titlePlain` for the version without it.
 *
 * Link: the button opens `path` on the site. UTM tags are added by the code:
 * utm_source=email&utm_medium=reminder&utm_campaign=d1 (or d3).
 */

export const REMINDER_LINK_PATH = '/analysis'; // the weak-spots page; /quizs is "start a new quiz"

export const REMINDER_COPY = {
    d1: {
        subject: {
            ar: 'كمّل من وين وقفت في SQB',
            en: 'Pick up where you stopped on SQB',
        },
        titleNamed: {
            ar: 'هلا {name}، كمّل من وين وقفت',
            en: 'Hi {name}, pick up where you stopped',
        },
        titlePlain: {
            ar: 'هلا، كمّل من وين وقفت',
            en: 'Hi, pick up where you stopped',
        },
        body: {
            ar: 'بدأت تحل أسئلة في SQB، وأحسن شي تسويه الحين إنك ترجع وتكمّل. ما يحتاج وقت طويل، دقايق قليلة تكفي. افتح صفحة نقاط ضعفك وشوف وين تركّز، وكمّل من نفس المكان.',
            en: 'You started practising on SQB, and the best thing now is to come back and carry on. It does not take long, a few minutes is enough. Open your weak-spots page, see where to focus and continue from the same place.',
        },
        button: {
            ar: 'كمّل من وين وقفت ←',
            en: 'Continue where I stopped →',
        },
        // Plain-text version (shown by mail apps that do not render HTML). {link} is the button link.
        text: {
            ar: 'بدأت تحل أسئلة في SQB، كمّل من وين وقفت: {link}',
            en: 'You started practising on SQB. Continue where you stopped: {link}',
        },
    },

    d3: {
        subject: {
            ar: 'نصيحة صغيرة تفيدك في مذاكرتك',
            en: 'One small tip for your studying',
        },
        titleNamed: {
            ar: '{name}، نصيحة صغيرة قبل لا تكمّل',
            en: '{name}, one small tip before you continue',
        },
        titlePlain: {
            ar: 'نصيحة صغيرة قبل لا تكمّل',
            en: 'One small tip before you continue',
        },
        body: {
            ar: 'بعد كل اختبار، اقرأ الأسئلة اللي غلطت فيها قبل لا تحل غيرها. إذا فهمت سبب الغلطة مرة وحدة، ما تكررها. افتح صفحة نقاط ضعفك وابدأ من أضعف موضوع عندك.',
            en: 'After every quiz, read the questions you got wrong before you solve new ones. Once you understand why you missed one, you stop repeating it. Open your weak-spots page and start with your weakest topic.',
        },
        button: {
            ar: 'افتح نقاط ضعفي ←',
            en: 'Open my weak spots →',
        },
        text: {
            ar: 'نصيحة: بعد كل اختبار اقرأ الأسئلة اللي غلطت فيها قبل لا تحل غيرها. نقاط ضعفك هنا: {link}',
            en: 'Tip: after every quiz, read the questions you missed before solving new ones. Your weak spots: {link}',
        },
    },
};
