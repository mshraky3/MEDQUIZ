// AUTO-COPIED from my-react-app/src/i18n/copy/recallAnnouncement.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
/**
 * "New: December 2026 recall set (SMLE)" — the small announcement card on the landing page.
 * Same pattern as themeAnnouncement.js.
 *
 * TO REMOVE: this file, components/landing/RecallAnnouncement.* and the one
 * <RecallAnnouncement /> line in Landing.jsx. The card also hides itself after
 * SHOW_UNTIL (RecallAnnouncement.jsx), so forgetting only leaves dead code.
 *
 * Honest wording only: these sets are compiled from candidates’ memory, have no
 * written explanations, are never described as verified or reviewed (the nursing
 * answers in particular are not), and may lack a picture on some questions.
 * The December set (629 questions on 20 Dec, days 1 to 13, medical only; nursing and dental have no
 * December set) states its approximate size once, as the owner asked on 6 Dec 2026;
 * the November SNLE/SDLE sets stay linked as the newest for those two tracks.
 */
const recallAnnouncementCopy = {
    ar: {
        sectionLabel: 'إعلان: تجميعة ديسمبر 2026',
        tag: 'جديد',
        from: 'طب بشري · SMLE',
        title: 'تجميعة ديسمبر 2026: أسئلة الأيام 1 إلى 13 وصلت',
        body: 'نحو 629 سؤالاً لاختبار SMLE مجمّعة من ذاكرة المتقدمين بعد اختبارات 1 إلى 13 ديسمبر 2026 (أي الأيام الثلاثة عشر الأولى من الشهر). بعض الأسئلة قد تفتقد الصورة.',
        cta: 'ابدأ بتجميعة ديسمبر',
        more: 'التمريض وطب الأسنان: تجميعات نوفمبر ما زالت الأحدث',
        moreSnle: 'تجميعات SNLE',
        moreSdle: 'تجميعات SDLE',
        monthShort: 'ديسمبر',
        range: '1–13',
        previewLabel: 'تجميعة ديسمبر 2026، من 1 إلى 13 ديسمبر',
    },
    en: {
        sectionLabel: 'Announcement: December 2026 recall set',
        tag: 'New',
        from: 'Medicine · SMLE',
        title: 'December 2026 recall set: days 1 to 13 are here',
        body: 'About 629 SMLE questions compiled from candidates’ memory after the 1 to 13 December 2026 sittings (the first thirteen days of the month). A few questions may be missing their picture.',
        cta: 'Start the December set',
        more: 'Nursing and dentistry: the November sets are still the newest',
        moreSnle: 'SNLE sets',
        moreSdle: 'SDLE sets',
        monthShort: 'Dec',
        range: '1–13',
        previewLabel: 'December 2026 recall set, 1 to 13 December',
    },
};

export default recallAnnouncementCopy;
