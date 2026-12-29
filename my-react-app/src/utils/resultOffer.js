/** What the subscription card on the quiz result says (components/Quiz/ResultSubscribeCard.jsx). */

/**
 * Did this quiz use the last free questions? Decided when the result opens, a
 * moment before the save that spends them, so the screen does not swap one card
 * for another. `left` is freeRemaining(): null for an account without a limit.
 */
export const usesLastFreeQuestions = (left, answered) => left !== null && left <= answered;

/** The specialty with the most mistakes, or null when no single one has at least two. */
export function mostMissedTopic(answers = []) {
    const wrong = new Map();
    for (const a of answers) {
        if (!a.isCorrect && a.topic) wrong.set(a.topic, (wrong.get(a.topic) || 0) + 1);
    }
    const [first, second] = [...wrong.entries()].sort((a, b) => b[1] - a[1]);
    if (!first || first[1] < 2 || first[1] === second?.[1]) return null;
    return first[0];
}

/**
 * The personal plans as the checkout charges them, shortest first. [] while the
 * prices are unknown (the card then shows none), null when nothing is on sale.
 */
export function plansOnSale(config) {
    if (!config) return [];
    if (!config.enabled) return null;
    return (config.plans || [])
        .filter((p) => p.kind === 'individual' && Number(p.priceHalalas) > 0)
        .map((p) => ({ id: p.id, months: Number(p.months), price: Number(p.priceHalalas) / 100 }))
        .sort((a, b) => a.months - b.months);
}

/** Which button led to /subscribe (?from=quiz_result | paywall | banner), or null. */
export function subscribeFrom(search) {
    const from = new URLSearchParams(search).get('from');
    return from && /^[a-z_]{1,30}$/.test(from) ? from : null;
}
