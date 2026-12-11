/**
 * Copy for /telegram, the one page that lists every SQB channel. Read by
 * components/telegram/TelegramHub.jsx and by the prerender (seo/telegramHub.js).
 * Say only what is true: every channel gets one SQB question of the day, as a
 * poll, posted automatically. Review files have no
 * promised schedule. No subscriber or question counts.
 */
const telegramHubCopy = {
    ar: {
        meta: {
            title: 'قنوات SQB على تلجرام: SMLE وSNLE وSDLE',
            description: 'قنوات SQB على تلجرام لاختبار SMLE للطب وSNLE للتمريض وSDLE لطب الأسنان. سؤال اليوم على شكل تصويت مع شرح مختصر.',
            keywords: 'قناة تلجرام SMLE, قناة تلجرام SNLE, قناة تلجرام SDLE, SQB تلجرام',
        },
        home: 'الرئيسية',
        kicker: 'SQB على تلجرام',
        title: 'قنوات SQB على تلجرام',
        intro: 'لكل تخصص قناة خاصة. اختر قناة تخصصك وانضم إليها.',
        listLabel: 'قنوات التخصصات',
        fields: { medical: 'الطب البشري', nursing: 'التمريض', dental: 'طب الأسنان' },
        join: (exam) => `انضم لقناة ${exam}`,
        yourTrack: 'قناة تخصصك',
        pointsTitle: 'ماذا تجد في كل قناة؟',
        points: [
            'سؤال اليوم من SQB على شكل تصويت، يُنشر تلقائياً',
            'شرح مختصر يظهر بعد التصويت',
            'ملفات مراجعة',
        ],
    },
    en: {
        meta: {
            title: 'SQB Telegram channels: SMLE, SNLE and SDLE',
            description: 'SQB channels on Telegram for the SMLE (medicine), SNLE (nursing) and SDLE (dentistry): a question of the day as a poll, with a short explanation.',
            keywords: 'SMLE Telegram channel, SNLE Telegram channel, SDLE Telegram channel, SQB Telegram',
        },
        home: 'Home',
        kicker: 'SQB on Telegram',
        title: 'SQB channels on Telegram',
        intro: 'Each field has its own channel. Pick yours and join it.',
        listLabel: 'Channels by field',
        fields: { medical: 'Medicine', nursing: 'Nursing', dental: 'Dentistry' },
        join: (exam) => `Join the ${exam} channel`,
        yourTrack: 'Your channel',
        pointsTitle: 'What is in each channel?',
        points: [
            'An SQB question of the day as a poll, posted automatically',
            'A short explanation shown after you vote',
            'Review files',
        ],
    },
};

export default telegramHubCopy;
