import React, { useEffect, useRef, useState } from 'react';
import Icon from '../common/Icon.jsx';
import useAndroidOffer from '../landing/useAndroidOffer.js';
import { useCopy, LocaleLink as Link } from '../../i18n';
import androidTestersCopy from '../../i18n/copy/androidTesters.js';
import { currentDevice, dismissStillActive, hubCardView, resultDismissKey } from '../../utils/androidTesters.js';
import { watchOfferSeen } from '../../utils/androidTesterSeen.js';
import { ANDROID_ANCHOR } from '../../utils/androidReturn.js';
import { trackFunnel } from '../../utils/analytics.js';
import { safeGetItem, safeSetItem } from '../../utils/safeStorage.js';
import './ResultTelegramNudge.css';

const AndroidOffer = ({ blocked, children }) => {
    const t = useCopy(androidTestersCopy);
    const offer = useAndroidOffer();
    const view = hubCardView(offer.view);
    const [closed, setClosed] = useState(false);
    const [wasBlocked, setWasBlocked] = useState(blocked);
    if (blocked && !wasBlocked) setWasBlocked(true);
    // Read once per result screen, like the Telegram card.
    const [snoozed] = useState(() => dismissStillActive(safeGetItem(resultDismissKey(offer.username))));
    const ref = useRef(null);
    const showing = !!view && !snoozed && !blocked && !wasBlocked && !closed;

    useEffect(() => (showing ? watchOfferSeen(ref.current, view, 'result') : undefined), [showing, view]);

    // Closing this card must not bring the other one up in its place.
    if (closed) return null;
    // Nothing until the API answers, so one card never replaces another.
    if (!offer.settled) return null;
    if (!showing) return children;

    const joined = view === 'joined';
    return (
        <aside className="tgn-card" ref={ref}>
            <span className="tgn-icon" aria-hidden="true"><Icon name="phone" size={18} /></span>
            <div className="tgn-text">
                <strong className="tgn-title">{joined ? t.hubJoinedTitle : t.teaserTitle}</strong>
                {joined ? null : <span className="tgn-body">{t.gift}</span>}
                <span className="tgn-body">{t.saudi}</span>
                <Link
                    className="tgn-join"
                    to={`/#${ANDROID_ANCHOR}`}
                    onClick={() => trackFunnel('android_offer_click', { button: 'result_card', placement: 'result', device: currentDevice() })}
                >
                    {joined ? t.hubShowJoined : t.hubShow}
                </Link>
            </div>
            <button
                type="button"
                className="tgn-close"
                aria-label={t.hubDismiss}
                title={t.hubDismiss}
                onClick={() => {
                    safeSetItem(resultDismissKey(offer.username), String(Date.now()));
                    trackFunnel('android_offer_click', { button: 'result_dismiss', placement: 'result', device: currentDevice() });
                    setClosed(true);
                }}
            >
                <span aria-hidden="true">×</span>
            </button>
        </aside>
    );
};

/**
 * The Android testers offer under the actions of a finished quiz, on Android
 * phones only, for an account that can join or has joined. `children` (the
 * Telegram card) is drawn whenever this one is not, so two cards never stack.
 * Other devices get the children at once and cost no request.
 */
const ResultAndroidNudge = ({ blocked = false, children = null }) => {
    const [android] = useState(() => currentDevice() === 'android');
    if (!android) return children;
    return <AndroidOffer blocked={blocked}>{children}</AndroidOffer>;
};

export default ResultAndroidNudge;
