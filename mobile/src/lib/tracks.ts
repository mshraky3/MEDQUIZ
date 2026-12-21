/**
 * Study tracks, a mirror of the website's utils/tracks.js and of
 * backend/config/tracks.js. Keep all three in sync: same track keys, same
 * specialty `key` strings (they are the raw questions.question_type values).
 * The server is the authority (it filters every content query by the caller's
 * own track); this file only drives what the UI offers and how it is labelled.
 *
 * Every user-facing label is `{ ar, en }`. Exam names (SMLE, SNLE) stay English.
 */

export type Lang = 'ar' | 'en';
export type Label = { ar: string; en: string };

export type Specialty = { key: string; label: Label; icon: string };

export const MEDICAL = 'medical';
export const NURSING = 'nursing';
export const DENTAL = 'dental';
export const RADIOLOGY = 'radiology';
export const PUBLIC_HEALTH = 'public_health';
export type TrackKey =
  | typeof MEDICAL
  | typeof NURSING
  | typeof DENTAL
  | typeof RADIOLOGY
  | typeof PUBLIC_HEALTH;
export const DEFAULT_TRACK: TrackKey = MEDICAL;

export type TrackDef = {
  key: TrackKey;
  label: Label;
  exam: Label;
  blurb: Label;
  bank: Label;
  icon: string;
  specialties: Specialty[];
};

export const TRACKS: Record<TrackKey, TrackDef> = {
  medical: {
    key: 'medical',
    label: { ar: 'طب بشري', en: 'Medicine' },
    exam: { ar: 'اختبار الترخيص الطبي (SMLE)', en: 'Saudi Medical Licensing Exam (SMLE)' },
    blurb: {
      ar: 'بنك أسئلة وملخصات SMLE للباطنة والجراحة والأطفال والنساء.',
      en: 'SMLE questions and summaries for medicine, surgery, paediatrics and OB/GYN.',
    },
    bank: {
      ar: 'تجميعات أكتوبر وسبتمبر والتجميعات الشهرية وGameBoy وConfirmed وMidgard',
      en: 'October, September & Monthly Recalls, GameBoy, Confirmed & Midgard questions',
    },
    icon: 'stethoscope',
    specialties: [
      { key: 'medicine', label: { ar: 'الباطنة', en: 'Internal Medicine' }, icon: 'stethoscope' },
      { key: 'surgery', label: { ar: 'الجراحة', en: 'Surgery' }, icon: 'scalpel' },
      { key: 'pediatric', label: { ar: 'الأطفال', en: 'Paediatrics' }, icon: 'baby' },
      {
        key: 'obstetrics and gynecology',
        label: { ar: 'النساء والولادة', en: 'Obstetrics & Gynaecology' },
        icon: 'venus',
      },
    ],
  },
  nursing: {
    key: 'nursing',
    label: { ar: 'تمريض', en: 'Nursing' },
    exam: { ar: 'اختبار SNLE للتمريض', en: 'Saudi Nursing Licensure Exam (SNLE)' },
    blurb: {
      ar: 'مسار التمريض: الأساسيات، الباطني والجراحي، الأمومة، الأطفال، الصحة النفسية والأدوية.',
      en: 'The nursing track: fundamentals, med-surg, maternal, paediatric, mental health and pharmacology.',
    },
    bank: { ar: 'الأسئلة المؤكدة والأكثر تكراراً', en: 'Confirmed & Most Repeated questions' },
    icon: 'shield-check',
    specialties: [
      { key: 'nursing fundamentals', label: { ar: 'أساسيات التمريض', en: 'Nursing Fundamentals' }, icon: 'shield-check' },
      {
        key: 'medical surgical nursing',
        label: { ar: 'التمريض الباطني والجراحي', en: 'Medical-Surgical Nursing' },
        icon: 'stethoscope',
      },
      {
        key: 'maternal and newborn nursing',
        label: { ar: 'تمريض الأمومة والمواليد', en: 'Maternal & Newborn Nursing' },
        icon: 'venus',
      },
      { key: 'pediatric nursing', label: { ar: 'تمريض الأطفال', en: 'Paediatric Nursing' }, icon: 'baby' },
      { key: 'mental health nursing', label: { ar: 'الصحة النفسية', en: 'Mental Health Nursing' }, icon: 'brain' },
      {
        key: 'nursing pharmacology',
        label: { ar: 'الأدوية وحسابات الجرعات', en: 'Pharmacology & Dosage Calculations' },
        icon: 'pill',
      },
    ],
  },
  dental: {
    key: 'dental',
    label: { ar: 'طب الأسنان', en: 'Dentistry' },
    exam: { ar: 'اختبار SDLE لطب الأسنان', en: 'Saudi Dental Licensing Exam (SDLE)' },
    blurb: {
      ar: 'مسار طب الأسنان: علاج الجذور والترميمية واللثة والتعويضات والتقويم والأطفال والجراحة وطب الفم.',
      en: 'The dental track: endodontics, restorative, periodontics, prosthodontics, orthodontics, paediatric, surgery and oral medicine.',
    },
    bank: { ar: 'البنك المشروح وتجميعات 2026 و2024', en: 'Explained bank, 2026 & 2024 recalls' },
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
  radiology: {
    key: 'radiology',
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
  public_health: {
    key: 'public_health',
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

// The newest collection each track promotes on the hub and the launcher (mirror of
// the website's utils/tracks.js). A key a track's bank does not hold is never found.
export const FEATURED_SOURCE_BY_TRACK: Record<TrackKey, string> = {
  [MEDICAL]: 'MedicalDecemberRecall',
  [NURSING]: 'NursingRecall',
  [DENTAL]: 'DentalRecall2025',
  // No featured card yet: its text names a month.
  [RADIOLOGY]: '',
  [PUBLIC_HEALTH]: '',
};
export const featuredSourceFor = (track: unknown): string => FEATURED_SOURCE_BY_TRACK[normalizeTrack(track)];
// Medical's featured set is December; nursing and dental feature their November sets.
export const featuredIsDecember = (track: unknown): boolean => normalizeTrack(track) === MEDICAL;

export const TRACK_KEYS = Object.keys(TRACKS) as TrackKey[];

/** Picks a language out of an `{ ar, en }` label, defaulting to Arabic. */
export const pick = (label: Label | undefined | null, lang: Lang = 'ar'): string =>
  label ? (label[lang] ?? label.ar) : '';

export function normalizeTrack(value: unknown): TrackKey {
  if (typeof value !== 'string') return DEFAULT_TRACK;
  const v = value.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(TRACKS, v) ? (v as TrackKey) : DEFAULT_TRACK;
}

export const userTrack = (user?: { track?: unknown } | null): TrackKey => normalizeTrack(user?.track);

export const specialtiesOf = (track: unknown): Specialty[] => TRACKS[normalizeTrack(track)].specialties;
export const specialtyKeys = (track: unknown): string[] => specialtiesOf(track).map((s) => s.key);
export const trackLabel = (track: unknown, lang: Lang): string => pick(TRACKS[normalizeTrack(track)].label, lang);
export const examLabel = (track: unknown, lang: Lang): string => pick(TRACKS[normalizeTrack(track)].exam, lang);
export const bankLabel = (track: unknown, lang: Lang): string => pick(TRACKS[normalizeTrack(track)].bank, lang);
