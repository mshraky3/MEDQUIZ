import React, { useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import { UserContext } from '../../UserContext';
import { useCopy, useLang, formatNumber, LocaleLink as Link } from '../../i18n';
import quizCopy from '../../i18n/copy/quiz.js';
import { trackFunnel } from '../../utils/analytics.js';
import { freeRemaining, subscribeFreeRemaining } from '../../utils/freeAllowance.js';
import { loadPublicConfig } from '../../utils/nationalDay.js';
import { mostMissedTopic, plansOnSale } from '../../utils/resultOffer.js';
import { getTypeLabel } from '../../utils/typeLabels';
import { userTrack } from '../../utils/tracks.js';
import './ResultSubscribeCard.css';

const FEATURE_ICONS = ['book-open', 'monitor', 'bar-chart', 'clock'];

/**
 * The prices, at the moment they mean something: under the result of the quiz
 * that used the last free question, for that account and nobody else. A third of
 * the students who finished their free questions never opened the price page.
 *
 * It waits for the server to say the count is zero (utils/freeAllowance.js), and
 * the prices are the ones the checkout charges. Everything on the list exists on
 * all five tracks (videos: RELEASED in videoData.js, exam mode:
 * backend/config/exams.js); a track without one of them needs its own list.
 */
const ResultSubscribeCard = ({ correct, total, answers }) => {
    const t = useCopy(quizCopy).resultOffer;
    const { lang } = useLang();
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const left = useSyncExternalStore(subscribeFreeRemaining, () => freeRemaining(user));
    const [plans, setPlans] = useState([]);
    const ref = useRef(null);

    useEffect(() => {
        let alive = true;
        loadPublicConfig().then((config) => { if (alive) setPlans(plansOnSale(config)); });
        return () => { alive = false; };
    }, []);

    const showing = left === 0 && plans !== null;
    const track = userTrack(user);

    // Seen means on screen, once per result.
    useEffect(() => {
        if (!showing || !ref.current || typeof IntersectionObserver === 'undefined') return undefined;
        const observer = new IntersectionObserver((entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            observer.disconnect();
            trackFunnel('result_offer_view', { track, correct, total });
        }, { threshold: 0.4 });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [showing, track, correct, total]);

    if (!showing) return null;

    const missed = mostMissedTopic(answers);
    const fmt = (n) => formatNumber(n, lang);

    return (
        <section className="rsc-card" ref={ref} aria-labelledby="rsc-title">
            <h3 className="rsc-title" id="rsc-title">{t.title}</h3>
            <span className="rsc-result">
                {t.result(fmt(correct), fmt(total))}
                {missed && ` ${t.missed(getTypeLabel(missed, lang))}`}
            </span>

            <span className="rsc-lead">{t.opens}</span>
            <ul className="rsc-list">
                {t.features.map((feature, i) => (
                    <li key={feature}><Icon name={FEATURE_ICONS[i]} size={17} /><span>{feature}</span></li>
                ))}
            </ul>

            {plans.length > 0 && (
                <ul className="rsc-plans" aria-label={t.pricesLabel}>
                    {plans.map((plan) => (
                        <li key={plan.id}>
                            <span className="rsc-term">{t.term(plan.months)}</span>
                            <strong className="rsc-price">{fmt(plan.price)} <small>{t.currency}</small></strong>
                        </li>
                    ))}
                </ul>
            )}

            <button
                type="button"
                className="rsc-cta"
                onClick={() => {
                    trackFunnel('result_offer_click', { track, correct, total });
                    navigate('/subscribe?from=quiz_result');
                }}
            >
                {t.cta}
            </button>
            <span className="rsc-note">
                {t.once}{' '}<Link to="/refund-policy">{t.refund}</Link>
            </span>
        </section>
    );
};

export default ResultSubscribeCard;
