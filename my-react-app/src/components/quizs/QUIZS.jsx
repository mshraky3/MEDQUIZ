import React, { useEffect, useState, useContext } from 'react';
import apiClient from '../../utils/apiClient.js';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { track } from '@vercel/analytics';
import './QUIZS.css';
import './QuizsHub.css';

import Icon from '../common/Icon.jsx';
import QuizLauncher from './QuizLauncher.jsx';
import ResumeCard from './ResumeCard.jsx';
import AndroidTestersHubCard from '../landing/AndroidTestersHubCard.jsx';
import { UserContext } from '../../UserContext';
import { getTypeLabel } from '../../utils/typeLabels';
import { getSourceLabel } from '../../utils/sourceLabels';
import { telegramUrl, trackExamName } from '../../utils/telegramChannels.js';
import { trackTelegramClick } from '../../utils/telegramClick.js';
import { featuredSourceFor, specialtiesOf, userTrack, examLabel, trackLabel, normalizeTrack } from '../../utils/tracks.js';
import { readQuizMode } from '../../utils/quizMode.js';
import { bankPct, clampPct } from '../../utils/bankProgress.js';
import { useCopy, useLang, formatNumber } from '../../i18n';
import quizCopy from '../../i18n/copy/quiz.js';
import SpecialtyTabs from '../videos/SpecialtyTabs.jsx';
import VideoStage from '../videos/VideoStage.jsx';
import videoCopy from '../videos/videoCopy.js';
import { VIDEO_SECTION, isDone, nextUp, typeOfSection, useProgress, useVideoLibrary } from '../videos/videoData.js';

// Single unified bank — see QuizLauncher.jsx.
const SOURCE = 'MidgardGameBoy';

// Below this many answered questions, an accuracy figure is noise: 100% off
// eight questions is not a strength and 0% off two is not a weakness. Under
// the threshold the number is still shown (it is their real score) but stays
// grey rather than being coloured as good or bad, and it cannot nominate a
// specialty as the weakest one.
const MIN_ACCURACY_SAMPLE = 10;

/**
 * The post-login home. The question bank first (recalls, quick quiz, custom,
 * wrong questions), then study by specialty: its questions beside its next
 * video. The other places to go come last.
 *
 * All three requests run through Promise.allSettled: a stats failure must never
 * stop someone starting a quiz, so the header actions render regardless.
 */
const QUIZS = () => {
    const { user, setUser, sessionToken } = useContext(UserContext);
    const navigate = useNavigate();
    const location = useLocation();
    const t = useCopy(quizCopy).hub;
    const { lang, dir } = useLang();
    // Resolve id from context first so a hard refresh (no router state) still works.
    const id = user?.id || location.state?.id || location.state?.user?.id;

    // The custom-quiz launcher is a URL state (?view=custom), not local
    // component state — both screens live at /quizs, so a Navbar "back" click
    // (which navigates to /quizs) only actually changes anything, and can
    // hand control back to the hub, if the launcher's URL differs from it.
    const view = new URLSearchParams(location.search).get('view') === 'custom' ? 'launcher' : 'hub';
    const openLauncher = () => navigate({ pathname: '/quizs', search: '?view=custom' });
    const [stats, setStats] = useState(null);
    const [topics, setTopics] = useState([]);
    // How many questions this student has got wrong. The review list used to
    // be a navbar link with no context; here it can say how much is waiting,
    // which is the difference between a menu item and a reason to click.
    const [wrongCount, setWrongCount] = useState(null);
    const [state, setState] = useState('loading'); // loading | ready | error
    // The specialty tab the student opened; until then the page picks one.
    const [picked, setPicked] = useState(null);
    // Null until the content check lands. Drives the empty state shown while a
    // track's bank is still being loaded — the nursing bank starts out empty,
    // and a hub full of live-looking buttons that all lead to "0 questions"
    // would be worse than saying so plainly.
    const [content, setContent] = useState(null);

    // Display order of the mastery rows: this student's own specialties.
    const myTrack = userTrack(user);
    const SPECIALTIES = React.useMemo(() => specialtiesOf(myTrack), [myTrack]);
    const library = useVideoLibrary(myTrack);
    const { progress } = useProgress(user?.id);
    const vt = useCopy(videoCopy);
    const hasVideos = library.status === 'ready';

    const protectedGet = async (url) => {
        if (!user || !sessionToken) throw new Error('Not authenticated');
        return apiClient.get(url);
    };

    // Tracks whether this instance is still mounted, so a slow response that
    // lands after navigating away cannot setState on an unmounted component.
    // MUST be set back to true on mount: React StrictMode runs effects
    // mount → cleanup → mount on the same instance, so without this the flag
    // stays false after the double-invoke and every load() bails out early,
    // leaving the page stuck on its loading skeletons forever.
    const aliveRef = React.useRef(true);
    useEffect(() => {
        aliveRef.current = true;
        return () => { aliveRef.current = false; };
    }, []);

    // Read via a ref inside load(), not the `user` closure variable directly —
    // load() itself calls setUser() below when the server's track disagrees
    // with the stored one. With `user` in load's own dependency array, that
    // setUser call produced a new `user` reference, which gave load() a new
    // identity, which re-ran the effect below, which called load() again. It
    // happened to stop after one extra pass because normalizeTrack(t) === t
    // for every value the server actually sends today, but that's incidental —
    // a track value where that's not true would loop forever. Reading through
    // a ref means updating `user` never changes load()'s own identity.
    const userRef = React.useRef(user);
    useEffect(() => { userRef.current = user; }, [user]);

    const load = React.useCallback(async () => {
        const currentUser = userRef.current;
        if (!id || !currentUser || !sessionToken) { setState('error'); return; }
        setState('loading');
        const [analysisRes, topicRes, contentRes, wrongRes] = await Promise.allSettled([
            protectedGet(`/user-analysis/${id}`),
            protectedGet(`/topic-analysis/user/${id}`),
            protectedGet('/api/track-content-status'),
            // limit=1 — this only wants the total the endpoint reports.
            protectedGet(`/wrong-questions/user/${id}?limit=1`)
        ]);
        if (!aliveRef.current) return;
        if (contentRes.status === 'fulfilled') {
            setContent(contentRes.value.data);
            // The server is the authority on which track this account is on.
            // An admin can move an account at any time, and the stored session
            // object would otherwise keep labelling the UI with the old track
            // while the server serves content from the new one. Reconcile here,
            // on the first authenticated request of the session.
            const serverTrack = contentRes.value.data.track;
            const latestUser = userRef.current;
            if (serverTrack && latestUser && normalizeTrack(latestUser.track) !== serverTrack) {
                setUser({ ...latestUser, track: serverTrack }, sessionToken);
            }
        }
        if (analysisRes.status === 'fulfilled') {
            const d = analysisRes.value.data;
            setStats({
                total_quizzes: d.total_quizzes || 0,
                total_questions_answered: d.total_questions_answered || 0,
                avg_accuracy: d.avg_accuracy || 0
            });
        }
        if (topicRes.status === 'fulfilled' && Array.isArray(topicRes.value.data)) setTopics(topicRes.value.data);
        if (wrongRes.status === 'fulfilled') setWrongCount(wrongRes.value.data?.total ?? null);
        setState(analysisRes.status === 'fulfilled' ? 'ready' : 'error');
    }, [id, sessionToken, setUser]);

    useEffect(() => { load(); }, [load]);

    const startQuiz = (types) => {
        try { track('hub_start_quiz', { types, source: SOURCE }); } catch (e) { /* analytics is best-effort */ }
        // The hub's quick start skips the launcher, so it reads the saved
        // study/exam preference directly — without this it would silently
        // start every quick quiz in exam mode.
        navigate('/quiz/10', { state: { id, types, source: SOURCE, timer: null, mode: readQuizMode() } });
    };

    // One tap from a collection tile to a 10-question quiz drawn from just that
    // collection (same defaults as the quick start, different source).
    const startQuizFrom = (source) => {
        try { track('hub_start_source', { source }); } catch (e) { /* analytics is best-effort */ }
        navigate('/quiz/10', { state: { id, types: 'mix', source, timer: null, mode: readQuizMode() } });
    };

    // Deliberately NOT wrapped in .quiz-selection. That class restyles bare
    // h1/p (18px body, 2.5rem bottom margins, a centred entrance animation)
    // for the hub's benefit, and those element selectors outrank the
    // launcher's own class-based rules — which is why its hint text rendered
    // half again too large under 40px of dead space. The launcher owns its
    // page now; see .ql-page in QuizLauncher.css.
    if (view === 'launcher') {
        return <QuizLauncher id={id} contentStatus={content} />;
    }

    // Usernames are often full email addresses. Take the local part first,
    // otherwise the greeting reads "أهلاً alshraky3@gmail" and swamps the header.
    const firstName = user?.username
        ? String(user.username).split('@')[0].split(/[ _.]/).filter(Boolean)[0] || ''
        : '';
    const hasHistory = !!stats && stats.total_quizzes > 0;
    const loading = state === 'loading';

    // Every specialty in the track has a row, so the section never looks
    // half-built. `available` marks the ones that actually have questions
    // loaded — a specialty with none is shown, but not offered.
    const rows = SPECIALTIES.map(({ key, icon }) => {
        const hit = topics.find((t) => t.question_type === key);
        const answered = hit ? parseInt(hit.total_answered, 10) || 0 : 0;
        const accuracy = hit ? Math.round(parseFloat(hit.accuracy) || 0) : 0;
        const total = content?.questionsByType?.[key] || 0;
        const available = !content || total > 0;
        return {
            key, icon, label: getTypeLabel(key, lang),
            answered, accuracy, available, total,
            // How much of the specialty is finished: distinct questions, counted
            // by the server. Never the accuracy, which reads as "topic finished".
            done: clampPct(content?.progressByType?.[key]),
            solidSample: answered >= MIN_ACCURACY_SAMPLE,
        };
    });
    // Content checks are advisory: until the request lands (or if it fails) we
    // assume content exists rather than flashing an empty state at everyone.
    const bankEmpty = content ? !content.hasQuestions : false;
    const summariesEmpty = content ? !content.hasSummaries : false;

    // Where to send them next. Accuracy only gets to nominate a weakest
    // specialty once at least two of them carry a real sample — otherwise the
    // "weakest" is whichever one they happened to get wrong twice. With no
    // qualifying sample the least-covered specialty is suggested instead,
    // which is always true and always actionable.
    const rated = rows.filter((r) => r.solidSample);
    const weakestKey = rated.length >= 2
        ? rated.reduce((a, b) => (a.accuracy <= b.accuracy ? a : b)).key
        : null;
    const startable = rows.filter((r) => r.available && r.total > 0);
    const leastCoveredKey = !weakestKey && startable.length > 0
        ? startable.reduce((a, b) => (a.done <= b.done ? a : b)).key
        : null;
    const suggestKey = weakestKey || leastCoveredKey;

    const fmt = (n) => formatNumber(n, lang);
    // Forward is leftwards in Arabic.
    const arrow = dir === 'rtl' ? 'chevron-left' : 'chevron-right';

    // The collections this track can practise from, straight from the server.
    const sources = Array.isArray(content?.selectableSources) ? content.selectableSources : [];
    const featuredSource = sources.find((x) => x.key === featuredSourceFor(myTrack)) || null;
    const otherSources = sources.filter((x) => x !== featuredSource);
    // "December 2026 Recalls (1–20 Dec)": the dates go on the second line.
    const [recallName, recallDates] = featuredSource
        ? getSourceLabel(featuredSource.key, lang).replace(/\)$/, '').split(' (')
        : [];

    // The folder opens where they left off: the specialty of the video to
    // continue, or, on a track without videos yet, the one that needs work.
    const isSubscriber = user?.accessAllowed !== false;
    const upNext = hasVideos ? nextUp(library.sections, progress, isSubscriber) : null;
    const withVideos = upNext?.section || library.sections.find((x) => x.videos.some((v) => v.ready));
    const openKey = picked || (withVideos && typeOfSection(withVideos.id)) || suggestKey || rows[0]?.key;
    const open = rows.find((r) => r.key === openKey) || rows[0];
    const films = open && library.sections.find((s) => s.id === VIDEO_SECTION[open.key]);
    const anyReady = films ? films.videos.some((v) => v.ready) : false;
    const watched = films ? films.videos.filter((v) => isDone(progress, v)).length : 0;

    // Percentages wait for the server's numbers rather than flashing 0%.
    const doneNote = (pct) => (content ? t.doneShort(fmt(pct)) : '\u00a0');

    return (
        <div className="quiz-selection hubx sx" dir={dir}>
            <header className="h-hello">
                <div>
                    <h1>{firstName
                        ? <>{t.greetingNamePrefix}<bdi>{firstName}</bdi>{t.greetingNameSuffix}</>
                        : t.greeting}</h1>
                    {hasHistory && <p>{t.homeStat(fmt(stats.total_questions_answered), fmt(Math.round(stats.avg_accuracy)))}</p>}
                </div>
                <button type="button" className="h-analytics" onClick={() => navigate('/analysis', { state: { id } })}>
                    <Icon name="bar-chart" size={19} aria-hidden="true" />
                    {t.analyticsShort}
                </button>
            </header>

            {/* A quiz left half-way comes before anything new. */}
            <ResumeCard key={`resume-${user?.id}`} accountId={user?.id} />

            {/* A track whose bank hasn't been loaded yet says so, once, at the
                top — rather than letting the student discover it by starting a
                quiz that returns nothing. */}
            {(bankEmpty || summariesEmpty) && (
                <section className="hubx-notice" role="status">
                    <span className="hubx-notice-icon" aria-hidden="true"><Icon name="hourglass" size={20} /></span>
                    <div className="hubx-notice-body">
                        <strong>
                            {bankEmpty && summariesEmpty
                                ? t.noticeBoth(trackLabel(myTrack, lang))
                                : bankEmpty
                                    ? t.noticeBank(trackLabel(myTrack, lang))
                                    : t.noticeSummaries(trackLabel(myTrack, lang))}
                        </strong>
                        <span>
                            {t.noticeBody(examLabel(myTrack, lang))}
                            {!bankEmpty && t.noticeQuestionsReady}
                            {!summariesEmpty && t.noticeSummariesReady}
                            {bankEmpty && summariesEmpty && t.noticeWillEmail}
                        </span>
                    </div>
                </section>
            )}

            {state === 'error' && (
                <div className="hubx-inline-error">
                    <p>{t.loadError}</p>
                    <button type="button" className="hubx-retry" onClick={load}>
                        <Icon name="refresh" size={15} /> {t.retry}
                    </button>
                </div>
            )}

            {/* Everything that starts questions lives in this one box. */}
            <section className="h-bank" aria-labelledby="h-bank-t">
                <div className="h-title">
                    <h2 id="h-bank-t">{t.bankTitle}</h2>
                    {content && !bankEmpty && <span>{t.bankDone(fmt(bankPct(content)))}</span>}
                </div>
                <div className={`h-starts${featuredSource && !bankEmpty ? ' has-recall' : ''}`}>
                    {/* The newest recalls: the exam's own words, so marker yellow. */}
                    {featuredSource && !bankEmpty && (
                        <button type="button" className="h-recall" onClick={() => startQuizFrom(featuredSource.key)}>
                            <span className="h-recall-text">
                                <strong><bdi>{recallName}</bdi></strong>
                                <span>
                                    <b>{doneNote(clampPct(featuredSource.completedPct))}</b>
                                    {recallDates && <bdi>{recallDates}</bdi>}
                                </span>
                                <span className="h-meter" aria-hidden="true"><i style={{ width: `${clampPct(featuredSource.completedPct)}%` }} /></span>
                            </span>
                            <span className="h-recall-go">{t.recallStart}<Icon name={arrow} size={18} aria-hidden="true" /></span>
                        </button>
                    )}
                    <button type="button" className="h-quick" onClick={() => startQuiz('mix')} disabled={bankEmpty}>
                        <Icon name="zap" size={26} aria-hidden="true" />
                        <span><strong>{t.quickShort}</strong><small>{bankEmpty ? t.unavailable : t.quickStartHint}</small></span>
                        <Icon name={arrow} size={20} aria-hidden="true" />
                    </button>
                    <button type="button" className="h-custom" onClick={openLauncher} disabled={bankEmpty}>
                        <Icon name="settings" size={22} aria-hidden="true" />
                        <span><strong>{t.customShort}</strong><small>{t.customHint}</small></span>
                    </button>
                    <button type="button" className="h-wrong" onClick={() => navigate('/wrong-questions')}>
                        <Icon name="x-circle" size={22} aria-hidden="true" />
                        <span><strong>{t.wrongShort}</strong><small>{wrongCount === null ? '\u00a0' : wrongCount > 0 ? t.wrongWaiting(fmt(wrongCount)) : t.wrongNone}</small></span>
                    </button>
                </div>

                {/* Every other collection, with how much of it is finished. One
                    tap starts ten questions from it, like the big one above. */}
                {!bankEmpty && sources.length > 1 && otherSources.length > 0 && (
                    <div className="h-sources">
                        <h3>{t.otherCollections}</h3>
                        <ul>
                            {otherSources.map((s) => (
                                <li key={s.key}>
                                    <button type="button" onClick={() => startQuizFrom(s.key)}>
                                        <bdi>{getSourceLabel(s.key, lang)}</bdi>
                                        <b>{doneNote(clampPct(s.completedPct))}</b>
                                        <span className="h-meter" aria-hidden="true"><i style={{ width: `${clampPct(s.completedPct)}%` }} /></span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>

            <section className="h-study folder" aria-labelledby="h-study-t">
                <h2 id="h-study-t">{t.specialtyTitle}</h2>
                {library.status === 'soon' ? (
                /* No videos on this track yet, and up to 13 specialties: a plain list, one tap to start. */
                <div className="h-specs">
                    {[...rows].sort((a, b) => (b.key === suggestKey) - (a.key === suggestKey)).map((r) => (
                        <button type="button" key={r.key} className={r.key === suggestKey ? 'is-next' : undefined} onClick={() => startQuiz(r.key)} disabled={!r.available || bankEmpty}>
                            <Icon name={r.icon} size={22} aria-hidden="true" />
                            <span>
                                <strong>{r.key === suggestKey ? t.practiseName(r.label) : r.label}</strong>
                                <small>{!r.available ? t.unavailable : <>{doneNote(r.done)}{r.answered > 0 && <> · {t.rightShort(fmt(r.accuracy))}</>}</>}</small>
                                {!loading && r.key === suggestKey && <small>{r.key === weakestKey ? t.weakestNote : t.leastNote}</small>}
                            </span>
                            <Icon name={arrow} size={18} aria-hidden="true" />
                        </button>
                    ))}
                    <p className="h-soon"><Icon name="hourglass" size={17} aria-hidden="true" /><span><b>{vt.comingTitle}.</b> {vt.comingBody}</span></p>
                </div>
                ) : (
                <>
                    <SpecialtyTabs
                        label={t.specialtyTitle}
                        value={open?.key}
                        onChange={setPicked}
                        items={rows.map((r) => ({
                            id: r.key,
                            icon: r.icon,
                            label: (hasVideos && vt.shortNames[VIDEO_SECTION[r.key]]) || r.label,
                            title: r.label,
                            note: content ? doneNote(r.done) : '',
                        }))}
                    />

                    {open && (
                        <div className={`h-desk${hasVideos ? ' has-stage' : ''}`} role="tabpanel" aria-label={open.label}>
                            <div className="h-qs">
                                <h3>{t.specialtyQuestions(open.label)}</h3>
                                <p>
                                    {!open.available ? t.unavailable : (
                                        <><b className="h-done">{doneNote(open.done)}</b>{open.answered > 0 && <span>{t.rightShort(fmt(open.accuracy))}</span>}</>
                                    )}
                                </p>
                                <span className="h-bar" aria-hidden="true"><i style={{ width: `${open.done}%` }} /></span>
                                {!loading && open.key === suggestKey && (
                                    <p className="h-note">{open.key === weakestKey ? t.weakestNote : t.leastNote}</p>
                                )}
                                <button type="button" className="h-practise" onClick={() => startQuiz(open.key)} disabled={!open.available || bankEmpty}>
                                    <span>{t.startTen}</span>
                                    <Icon name={arrow} size={20} aria-hidden="true" />
                                </button>
                            </div>
                            {hasVideos && (
                                <div className="h-vids">
                                    <VideoStage
                                        key={open.key}
                                        section={films}
                                        label={open.label}
                                        progress={progress}
                                        isSubscriber={isSubscriber}
                                        t={vt}
                                    />
                                    {films && (
                                        <Link className="h-all" to={`/videos?s=${films.id}`}>
                                            <span>{anyReady ? vt.allOf(fmt(films.videos.length), vt.shortNames[films.id]) : vt.seeComing}</span>
                                            {anyReady && <small>{vt.seenShort(fmt(watched))}</small>}
                                            <Icon name={arrow} size={18} aria-hidden="true" />
                                        </Link>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </>
                )}
            </section>

            <nav className="h-more">
                <button type="button" onClick={() => navigate('/summaries')}>
                    <Icon name="book-open" size={21} aria-hidden="true" />
                    <span>{t.stepSummariesTitle}</span>
                    <Icon name={arrow} size={18} aria-hidden="true" />
                </button>
                {trackExamName(myTrack) && (
                    <a
                        href={telegramUrl(myTrack)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackTelegramClick(myTrack, 'study_home')}
                    >
                        <Icon name="telegram" size={21} aria-hidden="true" />
                        <span>{t.telegramCtaTitle}</span>
                        <Icon name={arrow} size={18} aria-hidden="true" />
                    </a>
                )}
            </nav>

            {/* Android testers offer: one line, after everything to study. */}
            <AndroidTestersHubCard key={id} accountId={id} />
        </div>
    );
};

export default QUIZS;
