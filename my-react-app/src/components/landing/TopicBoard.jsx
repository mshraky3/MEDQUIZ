import React, { useState } from 'react';
import Icon from '../common/Icon.jsx';
import { LocaleLink as Link, formatNumber } from '../../i18n';
import PlayMark from './PlayMark.jsx';

/**
 * Every topic of every exam, one exam at a time, drawn as lesson posters: the
 * first lesson of each is free, and each poster is a way into it. All five lists
 * stay in the page (hidden, not removed).
 */
const TopicBoard = ({ exams, t, lang, isAuthenticated, onCta }) => {
    const [open, setOpen] = useState(exams[0].key);
    return (
        <>
            <div className="lx-exam-tabs" role="group" aria-label={t.pick}>
                {exams.map((e) => (
                    <button key={e.key} type="button" data-exam={e.code} aria-pressed={open === e.key} aria-controls={`topics-${e.key}`} onClick={() => setOpen(e.key)}>
                        {e.code}
                    </button>
                ))}
            </div>
            {exams.map((e) => (
                <div key={e.key} id={`topics-${e.key}`} hidden={open !== e.key} data-exam={e.code}>
                    <p className="lx-topics-sum">
                        {e.videos > 0 ? t.sum(formatNumber(e.videos, lang), e.specialties.length) : t.noVideos}
                    </p>
                    <ul className="lx-shelf">
                        {e.specialties.map((sp) => (
                            <li key={sp.name}>
                                <Link
                                    className="lx-poster"
                                    to={isAuthenticated ? (e.videos > 0 ? '/videos' : '/quizs') : `/signup?track=${e.key}`}
                                    onClick={isAuthenticated ? undefined : () => onCta(`topics_${e.key}`)}
                                >
                                    <span className="lx-poster-art" aria-hidden="true">
                                        <Icon name={sp.icon} size={92} strokeWidth={1.25} />
                                        <span className="lx-poster-play">
                                            {e.videos > 0 ? <PlayMark size={22} /> : <Icon name="help-circle" size={22} />}
                                        </span>
                                    </span>
                                    <span className="lx-poster-text">
                                        <strong>{sp.name}</strong>
                                        <small>{e.videos > 0 ? t.free : t.questions}</small>
                                    </span>
                                </Link>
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
