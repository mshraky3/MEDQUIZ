/**
 * "Card seen" for the small offer links (result card, public page strip): once
 * per tab session for each placement and state, and only when on screen.
 */
import { trackFunnel } from './analytics.js';
import { currentDevice } from './androidTesters.js';
import { safeGetSessionItem, safeSetSessionItem } from './safeStorage.js';

export function watchOfferSeen(node, state, placement) {
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const key = `sqb_android_seen_${placement}_${state}`;
    const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (safeGetSessionItem(key)) return;
        safeSetSessionItem(key, '1');
        trackFunnel('android_offer_view', { state, placement, device: currentDevice() });
    }, { threshold: 0.5 });
    observer.observe(node);
    return () => observer.disconnect();
}
