import React, { useState } from 'react';
import Icon from '../common/Icon.jsx';
import { LocaleLink as Link, formatNumber } from '../../i18n';
import PlayMark from './PlayMark.jsx';

/**
 * Every topic of every exam, one exam at a time: the first lesson of each is
 * free. All five lists stay in the page (hidden, not removed).
 */
const TopicBoard = ({ exams, t, lang, isAuthenticated, onCta }) => {
    const [open, setOpen] = useState(exams[0].key);
    return (
        <>
            <div className="lx-exam-tabs" role="group" aria-label={t.pick}>
                {exams.map((e) => (
                    <button key={e.key} type="button" aria-pressed={open === e.key} aria-controls={`topics-${e.key}`} onClick={() => setOpen(e.key)}>
                        {e.code}
                    </button>
                ))}
            </div>
            {exams.map((e) => (
                <div key={e.key} id={`topics-${e.key}`} hidden={open !== e.key}>
                    <p className="lx-topics-sum">
                        {e.videos > 0 ? t.sum(formatNumber(e.videos, lang), e.specialties.length) : t.noVideos}
                    </p>
                    <ul className="lx-topics">
                        {e.specialties.map((name) => (
                            <li key={name}>
                                <span className="lx-topic-dot" aria-hidden="true">
                                    {e.videos > 0 ? <PlayMark size={18} /> : <Icon name="help-circle" size={18} />}
                                </span>
                                <span>
                                    <strong>{name}</strong>
                                    <small>{e.videos > 0 ? t.free : t.questions}</small>
                                </span>
                            </li>
                        ))}
                    </ul>
                    {!isAuthenticated && (
                        <Link to={`/signup?track=${e.key}`} className="btn lx-btn-white" onClick={() => onCta(`topics_${e.key}`)}>
                            {e.videos > 0 ? t.cta(e.code) : t.ctaQuestions(e.code)}
                        </Link>
                    )}
                </div>
            ))}
        </>
    );
};

export default TopicBoard;
