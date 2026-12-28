// AUTO-COPIED from my-react-app/src/components/analysis/reportCopy.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
// Text of the report's "what now" part. The rest is in i18n/copy/analysis.js.
const reportCopy = {
    ar: {
        kicker: (name) => `خطوتك التالية · ${name}`,
        fromWrong: (n, name) => `${n === 1 ? 'خطأ واحد' : n === 2 ? 'خطآن' : n > 10 ? `${n} خطأً` : `${n} أخطاء`} من أخطائك الأخيرة في ${name} تبدو من هذا الموضوع.`,
        fromWeak: (name, pct) => `${name} أضعف تخصص لديك (\u2066${pct}%\u2069 صحيحة)، وهذا درسك التالي فيه.`,
        practise: (name) => `أسئلة ${name}`,
        ten: '10 أسئلة من البنك',
        after: 'وبعده',
        afterNote: (n) => (n === 1 ? 'خطأ واحد' : n === 2 ? 'خطآن' : n > 10 ? `${n} خطأً` : `${n} أخطاء`),
        wrongTitle: 'راجع أسئلتك الخاطئة',
        all: 'كل الدروس',
        numbers: 'أرقامك',
        details: 'التفاصيل',
    },
    en: {
        kicker: (name) => `Your next step · ${name}`,
        fromWrong: (n, name) => `${n === 1 ? '1 of your recent mistakes' : `${n} of your recent mistakes`} in ${name} ${n === 1 ? 'looks' : 'look'} like this topic.`,
        fromWeak: (name, pct) => `${name} is your weakest specialty (${pct}% right), and this is your next lesson in it.`,
        practise: (name) => `${name} questions`,
        ten: '10 questions from the bank',
        after: 'After that',
        afterNote: (n) => (n === 1 ? '1 mistake' : `${n} mistakes`),
        wrongTitle: 'Review your wrong questions',
        all: 'All lessons',
        numbers: 'Your numbers',
        details: 'Details',
    },
};

export default reportCopy;
