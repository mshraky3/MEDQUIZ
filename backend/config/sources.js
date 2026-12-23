/**
 * Question-bank sources — the collections *within* a track's bank.
 *
 * `track` is the hard partition (see config/tracks.js): a student only ever
 * sees their own track's questions, enforced from the session on every content
 * query. `source` is the soft partition underneath it — which collection inside
 * that bank a quiz should be drawn from.
 *
 * Both tracks now work the same way: a real, student-facing choice between the
 * collections their source material was split into.
 *
 *   A question may belong to SEVERAL collections: `questions.source` is its primary
 *   one and `questions.sources` (text[], kept in sync by a trigger, always contains
 *   `source`) is the full list. Every "which collection" filter uses `sources`.
 *
 *   medical — the 2026H2 rebuild replaced the old unified "MidgardGameBoy"
 *     bank with three genuine collections: GameBoy, Confirmed and Midgard.
 *     MonthlyRecall was added after that as a fourth, drawn from raw
 *     Telegram-compiled exam-recall text rather than the re-authored source
 *     material the other three came from (see
 *     source-material/medical/questions/MonthlyRecall/_PROGRESS.md).
 *     KEPT_SOURCES/UNIFIED_BANK describe the retired single-bank era; they stay
 *     exported only because historical quiz sessions and a couple of test
 *     scripts still reference them, not because they route any live query.
 *
 *   nursing — the bank is split the way its source material is:
 *       NursingConfirmed    — the block added in the September edition
 *       NursingMostRepeated — the core, most-repeated block
 *     Rows still on the pre-split `NursingEMS` label belong to the bank and
 *     must stay servable, which is why the nursing fallback adds no source
 *     condition at all rather than an allowlist.
 */

import { MEDICAL, NURSING, DENTAL, RADIOLOGY, PUBLIC_HEALTH, DEFAULT_TRACK, normalizeTrack } from './tracks.js';

/**
 * Sentinel the client sends for "the whole of my track's bank". Predates the
 * three-way medical split and no longer names a real source any question
 * carries — kept only because resolveSources() still special-cases it and
 * historical quiz sessions reference it literally.
 */
export const UNIFIED_BANK = 'MidgardGameBoy';

/**
 * The old single-bank-era medical allowlist. No longer used to resolve live
 * queries (see MEDICAL_SOURCES) — kept for historical `user_quiz_sessions`
 * rows and the scripts that still assert against it
 * (checkSources.js, verifyCompletionQueries.js).
 */
export const KEPT_SOURCES = ['MidgardGameBoy', 'January25', 'FebMarApr25', 'May26', 'June26'];

/**
 * The medical bank's collections, ordered by recommended study
 * priority (see SOURCE_PRIORITY) — the newest recall month first (October,
 * then September), then the older Monthly Recalls, GameBoy, Confirmed,
 * Midgard last.
 */
export const MEDICAL_SOURCES = ['MedicalDecemberRecall', 'MedicalNovemberRecall', 'MedicalOctoberRecall', 'MedicalSeptemberRecall', 'MedicalMonthlyRecall', 'MedicalGameBoy', 'MedicalConfirmed', 'MedicalMidgard'];

/**
 * Every value user_quiz_sessions.source may hold (the CHECK constraint
 * check_valid_quiz_source). Legacy values stay so historical sessions are valid.
 * ensureSchema() rebuilds the constraint from this list, so a new source only
 * needs adding here.
 */
export const ALL_SESSION_SOURCES = [
    'general', 'Midgard', 'GameBoy', 'October25', 'November25', 'December25', 'January25',
    'FebMarApr25', 'MidgardGameBoy', 'May26', 'June26', 'NursingEMS', 'NursingMostRepeated',
    'NursingConfirmed', 'MedicalGameBoy', 'MedicalConfirmed', 'MedicalMidgard',
    'MedicalMonthlyRecall', 'MedicalSeptemberRecall', 'MedicalOctoberRecall', 'MedicalNovemberRecall', 'MedicalDecemberRecall',
    'DentalExplained', 'DentalRecall2026', 'DentalRecall2024', 'DentalRecall2025', 'NursingRecall',
    'RadiologyRecall',
    'PublicHealthConfirmed', 'PublicHealthAugustRecall', 'PublicHealthSeptemberRecall', 'PublicHealthOctoberRecall',
    'PublicHealthNovemberRecall', 'PublicHealthDecemberRecall', 'PublicHealthBank',
];

/**
 * The nursing bank's two collections, ordered by recommended study priority
 * (see SOURCE_PRIORITY) — Confirmed first.
 */
export const NURSING_SOURCES = ['NursingConfirmed', 'NursingMostRepeated', 'NursingRecall'];

/**
 * The dental bank's collections, in recommended study order: the explained,
 * referenced bank first, then the two recall compilations (newest first).
 * Unlike nursing, the dental fallback DOES constrain to this list (see
 * resolveSources), so a stray label can never leak into the dental bank.
 */
export const DENTAL_SOURCES = ['DentalExplained', 'DentalRecall2026', 'DentalRecall2025', 'DentalRecall2024'];

/** The radiology (SRTLE) bank: one small collection at the soft start. Constrained like dental. */
export const RADIOLOGY_SOURCES = ['RadiologyRecall'];

/**
 * The public health (SPHLE) bank, in recommended study order: the confirmed
 * questions, then the 2026 recall months (newest first), then the general bank.
 * One question may sit in several of these (questions.sources). Constrained like dental.
 */
export const PUBLIC_HEALTH_SOURCES = [
    'PublicHealthConfirmed', 'PublicHealthDecemberRecall', 'PublicHealthNovemberRecall', 'PublicHealthOctoberRecall',
    'PublicHealthSeptemberRecall', 'PublicHealthAugustRecall', 'PublicHealthBank',
];

/**
 * Which `source` values resolveSources() will honour for a track. A value not
 * listed for the caller's track is ignored, so a crafted one can never reach
 * another bank (and `track` filtering would block it regardless).
 */
export const SELECTABLE_SOURCES = {
    [MEDICAL]: MEDICAL_SOURCES,
    [NURSING]: NURSING_SOURCES,
    [DENTAL]: DENTAL_SOURCES,
    [RADIOLOGY]: RADIOLOGY_SOURCES,
    [PUBLIC_HEALTH]: PUBLIC_HEALTH_SOURCES,
};

/**
 * Which collections the quiz launcher offers as a choice — identical to
 * SELECTABLE_SOURCES for both tracks now that medical genuinely has three
 * collections to choose between, same as nursing's two.
 *
 * The client hides the picker when a track offers fewer than two, so this is
 * only ever a UI convenience, not a content restriction.
 */
export const PICKABLE_SOURCES = {
    [MEDICAL]: MEDICAL_SOURCES,
    [NURSING]: NURSING_SOURCES,
    [DENTAL]: DENTAL_SOURCES,
    [RADIOLOGY]: RADIOLOGY_SOURCES,
    [PUBLIC_HEALTH]: PUBLIC_HEALTH_SOURCES,
};

/**
 * Recommended study order per track, most important first. A separate export
 * from PICKABLE_SOURCES (even though the values match today) because "what
 * order to query/display" and "what order to recommend studying" are
 * conceptually different things that happen to coincide right now.
 *
 * Consumed by /api/track-content-status to attach a `priority` rank to each
 * selectable source, rendered as a numbered badge in QuizLauncher.jsx.
 */
export const SOURCE_PRIORITY = {
    [MEDICAL]: MEDICAL_SOURCES,
    [NURSING]: NURSING_SOURCES,
    [DENTAL]: DENTAL_SOURCES,
    [RADIOLOGY]: RADIOLOGY_SOURCES,
    [PUBLIC_HEALTH]: PUBLIC_HEALTH_SOURCES,
};

/**
 * What the Telegram bot may post or send (owner decision, 3 Dec 2026): no
 * question from a recall set, i.e. a collection of exam questions that
 * candidates remembered or reported. This changes only the bot; the website
 * still serves every collection.
 *
 * BOT_ALLOWED_SOURCES is an allowlist on purpose: a new collection (next
 * month's recall, say) stays off the bot until somebody adds it here. Every
 * live collection must be in exactly one of the two lists (a test checks it).
 */
export const BOT_ALLOWED_SOURCES = [
    'MedicalGameBoy', 'MedicalConfirmed', 'MedicalMidgard',
    'NursingConfirmed', 'NursingMostRepeated',
    'DentalExplained',
];

export const RECALL_SOURCES = [
    'MedicalDecemberRecall', 'MedicalNovemberRecall', 'MedicalOctoberRecall', 'MedicalSeptemberRecall', 'MedicalMonthlyRecall',
    'NursingRecall',
    'DentalRecall2026', 'DentalRecall2025', 'DentalRecall2024',
];

/**
 * Resolve a requested `source` query param to the set of sources to query.
 *
 * Returns an array to constrain to, or `null` meaning "add no source
 * condition" — which also means a newly uploaded question is servable whatever
 * `source` label it carries.
 */
export function resolveSources(sourceParam, track = DEFAULT_TRACK) {
    const t = normalizeTrack(track);
    const selectable = SELECTABLE_SOURCES[t] || [];
    if (sourceParam && sourceParam !== 'mix' && sourceParam !== UNIFIED_BANK
        && selectable.includes(sourceParam)) {
        return [sourceParam];
    }
    if (t === DENTAL) return DENTAL_SOURCES;
    if (t === RADIOLOGY) return RADIOLOGY_SOURCES;
    if (t === PUBLIC_HEALTH) return PUBLIC_HEALTH_SOURCES;
    return t === MEDICAL ? MEDICAL_SOURCES : null;
}
