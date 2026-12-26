// Every way to start questions, in one box: the newest recalls, a quick quiz, a
// custom one, the wrong answers, the other collections. On the home and, in its
// compact form, on the study page.
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { track } from '@vercel/analytics';
import Icon from '../common/Icon.jsx';
import { UserContext } from '../../UserContext';
import { getSourceLabel } from '../../utils/sourceLabels';
import { telegramUrl, trackExamName } from '../../utils/telegramChannels.js';
import { trackTelegramClick } from '../../utils/telegramClick.js';
import { featuredSourceFor, userTrack } from '../../utils/tracks.js';
import { readQuizMode } from '../../utils/quizMode.js';
import { bankPct, clampPct } from '../../utils/bankProgress.js';
import { useCopy, useLang, formatNumber } from '../../i18n';
import quizCopy from '../../i18n/copy/quiz.js';
import studyCopy from '../study/studyCopy.js';
import './QuizsHub.css';

// Single unified bank, see QuizLauncher.jsx.
export const SOURCE = 'MidgardGameBoy';

/** Ten questions at once: from a specialty, from a collection, or mixed. */
export function useStartQuiz() {
    const { user } = useContext(UserContext);
    const navigate = useNavigate();
    return ({ types = 'mix', source = SOURCE, from = 'hub' }) => {
        try { track('hub_start_quiz', { types, source, from }); } catch { /* analytics is best-effort */ }
        navigate('/quiz/10', { state: { id: user?.id, types, source, timer: null, mode: readQuizMode() } });
    };
}

export default function BankBox({ content, wrongCount, compact }) {
    const { user } = useContext(UserContext);
    const navigate = useNavigate();
    const start = useStartQuiz();
    const t = useCopy(quizCopy).hub;
    const ts = useCopy(studyCopy);
    const { lang, dir } = useLang();
    const fmt = (n) => formatNumber(n, lang);
    const arrow = dir === 'rtl' ? 'chevron-left' : 'chevron-right';
    const myTrack = userTrack(user);
    const from = compact ? 'study' : 'hub';

    const bankEmpty = content ? !content.hasQuestions : false;
    // The collections this track can practise from, straight from the server.
    const sources = Array.isArray(content?.selectableSources) ? content.selectableSources : [];
    const featured = bankEmpty ? null : sources.find((x) => x.key === featuredSourceFor(myTrack)) || null;
    const others = bankEmpty || sources.length < 2 ? [] : sources.filter((x) => x !== featured);
    // "December 2026 Recalls (1–20 Dec)": the dates go on the second line.
    const [recallName, recallDates] = featured ? getSourceLabel(featured.key, lang).replace(/\)$/, '').split(' (') : [];
    // Percentages wait for the server's numbers rather than flashing 0%.
    const doneNote = (pct) => (content ? t.doneShort(fmt(pct)) : '\u00a0');

    const otherList = (
        <ul>
            {others.map((s) => (
                <li key={s.key}>
                    <button type="button" onClick={() => start({ source: s.key, from })}>
                        <bdi>{getSourceLabel(s.key, lang)}</bdi>
                        <b>{doneNote(clampPct(s.completedPct))}</b>
                        <span className="h-meter" aria-hidden="true"><i style={{ width: `${clampPct(s.completedPct)}%` }} /></span>
                    </button>
                </li>
            ))}
        </ul>
    );

    return (
        <section className={`h-bank${compact ? ' is-compact' : ''}${content ? '' : ' is-waiting'}`} aria-labelledby="h-bank-t">
            <div className="h-title">
                <h2 id="h-bank-t">{t.bankTitle}</h2>
                {content && !bankEmpty && <span>{t.bankDone(fmt(bankPct(content)))}</span>}
            </div>
            <div className={`h-starts${featured ? ' has-recall' : ''}`}>
                {/* The newest recalls: the exam's own words, so marker yellow. */}
                {featured && (
                    <button type="button" className="h-recall" onClick={() => start({ source: featured.key, from })}>
                        <span className="h-recall-text">
                            <strong><bdi>{recallName}</bdi></strong>
                            <span>
                                <b>{doneNote(clampPct(featured.completedPct))}</b>
                                {recallDates && <bdi>{recallDates}</bdi>}
                            </span>
                            <span className="h-meter" aria-hidden="true"><i style={{ width: `${clampPct(featured.completedPct)}%` }} /></span>
                        </span>
                        <span className="h-recall-go">{t.recallStart}<Icon name={arrow} size={18} aria-hidden="true" /></span>
                    </button>
                )}
                <button type="button" className="h-quick" onClick={() => start({ from })} disabled={bankEmpty}>
                    <Icon name="zap" size={26} aria-hidden="true" />
                    <span><strong>{t.quickShort}</strong><small>{bankEmpty ? t.unavailable : t.quickStartHint}</small></span>
                    <Icon name={arrow} size={20} aria-hidden="true" />
                </button>
                <button type="button" className="h-custom" onClick={() => navigate({ pathname: '/quizs', search: '?view=custom' })} disabled={bankEmpty}>
                    <Icon name="settings" size={22} aria-hidden="true" />
                    <span><strong>{t.customShort}</strong><small>{t.customHint}</small></span>
                </button>
                <button type="button" className="h-wrong" onClick={() => navigate('/wrong-questions')}>
                    <Icon name="x-circle" size={22} aria-hidden="true" />
                    <span><strong>{t.wrongShort}</strong><small>{wrongCount == null ? '\u00a0' : wrongCount > 0 ? t.wrongWaiting(fmt(wrongCount)) : t.wrongNone}</small></span>
                </button>
            </div>

            {/* Every other collection, with how much of it is finished. One tap
                starts ten questions from it, like the big one above. */}
            {others.length > 0 && (compact ? (
                <details className="h-sources">
                    <summary>{ts.more} ({fmt(others.length)})<Icon name="chevron-down" size={18} aria-hidden="true" /></summary>
                    {otherList}
                </details>
            ) : (
                <div className="h-sources"><h3>{t.otherCollections}</h3>{otherList}</div>
            ))}

            {trackExamName(myTrack) && (
                <a className="h-tg" href={telegramUrl(myTrack)} target="_blank" rel="noopener noreferrer" onClick={() => trackTelegramClick(myTrack, compact ? 'study_page' : 'study_home')}>
                    <Icon name="telegram" size={22} aria-hidden="true" />
                    <span><strong>{ts.telegram} <bdi>({trackExamName(myTrack)})</bdi></strong><small>{ts.telegramSub}</small></span>
                    <Icon name={arrow} size={18} aria-hidden="true" />
                </a>
            )}
        </section>
    );
}
