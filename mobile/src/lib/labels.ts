/**
 * Display names for the raw `question_type` and `source` values stored in the
 * DB (ports of the website's typeLabels.js and sourceLabels.js). Bank names
 * students know by their English name are proper names and stay identical in
 * both languages; only the month collections differ. Legacy source keys are
 * kept so historical quiz sessions still render a friendly name.
 */
import { Lang, TRACKS, TRACK_KEYS, pick } from './tracks';

const typeMapFor = (lang: Lang): Record<string, string> => {
  const out: Record<string, string> = {};
  TRACK_KEYS.forEach((track) => {
    TRACKS[track].specialties.forEach((s) => {
      out[s.key] = pick(s.label, lang);
    });
  });
  return out;
};

const TYPE_MAPS: Record<Lang, Record<string, string>> = { ar: typeMapFor('ar'), en: typeMapFor('en') };

export function getTypeLabel(type: string | null | undefined, lang: Lang = 'ar'): string {
  if (!type) return '';
  return (TYPE_MAPS[lang] || TYPE_MAPS.ar)[type] || type;
}

export const SOURCE_LABELS: Record<Lang, Record<string, string>> = {
  ar: {
    MedicalDecemberRecall: 'تجميعة ديسمبر 2026 (1 إلى 13 ديسمبر)',
    MedicalNovemberRecall: 'تجميعة نوفمبر 2026',
    MedicalOctoberRecall: 'تجميعة أكتوبر 2026',
    MedicalSeptemberRecall: 'تجميعة سبتمبر 2026',
    MedicalMonthlyRecall: 'التجميعات الشهرية (حتى أغسطس)',
    MedicalGameBoy: 'GameBoy',
    MedicalConfirmed: 'Confirmed',
    MedicalMidgard: 'Midgard',
    RadiologyRecall: 'تجميعات الأشعة',
    PublicHealthConfirmed: 'الأسئلة المؤكدة',
    PublicHealthAugustRecall: 'تجميعات أغسطس 2026',
    PublicHealthSeptemberRecall: 'تجميعات سبتمبر 2026',
    PublicHealthOctoberRecall: 'تجميعات أكتوبر 2026',
    PublicHealthNovemberRecall: 'تجميعات نوفمبر 2026',
    PublicHealthDecemberRecall: 'تجميعات ديسمبر 2026',
    PublicHealthBank: 'البنك العام',
    DentalExplained: 'البنك المشروح بالمراجع',
    DentalRecall2026: 'تجميعات 2026',
    DentalRecall2025: 'تجميعات 2025',
    DentalRecall2024: 'تجميعات 2024',
    NursingMostRepeated: 'Most Repeated',
    NursingConfirmed: 'Confirmed',
    NursingRecall: 'تجميعات التمريض',
    MidgardGameBoy: 'Midgard & GameBoy2026',
    January25: 'يناير 2026',
    FebMarApr25: 'فبراير – مارس – أبريل 2026',
    May26: 'مايو 2026',
    June26: 'يونيو 2026',
    NursingEMS: 'الأسئلة المؤكدة والأكثر تكراراً',
    October25: 'أكتوبر 2025',
    November25: 'نوفمبر 2025',
    December25: 'ديسمبر 2025',
    general: 'عام',
    Midgard: 'Midgard',
    GameBoy: 'GameBoy',
  },
  en: {
    MedicalDecemberRecall: 'December 2026 Recalls (1–13 Dec)',
    MedicalNovemberRecall: 'November 2026 Recalls',
    MedicalOctoberRecall: 'October 2026 Recalls',
    MedicalSeptemberRecall: 'September 2026 Recalls',
    MedicalMonthlyRecall: 'Monthly Recalls (through August)',
    MedicalGameBoy: 'GameBoy',
    MedicalConfirmed: 'Confirmed',
    MedicalMidgard: 'Midgard',
    RadiologyRecall: 'Radiology Recalls',
    PublicHealthConfirmed: 'Confirmed questions',
    PublicHealthAugustRecall: 'August 2026 Recalls',
    PublicHealthSeptemberRecall: 'September 2026 Recalls',
    PublicHealthOctoberRecall: 'October 2026 Recalls',
    PublicHealthNovemberRecall: 'November 2026 Recalls',
    PublicHealthDecemberRecall: 'December 2026 Recalls',
    PublicHealthBank: 'General bank',
    DentalExplained: 'Explained Bank (with references)',
    DentalRecall2026: '2026 Recalls',
    DentalRecall2025: '2025 Recalls',
    DentalRecall2024: '2024 Recalls',
    NursingMostRepeated: 'Most Repeated',
    NursingConfirmed: 'Confirmed',
    NursingRecall: 'Nursing Recalls',
    MidgardGameBoy: 'Midgard & GameBoy2026',
    January25: 'January 2026',
    FebMarApr25: 'February – March – April 2026',
    May26: 'May 2026',
    June26: 'June 2026',
    NursingEMS: 'Confirmed & Most Repeated questions',
    October25: 'October 2025',
    November25: 'November 2025',
    December25: 'December 2025',
    general: 'General',
    Midgard: 'Midgard',
    GameBoy: 'GameBoy',
  },
};

export function getSourceLabel(key: string | null | undefined, lang: Lang = 'ar'): string {
  const map = SOURCE_LABELS[lang] || SOURCE_LABELS.ar;
  return (key && map[key]) || key || map.general;
}
