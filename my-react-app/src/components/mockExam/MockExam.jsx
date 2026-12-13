import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LocaleLink as Link, useCopy, useLang } from '../../i18n';
import mockExamCopy from '../../i18n/copy/mockExam.js';
import SEO from '../common/SEO.jsx';
import Spinner from '../common/Spinner.jsx';
import NotFound from '../common/NotFound.jsx';
import ExplanationText from '../common/ExplanationText.jsx';
import TrackTelegramLink from '../common/TrackTelegramLink.jsx';
import { UserContext } from '../../UserContext';
import usePublicQuestions from '../questions/usePublicQuestions.js';
import { trackFunnel } from '../../utils/analytics.js';
import { rememberMockSignup } from '../../utils/mockTag.js';
import { safeGetSessionItem, safeSetSessionItem, safeRemoveSessionItem } from '../../utils/safeStorage.js';
import { MOCKS, drawMock, formatClock, mockSize, scoreMock } from '../../utils/mockExam.js';
import { mockExamSeo, mockSections, priceLines } from '../../seo/mockExam.js';
import './MockExam.css';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

// An attempt survives a reload, and "back" from the sign-up page.
const storageKey = (key) => `sqb_mock_${key}`;

function loadAttempt(key) {
    try {
        const stored = JSON.parse(safeGetSessionItem(storageKey(key)) || 'null');
        return stored && Array.isArray(stored.ids) ? stored : null;
    } catch (_) {
        return null;
    }
}

const PriceBlock = ({ t }) => {
    const { lang } = useLang();
    const { lines, note } = priceLines(lang);
    return (
        <section className="mock-card mock-price">
            <h2>{t.priceTitle}</h2>
            <ul>
                {lines.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <p className="mock-muted">{note}</p>
        </section>
    );
};

const SignupBox = ({ t, mockKey, placement }) => {
    const { user, sessionToken } = useContext(UserContext);
    const { exam, track } = MOCKS[mockKey];
    const signedIn = Boolean(user && sessionToken);

    const onSignup = () => {
        rememberMockSignup(track);
        trackFunnel('mock_exam_signup_click', { track, placement });
    };

    return (
        <section className="mock-card mock-cta">
            <h2>{signedIn ? t.ctaSignedInTitle : t.ctaTitle}</h2>
            {signedIn ? (
                <Link className="mock-btn mock-btn-primary" to="/quizs">{t.ctaSignedInButton}</Link>
            ) : (
                <>
                    <p>{t.ctaBody(exam)}</p>
                    <Link className="mock-btn mock-btn-primary" to={`/signup?track=${track}&from=mock`} onClick={onSignup}>
                        {t.ctaButton}
                    </Link>
                </>
            )}
        </section>
    );
};

const Options = ({ question, picked, onPick, review, t }) => (
    <ol className="mock-options">
        {question.options.map((option, i) => {
            const isPicked = picked === i;
            const isCorrect = review && i === question.correctIndex;
            const isWrong = review && isPicked && !isCorrect;
            const className = [
                'mock-option',
                !review && isPicked ? 'is-picked' : '',
                isCorrect ? 'is-correct' : '',
                isWrong ? 'is-wrong' : '',
            ].filter(Boolean).join(' ');
            const body = (
                <>
                    <span className="mock-letter">{LETTERS[i]}</span>
                    <span className="mock-option-text">{option}</span>
                    {isCorrect && <span className="mock-tag">{t.correctTag}</span>}
                    {review && isPicked && <span className="mock-tag">{t.yourTag}</span>}
                </>
            );
            return (
                <li key={i}>
                    {review
                        ? <div className={className}>{body}</div>
                        : (
                            <button type="button" className={className} aria-pressed={isPicked} onClick={() => onPick(i)}>
                                {body}
                            </button>
                        )}
                </li>
            );
        })}
    </ol>
);

const MockRunner = ({ mockKey }) => {
    const t = useCopy(mockExamCopy);
    const { lang, dir } = useLang();
    const { index, loading, error, payload } = usePublicQuestions();
    const mock = MOCKS[mockKey];
    const [attempt, setAttempt] = useState(() => loadAttempt(mockKey));
    const [now, setNow] = useState(() => Date.now());
    const [confirming, setConfirming] = useState(false);
    const topRef = useRef(null);

    const items = useMemo(() => {
        if (!attempt || !payload) return null;
        const byId = new Map(payload.questions.map((q) => [q.id, q]));
        const list = attempt.ids.map((id) => byId.get(id));
        // A refreshed sample may no longer hold a stored attempt: start over.
        return list.length && list.every(Boolean) ? list : null;
    }, [attempt, payload]);

    const status = items ? attempt.status : 'intro';
    const secondsLeft = status === 'running' ? (attempt.deadline - now) / 1000 : 0;

    useEffect(() => {
        if (attempt) safeSetSessionItem(storageKey(mockKey), JSON.stringify(attempt));
    }, [attempt, mockKey]);

    useEffect(() => {
        if (status !== 'running') return undefined;
        setNow(Date.now());
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, [status]);

    const toTop = () => topRef.current?.scrollIntoView({ block: 'start' });

    const finish = (timedOut) => {
        const result = scoreMock(items, attempt.answers, mockKey);
        trackFunnel('mock_exam_finish', {
            track: mock.track,
            score: result.correct,
            answered: result.answered,
            total: result.total,
            timedOut,
        });
        setAttempt({ ...attempt, status: 'done', timedOut });
        setConfirming(false);
        toTop();
    };

    useEffect(() => {
        if (status === 'running' && secondsLeft <= 0) finish(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status, secondsLeft <= 0]);

    const start = () => {
        const drawn = drawMock(payload.questions, mockKey);
        const startedAt = Date.now();
        trackFunnel('mock_exam_start', { track: mock.track, total: drawn.length });
        setNow(startedAt);
        setAttempt({
            ids: drawn.map((q) => q.id),
            answers: {},
            current: 0,
            deadline: startedAt + mock.minutes * 60 * 1000,
            status: 'running',
        });
        toTop();
    };

    const restart = () => {
        safeRemoveSessionItem(storageKey(mockKey));
        setAttempt(null);
        toTop();
    };

    let body;

    if (status === 'running') {
        const current = Math.min(attempt.current, items.length - 1);
        const question = items[current];
        const unanswered = items.filter((q) => attempt.answers[q.id] === undefined).length;
        const go = (i) => { setAttempt({ ...attempt, current: i }); setConfirming(false); toTop(); };
        const askFinish = () => (unanswered ? setConfirming(true) : finish(false));
        const isLast = current === items.length - 1;

        body = (
            <>
                <div className="mock-bar">
                    <span>{t.progress(current + 1, items.length)}</span>
                    <span className={secondsLeft <= 60 ? 'mock-clock is-low' : 'mock-clock'} role="timer" aria-label={t.timeLeft}>
                        <bdi dir="ltr">{formatClock(secondsLeft)}</bdi>
                    </span>
                </div>
                <progress className="mock-progress" max={items.length} value={items.length - unanswered} />

                <article className="mock-card" lang="en" dir="ltr">
                    <p className="mock-stem">{question.stem}</p>
                    <Options
                        question={question}
                        picked={attempt.answers[question.id]}
                        onPick={(i) => setAttempt({ ...attempt, answers: { ...attempt.answers, [question.id]: i } })}
                        t={t}
                    />
                </article>

                <div className="mock-actions">
                    <button type="button" className="mock-btn" disabled={current === 0} onClick={() => go(current - 1)}>
                        {t.previous}
                    </button>
                    {!isLast && (
                        <button type="button" className="mock-btn mock-btn-primary" onClick={() => go(current + 1)}>
                            {t.next}
                        </button>
                    )}
                    <button type="button" className={isLast ? 'mock-btn mock-btn-primary' : 'mock-btn mock-btn-quiet'} onClick={askFinish}>
                        {t.finish}
                    </button>
                </div>

                {confirming && (
                    <div className="mock-card" role="alert">
                        <p>{t.confirmUnanswered(unanswered)}</p>
                        <div className="mock-actions">
                            <button type="button" className="mock-btn mock-btn-primary" onClick={() => finish(false)}>{t.confirmYes}</button>
                            <button type="button" className="mock-btn" onClick={() => setConfirming(false)}>{t.confirmNo}</button>
                        </div>
                    </div>
                )}
            </>
        );
    } else if (status === 'done') {
        const result = scoreMock(items, attempt.answers, mockKey);
        const labels = new Map(mockSections(mockKey, lang).map((s) => [s.section, s.label]));

        body = (
            <>
                <header className="mock-card mock-score">
                    <h1>{t.resultTitle}</h1>
                    {attempt.timedOut && <p>{t.timeUp}</p>}
                    <p className="mock-score-big"><bdi dir="ltr">{result.percent}%</bdi></p>
                    <p>{t.score(result.correct, result.total)}</p>
                </header>

                <section className="mock-card">
                    <h2>{t.bySection}</h2>
                    <ul className="mock-sections">
                        {result.sections.map((row) => (
                            <li key={row.section}>
                                <span>{labels.get(row.section)}</span>
                                <span>{t.score(row.correct, row.total)}</span>
                                <progress max={row.total} value={row.correct} />
                            </li>
                        ))}
                    </ul>
                </section>

                <SignupBox t={t} mockKey={mockKey} placement="score" />
                <PriceBlock t={t} />
                <TrackTelegramLink track={mock.track} placement="mock_result" />

                <section className="mock-review">
                    <h2>{t.reviewTitle}</h2>
                    {items.map((question, n) => {
                        const picked = attempt.answers[question.id];
                        let verdict = t.skipped;
                        if (picked !== undefined) verdict = picked === question.correctIndex ? t.right : t.wrong;
                        return (
                            <details key={question.id} className="mock-card">
                                <summary>
                                    <span className="mock-verdict">{n + 1}. {verdict}</span>
                                    <span className="mock-headline" lang="en" dir="ltr">{question.headline}</span>
                                </summary>
                                <div lang="en" dir="ltr">
                                    <p className="mock-stem">{question.stem}</p>
                                    <Options question={question} picked={picked} review t={t} />
                                    <h3>{t.explanation}</h3>
                                    <ExplanationText text={question.explanation} className="mock-explanation" />
                                </div>
                            </details>
                        );
                    })}
                </section>

                <SignupBox t={t} mockKey={mockKey} placement="review_end" />
                <div className="mock-actions">
                    <button type="button" className="mock-btn" onClick={restart}>{t.again}</button>
                </div>
            </>
        );
    } else {
        body = (
            <>
                <nav className="mock-links-row" aria-label={t.linksTitle}>
                    <Link to="/">{t.home}</Link>
                </nav>
                <header className="mock-hero">
                    <p className="mock-kicker">{t.kicker}</p>
                    <h1>{t.title(mock.exam)}</h1>
                    <p>{t.intro(mock.exam, mockSize(mockKey), mock.minutes)}</p>
                    <p className="mock-muted">{t.shortNote}</p>
                </header>

                {error || (!loading && !index) ? (
                    <p role="alert">{t.loadError}</p>
                ) : (
                    <div className="mock-actions">
                        {loading
                            ? <Spinner label={t.loading} />
                            : <button type="button" className="mock-btn mock-btn-primary mock-start" onClick={start}>{t.start}</button>}
                    </div>
                )}

                <section className="mock-card">
                    <h2>{t.sectionsTitle}</h2>
                    <ul className="mock-section-list">
                        {mockSections(mockKey, lang).map((s) => (
                            <li key={s.section}><span>{s.label}</span><span>{t.sectionCount(s.count)}</span></li>
                        ))}
                    </ul>
                </section>

                <PriceBlock t={t} />

                <nav className="mock-links-row" aria-label={t.linksTitle}>
                    <Link to={`/exams/${mockKey}`}>{t.examLink(mock.exam)}</Link>
                    <Link to="/past-papers">{t.papersLink}</Link>
                    <Link to="/questions">{t.questionsLink}</Link>
                </nav>
            </>
        );
    }

    return (
        <main className="mock-page" dir={dir} ref={topRef}>
            <SEO {...mockExamSeo(mockKey, lang)} />
            {body}
        </main>
    );
};

/** /mock-exam/:exam. Keyed so switching exam starts from that exam's own state. */
const MockExam = () => {
    const { exam } = useParams();
    if (!Object.hasOwn(MOCKS, exam)) return <NotFound />;
    return <MockRunner key={exam} mockKey={exam} />;
};

export default MockExam;
