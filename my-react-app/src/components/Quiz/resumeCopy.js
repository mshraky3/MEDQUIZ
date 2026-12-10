// "Continue your quiz". Website only: it lives here and not in i18n/copy/, which
// the Android app copies. n and t arrive already formatted for the language.
const resumeCopy = {
    ar: {
        cardTitle: (n, t) => `أكمل اختبارك (${n} من ${t})`,
        cardBody: 'توقفت قبل أن تنهيه. إجاباتك محفوظة على هذا الجهاز.',
        cardTimeUp: 'انتهى وقت هذا الاختبار. افتحه لترى نتيجتك.',
        backlogCta: (n, t) => `أكمل اختباري (${n} من ${t})`,
        lostTitle: 'اختبارك غير المكتمل ليس محفوظاً هنا',
        lostBody: 'بدأت اختباراً ولم تنهه، ولا توجد نسخة منه في هذا المتصفح: ربما بدأته على جهاز أو متصفح آخر، أو مُسحت بيانات المتصفح، أو مضت عليه ٧ أيام. إن كان مفتوحاً على جهاز آخر فأنهِه هناك، وإلا فتواصل معنا.',
        lostBack: 'العودة إلى الاختبارات',
        contact: 'تواصل معنا',
    },
    en: {
        cardTitle: (n, t) => `Continue your quiz (${n}/${t})`,
        cardBody: 'You stopped before finishing it. Your answers are saved on this device.',
        cardTimeUp: 'Time is up on this quiz. Open it to see your result.',
        backlogCta: (n, t) => `Continue my quiz (${n}/${t})`,
        lostTitle: 'Your unfinished quiz is not saved here',
        lostBody: 'You started a quiz and did not finish it, and there is no copy of it in this browser: you may have started it on another device or browser, the browser data was cleared, or 7 days have passed. If it is open on another device, finish it there. If not, contact us.',
        lostBack: 'Back to quizzes',
        contact: 'Contact us',
    },
};

export default resumeCopy;
