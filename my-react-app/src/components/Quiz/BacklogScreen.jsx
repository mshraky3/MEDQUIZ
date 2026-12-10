import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import { useCopy, useLang, formatNumber } from '../../i18n';
import quizCopy from '../../i18n/copy/quiz.js';
import resumeCopy from './resumeCopy.js';
import { readResume, resumeTarget, summarizeResume } from '../../utils/quizResume.js';
import { trackFunnel } from '../../utils/analytics.js';

/**
 * The server refused a new quiz because the last one is still open
 * (`unanswered_backlog`). Not a paywall: the account still has free questions.
 * With the quiz saved on this device the button continues it; without it the
 * screen says so instead of asking for something the student cannot do.
 */
const BacklogScreen = ({ accountId, onBack }) => {
    const navigate = useNavigate();
    const t = useCopy(quizCopy).quiz;
    const r = useCopy(resumeCopy);
    const { lang, dir } = useLang();
    const [saved] = useState(() => readResume(accountId));
    const [summary] = useState(() => (saved ? summarizeResume(saved) : null));

    useEffect(() => {
        trackFunnel('quiz_backlog_shown', {
            has_saved: !!summary,
            answered: summary?.answered ?? null,
            total: summary?.total ?? null,
        });
    }, [summary]);

    const resume = () => {
        trackFunnel('quiz_resume_click', { placement: 'backlog', answered: summary.answered, total: summary.total });
        const { pathname, state } = resumeTarget(saved);
        navigate(pathname, { state, replace: true });
    };

    return (
        <div className="quiz-paywall" dir={dir}>
            <div className="quiz-paywall-card">
                <span className="quiz-paywall-icon" aria-hidden="true">
                    <Icon name="refresh" size={40} />
                </span>
                <h2>{saved ? t.paywallBacklogTitle : r.lostTitle}</h2>
                <p>{saved ? t.paywallBacklogBody : r.lostBody}</p>
                <button type="button" className="quiz-paywall-cta" onClick={saved ? resume : onBack}>
                    {saved
                        ? r.backlogCta(formatNumber(summary.answered, lang), formatNumber(summary.total, lang))
                        : r.lostBack}
                </button>
                <button type="button" className="quiz-paywall-secondary" onClick={saved ? onBack : () => navigate('/contact')}>
                    {saved ? t.paywallBack : r.contact}
                </button>
            </div>
        </div>
    );
};

export default BacklogScreen;
