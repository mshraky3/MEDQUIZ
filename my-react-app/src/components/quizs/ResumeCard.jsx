import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import { useCopy, useLang, formatNumber } from '../../i18n';
import resumeCopy from '../Quiz/resumeCopy.js';
import { pruneResumes, readResume, resumeTarget, summarizeResume } from '../../utils/quizResume.js';
import { trackFunnel } from '../../utils/analytics.js';

/** "Continue your quiz (4/10)". Renders nothing without a saved quiz. */
const ResumeCard = ({ accountId }) => {
    const navigate = useNavigate();
    const r = useCopy(resumeCopy);
    const { lang, dir } = useLang();
    const saved = useMemo(() => {
        pruneResumes();
        return readResume(accountId);
    }, [accountId]);

    if (!saved) return null;
    const { answered, total, timeUp } = summarizeResume(saved);

    const resume = () => {
        trackFunnel('quiz_resume_click', { placement: 'hub', answered, total });
        const { pathname, state } = resumeTarget(saved);
        navigate(pathname, { state });
    };

    return (
        <button type="button" className="hubx-resume" onClick={resume}>
            <span className="hubx-resume-icon" aria-hidden="true"><Icon name="refresh" size={20} /></span>
            <span className="hubx-resume-text">
                <strong>{r.cardTitle(formatNumber(answered, lang), formatNumber(total, lang))}</strong>
                <span>{timeUp ? r.cardTimeUp : r.cardBody}</span>
            </span>
            <span className="hubx-resume-go" aria-hidden="true">
                <Icon name={dir === 'rtl' ? 'chevron-left' : 'chevron-right'} size={18} />
            </span>
        </button>
    );
};

export default ResumeCard;
