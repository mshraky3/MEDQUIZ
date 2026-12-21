// Single source of truth for turning a DB `source` key into a human label.
// Used across the analysis/history views so raw ids like "MidgardGameBoy" or
// "May26" never leak into the UI. Legacy keys (general/Midgard/GameBoy) are
// kept so historical quiz sessions still render a friendly name.
//
// Bank names students know by their English name ("Midgard & GameBoy2026",
// "Most Repeated", "Confirmed") are proper names and stay identical in both
// languages; only the month collections actually differ.
export const SOURCE_LABELS = {
    ar: {
        // medical track — the newest collection, added after the 2026H2
        // rebuild's three, drawn from raw Telegram exam-recall text.
        MedicalDecemberRecall: 'تجميعة ديسمبر 2026 (1 إلى 13 ديسمبر)',
        MedicalNovemberRecall: 'تجميعة نوفمبر 2026',
        MedicalOctoberRecall: 'تجميعة أكتوبر 2026',
        MedicalSeptemberRecall: 'تجميعة سبتمبر 2026',
        // Monthly collections up to and including August; September has its own.
        MedicalMonthlyRecall: 'التجميعات الشهرية (حتى أغسطس)',
        // medical track — the 2026H2 rebuild's three collections.
        MedicalGameBoy: 'GameBoy',
        MedicalConfirmed: 'Confirmed',
        MedicalMidgard: 'Midgard',
        // dental track (SDLE)
        DentalExplained: 'البنك المشروح بالمراجع',
        DentalRecall2026: 'تجميعات 2026',
        DentalRecall2025: 'تجميعات 2025',
        DentalRecall2024: 'تجميعات 2024',
        // radiology track (SRTLE)
        RadiologyRecall: 'تجميعات الأشعة',
        // public health track (SPHLE)
        PublicHealthConfirmed: 'الأسئلة المؤكدة',
        PublicHealthAugustRecall: 'تجميعات أغسطس 2026',
        PublicHealthSeptemberRecall: 'تجميعات سبتمبر 2026',
        PublicHealthOctoberRecall: 'تجميعات أكتوبر 2026',
        PublicHealthNovemberRecall: 'تجميعات نوفمبر 2026',
        PublicHealthDecemberRecall: 'تجميعات ديسمبر 2026',
        PublicHealthBank: 'البنك العام',
        // nursing track — the bank is split the same way the medical one is:
        // the core EMS review file vs. the block appended in its September edition.
        NursingMostRepeated: 'Most Repeated',
        NursingConfirmed: 'Confirmed',
        NursingRecall: 'تجميعات التمريض',
        // legacy — retired from the bank but present in old sessions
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
        DentalExplained: 'Explained Bank (with references)',
        DentalRecall2026: '2026 Recalls',
        DentalRecall2025: '2025 Recalls',
        DentalRecall2024: '2024 Recalls',
        RadiologyRecall: 'Radiology Recalls',
        PublicHealthConfirmed: 'Confirmed questions',
        PublicHealthAugustRecall: 'August 2026 Recalls',
        PublicHealthSeptemberRecall: 'September 2026 Recalls',
        PublicHealthOctoberRecall: 'October 2026 Recalls',
        PublicHealthNovemberRecall: 'November 2026 Recalls',
        PublicHealthDecemberRecall: 'December 2026 Recalls',
        PublicHealthBank: 'General bank',
        NursingMostRepeated: 'Most Repeated',
        NursingConfirmed: 'Confirmed',
        NursingRecall: 'Nursing Recalls',
        // legacy — retired from the bank but present in old sessions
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

export const getSourceLabel = (key, lang = 'ar') => {
    const map = SOURCE_LABELS[lang] || SOURCE_LABELS.ar;
    return map[key] || key || map.general;
};
