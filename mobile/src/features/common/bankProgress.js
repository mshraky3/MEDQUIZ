// AUTO-COPIED from my-react-app/src/utils/bankProgress.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// How much of the question bank a student has finished, from the numbers
// /api/track-content-status sends ({ questionsByType, progressByType, selectableSources }).

/** 0 to 100, whatever came in. */
export const clampPct = (value) => Math.min(100, Math.max(0, Math.round(Number(value) || 0)));

/** The whole bank: each specialty counts for as many questions as it has. */
export const bankPct = (content) => {
    const totals = content?.questionsByType || {};
    const done = content?.progressByType || {};
    const all = Object.values(totals).reduce((sum, n) => sum + n, 0);
    if (!all) return 0;
    return clampPct(Object.keys(totals).reduce((sum, type) => sum + totals[type] * clampPct(done[type]), 0) / all);
};
