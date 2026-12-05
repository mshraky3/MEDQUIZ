import React, { useEffect, useRef, useState } from 'react';
import Icon from '../common/Icon.jsx';
import useAndroidOffer from './useAndroidOffer.js';
import { useCopy, useLang, LocaleLink as Link } from '../../i18n';
import androidTestersCopy from '../../i18n/copy/androidTesters.js';
import { currentDevice } from '../../utils/androidTesters.js';
import { watchOfferSeen } from '../../utils/androidTesterSeen.js';
import { ANDROID_ANCHOR } from '../../utils/androidReturn.js';
import { trackFunnel } from '../../utils/analytics.js';
import './AndroidTestersSection.css';

const Strip = () => {
    const t = useCopy(androidTestersCopy);
    const { dir } = useLang();
    const { view } = useAndroidOffer();
    const visible = view === 'guest' || view === 'join' || view === 'joined';
    const ref = useRef(null);

    useEffect(() => (visible ? watchOfferSeen(ref.current, view, 'public_page') : undefined), [visible, view]);

    if (!visible) return null;
    const joined = view === 'joined';
    return (
        <div className="atl-strip" dir={dir} ref={ref}>
            <Link
                className="atl-teaser"
                to={`/#${ANDROID_ANCHOR}`}
                onClick={() => trackFunnel('android_offer_click', { button: 'strip', placement: 'public_page', device: currentDevice() })}
            >
                <span className="atl-icon" aria-hidden="true"><Icon name="phone" size={18} /></span>
                <span className="atl-teaser-text">
                    <strong>{joined ? t.hubJoinedTitle : t.teaserTitle}</strong>
                    {joined ? null : <span>{t.gift}</span>}
                    <span className="atl-strip-note">{t.saudi}</span>
                </span>
            </Link>
        </div>
    );
};

/**
 * The testers offer on the pages people land on (public questions, past papers,
 * exam pages, guides). The device is checked first and the offer mounted only on
 * Android, so other devices cost no request.
 */
const AndroidTesterStrip = () => {
    const [android] = useState(() => currentDevice() === 'android');
    return android ? <Strip /> : null;
};

export default AndroidTesterStrip;
