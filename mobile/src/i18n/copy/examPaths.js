// AUTO-COPIED from my-react-app/src/seo/examPaths.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
/**
 * The exam section's URL structure, with no prose attached.
 *
 * Split out of i18n/copy/examGuides.js so main.jsx (which needs the list of
 * routes at start-up) does not pull that file's ~115 KB of Arabic and English
 * copy into the entry chunk. i18n/copy/examGuides.js re-exports everything
 * here, so other imports are unchanged. seo/examGuides.js keeps its own
 * examRoutePaths(); examPaths.test.js fails if the two ever differ.
 */
export const EXAMS_ROOT = '/exams';

/** The shared pages, and the four each exam owns. */
export const SHARED_PAGES = ['format', 'test-day', 'dates', 'results'];
export const EXAM_PAGES = ['blueprint', 'passing-score', 'eligibility', 'attempts'];
export const EXAM_KEYS = ['smle', 'snle'];

/**
 * Single-page guides that sit beside the exams: the dental exam (one hub page,
 * no sub-pages yet) and Prometric, which is a test-centre network, not an exam.
 * Their prose is in i18n/copy/examStandalone.js.
 */
export const STANDALONE_PAGES = ['sdle', 'sphle', 'srtle', 'prometric'];

export const examPath = (exam) => `${EXAMS_ROOT}/${exam}`;
export const examPagePath = (exam, page) => `${EXAMS_ROOT}/${exam}/${page}`;
export const sharedPagePath = (page) => `${EXAMS_ROOT}/${page}`;
export const standalonePath = (page) => `${EXAMS_ROOT}/${page}`;

/** Every language-neutral path in the section, in link order. */
export function examRoutePaths() {
    return [
        EXAMS_ROOT,
        ...SHARED_PAGES.map(sharedPagePath),
        ...EXAM_KEYS.flatMap((exam) => [
            examPath(exam),
            ...EXAM_PAGES.map((page) => examPagePath(exam, page)),
        ]),
        ...STANDALONE_PAGES.map(standalonePath),
    ];
}