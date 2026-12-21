/**
 * Study tracks — client mirror of backend/config/tracks.js.
 *
 * Keep the two in sync: same track keys, same specialty `key` strings (they are
 * the raw questions.question_type values stored in the DB). The server is the
 * authority — it filters every content query by the caller's own track — so
 * this file only drives what the UI *offers* and how it is labelled.
 *
 * Every user-facing label is `{ ar, en }`; the `key` fields are DB values and
 * never translated. Exam names (SMLE, SNLE) stay in English in both languages.
 */

export const MEDICAL = 'medical';
export const NURSING = 'nursing';
export const DENTAL = 'dental';
export const RADIOLOGY = 'radiology';
export const PUBLIC_HEALTH = 'public_health';
export const DEFAULT_TRACK = MEDICAL;

export const TRACKS = {
    [MEDICAL]: {
        key: MEDICAL,
        label: { ar: 'طب بشري', en: 'Medicine' },
        exam: { ar: 'اختبار الترخيص الطبي (SMLE)', en: 'Saudi Medical Licensing Exam (SMLE)' },
        // Shown on the signup track picker.
        blurb: {
            ar: 'بنك أسئلة وملخصات SMLE للباطنة والجراحة والأطفال والنساء.',
            en: 'SMLE questions and summaries for medicine, surgery, paediatrics and OB/GYN.',
        },
        // Display name of the track's question bank, shown on the launcher.
        // Names all three 2026H2 collections, same convention as nursing's
        // bank label below — proper names, identical in both languages.
        bank: { ar: 'تجميعات ديسمبر ونوفمبر وأكتوبر وسبتمبر والتجميعات الشهرية وGameBoy وConfirmed وMidgard', en: 'December, November, October, September & Monthly Recalls, GameBoy, Confirmed & Midgard questions' },
        icon: 'stethoscope',
        specialties: [
            { key: 'medicine', label: { ar: 'الباطنة', en: 'Internal Medicine' }, icon: 'stethoscope' },
            { key: 'surgery', label: { ar: 'الجراحة', en: 'Surgery' }, icon: 'scalpel' },
            { key: 'pediatric', label: { ar: 'الأطفال', en: 'Paediatrics' }, icon: 'baby' },
            { key: 'obstetrics and gynecology', label: { ar: 'النساء والولادة', en: 'Obstetrics & Gynaecology' }, icon: 'venus' },
        ],
    },
    [NURSING]: {
        key: NURSING,
        label: { ar: 'تمريض', en: 'Nursing' },
        exam: { ar: 'اختبار SNLE للتمريض', en: 'Saudi Nursing Licensure Exam (SNLE)' },
        blurb: {
            ar: 'مسار التمريض: الأساسيات، الباطني والجراحي، الأمومة، الأطفال، الصحة النفسية والأدوية.',
            en: 'The nursing track: fundamentals, med-surg, maternal, paediatric, mental health and pharmacology.',
        },
        bank: { ar: 'الأسئلة المؤكدة والأكثر تكراراً وتجميعات التمريض', en: 'Confirmed, Most Repeated & Nursing Recalls' },
        icon: 'shield-check',
        specialties: [
            { key: 'nursing fundamentals', label: { ar: 'أساسيات التمريض', en: 'Nursing Fundamentals' }, icon: 'shield-check' },
            { key: 'medical surgical nursing', label: { ar: 'التمريض الباطني والجراحي', en: 'Medical-Surgical Nursing' }, icon: 'stethoscope' },
            { key: 'maternal and newborn nursing', label: { ar: 'تمريض الأمومة والمواليد', en: 'Maternal & Newborn Nursing' }, icon: 'venus' },
            { key: 'pediatric nursing', label: { ar: 'تمريض الأطفال', en: 'Paediatric Nursing' }, icon: 'baby' },
            { key: 'mental health nursing', label: { ar: 'الصحة النفسية', en: 'Mental Health Nursing' }, icon: 'brain' },
            { key: 'nursing pharmacology', label: { ar: 'الأدوية وحسابات الجرعات', en: 'Pharmacology & Dosage Calculations' }, icon: 'pill' },
        ],
    },
    [DENTAL]: {
        key: DENTAL,
        label: { ar: 'طب الأسنان', en: 'Dentistry' },
        exam: { ar: 'اختبار SDLE لطب الأسنان', en: 'Saudi Dental Licensing Exam (SDLE)' },
        blurb: {
            ar: 'مسار طب الأسنان: علاج الجذور والترميمية واللثة والتعويضات والتقويم والأطفال والجراحة وطب الفم.',
            en: 'The dental track: endodontics, restorative, periodontics, prosthodontics, orthodontics, paediatric, surgery and oral medicine.',
        },
        bank: { ar: 'البنك المشروح وتجميعات 2026 و2025 و2024', en: 'Explained bank, 2026, 2025 & 2024 recalls' },
        icon: 'award',
        specialties: [
            { key: 'endodontics', label: { ar: 'علاج الجذور', en: 'Endodontics' }, icon: 'target' },
            { key: 'restorative dentistry', label: { ar: 'الترميمية', en: 'Restorative Dentistry' }, icon: 'pen' },
            { key: 'dental materials', label: { ar: 'المواد السنية', en: 'Dental Materials' }, icon: 'bar-chart' },
            { key: 'periodontics', label: { ar: 'أمراض اللثة', en: 'Periodontics' }, icon: 'shield-check' },
            { key: 'implant dentistry', label: { ar: 'زراعة الأسنان', en: 'Implant Dentistry' }, icon: 'zap' },
            { key: 'fixed prosthodontics', label: { ar: 'التعويضات الثابتة', en: 'Fixed Prosthodontics' }, icon: 'link' },
            { key: 'removable prosthodontics', label: { ar: 'التعويضات المتحركة', en: 'Removable Prosthodontics' }, icon: 'folder' },
            { key: 'orthodontics', label: { ar: 'تقويم الأسنان', en: 'Orthodontics' }, icon: 'trending-up' },
            { key: 'pediatric dentistry', label: { ar: 'أسنان الأطفال', en: 'Paediatric Dentistry' }, icon: 'baby' },
            { key: 'oral surgery', label: { ar: 'جراحة الفم', en: 'Oral Surgery' }, icon: 'scalpel' },
            { key: 'oral medicine and radiology', label: { ar: 'طب الفم والأشعة', en: 'Oral Medicine & Radiology' }, icon: 'eye' },
            { key: 'medical dentistry', label: { ar: 'الأدوية والحالات الطبية', en: 'Medical Dentistry' }, icon: 'pill' },
            { key: 'professionalism and infection control', label: { ar: 'الأخلاقيات ومكافحة العدوى', en: 'Professionalism & Infection Control' }, icon: 'award' },
        ],
    },
    [RADIOLOGY]: {
        key: RADIOLOGY,
        label: { ar: 'الأشعة', en: 'Radiology' },
        exam: { ar: 'اختبار SRTLE لتقنية الأشعة', en: 'Saudi Radiologic Technologist Licensure Examination (SRTLE)' },
        blurb: {
            ar: 'مسار جديد ما زال ينمو: أسئلة على أقسام اختبار SRTLE الأربعة، ونضيف المزيد تباعاً.',
            en: 'A new track that is still growing: questions across the four sections of the SRTLE, with more to come.',
        },
        bank: { ar: 'تجميعات الأشعة', en: 'Radiology recalls' },
        icon: 'eye',
        specialties: [
            { key: 'radiology professional practice', label: { ar: 'الممارسة المهنية', en: 'Professional Practice' }, icon: 'award' },
            { key: 'radiation health and safety', label: { ar: 'الصحة والسلامة', en: 'Health & Safety' }, icon: 'shield-check' },
            { key: 'imaging equipment operation', label: { ar: 'تشغيل الأجهزة', en: 'Operation of Equipment' }, icon: 'zap' },
            { key: 'imaging protocol management', label: { ar: 'إدارة البروتوكولات', en: 'Protocol Management' }, icon: 'target' },
        ],
    },
    [PUBLIC_HEALTH]: {
        key: PUBLIC_HEALTH,
        label: { ar: 'الصحة العامة', en: 'Public Health' },
        exam: { ar: 'اختبار SPHLE للصحة العامة', en: 'Saudi Public Health Licensure Examination (SPHLE)' },
        blurb: {
            ar: 'مسار الصحة العامة لاختبار SPHLE: أسئلة موزعة على أقسام الاختبار السبعة.',
            en: 'The public health track for the SPHLE: questions across the seven sections of the exam.',
        },
        bank: { ar: 'الأسئلة المؤكدة وتجميعات 2026', en: 'Confirmed questions & 2026 recalls' },
        icon: 'users',
        specialties: [
            { key: 'biological and life sciences', label: { ar: 'العلوم الحيوية', en: 'Biological & Life Sciences' }, icon: 'lightbulb' },
            { key: 'public health fundamentals', label: { ar: 'أساسيات الصحة العامة', en: 'Public Health Fundamentals' }, icon: 'shield-check' },
            { key: 'biostatistics', label: { ar: 'الإحصاء الحيوي', en: 'Biostatistics' }, icon: 'bar-chart' },
            { key: 'environmental and occupational health', label: { ar: 'الصحة البيئية والمهنية', en: 'Environmental & Occupational Health' }, icon: 'globe' },
            { key: 'epidemiology', label: { ar: 'الوبائيات', en: 'Epidemiology' }, icon: 'trending-up' },
            { key: 'health policy and management', label: { ar: 'السياسات والإدارة الصحية', en: 'Health Policy & Management' }, icon: 'clipboard' },
            { key: 'social and behavioral health', label: { ar: 'العلوم الاجتماعية والسلوكية', en: 'Social & Behavioral Health' }, icon: 'message-circle' },
        ],
    },
};

// The newest collection each track promotes on the hub and the launcher. A key a
// track's bank does not hold is simply never found, so medical's December set can
// never show for nursing or dental. Mirror: mobile/src/lib/tracks.ts.
export const FEATURED_SOURCE_BY_TRACK = {
    [MEDICAL]: 'MedicalDecemberRecall',
    [NURSING]: 'NursingRecall',
    [DENTAL]: 'DentalRecall2025',
};
export const featuredSourceFor = (track) => FEATURED_SOURCE_BY_TRACK[normalizeTrack(track)];
// Medical's featured set is December; nursing and dental feature their November sets.
export const featuredIsDecember = (track) => normalizeTrack(track) === MEDICAL;

export const TRACK_KEYS = Object.keys(TRACKS);

/** Picks a language out of an `{ ar, en }` label, defaulting to Arabic. */
export const pick = (label, lang = 'ar') => (label ? (label[lang] ?? label.ar) : '');

export function normalizeTrack(value) {
    if (typeof value !== 'string') return DEFAULT_TRACK;
    const v = value.trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(TRACKS, v) ? v : DEFAULT_TRACK;
}

/** The user's track, read from the stored session user object. */
export function userTrack(user) {
    return normalizeTrack(user?.track);
}

/** Specialty descriptors ({key, label, icon}) for a track, in display order. */
export function specialtiesOf(track) {
    return TRACKS[normalizeTrack(track)].specialties;
}

/** Raw question_type strings for a track. */
export function specialtyKeys(track) {
    return specialtiesOf(track).map((s) => s.key);
}

export function trackLabel(track, lang) {
    return pick(TRACKS[normalizeTrack(track)].label, lang);
}

export function examLabel(track, lang) {
    return pick(TRACKS[normalizeTrack(track)].exam, lang);
}

export function bankLabel(track, lang) {
    return pick(TRACKS[normalizeTrack(track)].bank, lang);
}
