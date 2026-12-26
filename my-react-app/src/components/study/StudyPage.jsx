// The study page: every topic of the track with its video, its summary and its
// questions side by side, and every way to start questions from the bank. It is
// /summaries, /summaries/:slug (opens that lesson) and /videos.
import React, { Suspense, lazy, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { UserContext } from '../../UserContext';
import { useCopy, useLang, formatNumber } from '../../i18n';
import summariesCopy from '../../i18n/copy/summaries.js';
import apiClient from '../../utils/apiClient.js';
import { getTypeLabel } from '../../utils/typeLabels';
import { examLabel, specialtiesOf, trackLabel, userTrack } from '../../utils/tracks.js';
import Icon from '../common/Icon.jsx';
import Spinner from '../common/Spinner.jsx';
import BankBox, { useStartQuiz } from '../quizs/BankBox.jsx';
import { homeOf, isStepUnlocked, loadOutline } from '../summaries/outline/index.js';
import SpecialtyTabs from '../videos/SpecialtyTabs.jsx';
import videoCopy from '../videos/videoCopy.js';
import { VIDEO_SECTION, clock, isDone, typeOfSection, useProgress, useVideoLibrary } from '../videos/videoData.js';
import NextStep from './NextStep.jsx';
import TopicRow, { videoToOpen } from './TopicRow.jsx';
import { lessonState, shown, useStudy } from './useStudy.js';
import studyCopy from './studyCopy.js';
import './StudyPage.css';

const LessonPanel = lazy(() => import('./LessonPanel.jsx'));

/** What the bank box needs. It is an extra here: a failure leaves the box without numbers. */
function useBank(user, sessionToken) {
    const [bank, setBank] = useState({ content: null, wrongCount: null });
    const id = user?.id;
    useEffect(() => {
        if (!id || !sessionToken) return undefined;
        let alive = true;
        Promise.allSettled([apiClient.get('/api/track-content-status'), apiClient.get(`/wrong-questions/user/${id}?limit=1`)]).then(([c, w]) => {
            if (alive) setBank({ content: c.value?.data || null, wrongCount: w.value?.data?.total ?? null });
        });
        return () => { alive = false; };
    }, [id, sessionToken]);
    return bank;
}

const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);

export default function StudyPage() {
    const { slug } = useParams();
    const [params, setParams] = useSearchParams();
    const { user, sessionToken } = useContext(UserContext);
    const t = useCopy(studyCopy);
    const tv = useCopy(videoCopy);
    const ts = useCopy(summariesCopy);
    const { lang, dir } = useLang();
    const fmt = (n) => formatNumber(n, lang);
    const track = userTrack(user);
    const isSubscriber = user?.accessAllowed !== false;
    const start = useStartQuiz();

    const library = useVideoLibrary(track);
    const { progress } = useProgress(user?.id);
    const study = useStudy(user);
    const bank = useBank(user, sessionToken);
    const [outline, setOutline] = useState(null);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);
    const [query, setQuery] = useState('');
    const [groups, setGroups] = useState({}); // section id -> opened or closed by hand
    // What is open over the page: { id, tab } a lesson, { checkpoint } a section's
    // test, or { locked }. It lives in the browser's history, so the phone's Back
    // button closes it instead of leaving the page.
    const location = useLocation();
    const navigate = useNavigate();
    const panel = location.state?.panel || null;
    const place = useRef(null);
    place.current = location;
    const setPanel = useCallback((next, { replace = false } = {}) => {
        const { pathname, search, state } = place.current;
        if (!next && state?.pushed) { navigate(-1); return; }
        const pushed = next ? !replace && (!state?.panel || Boolean(state.pushed)) : false;
        navigate({ pathname, search }, { replace: replace || !next || Boolean(state?.panel), state: next ? { panel: next, pushed } : null, preventScrollReset: true });
    }, [navigate]);

    useEffect(() => {
        let alive = true;
        setFailed(false);
        loadOutline(track).then((o) => alive && setOutline(o)).catch(() => alive && setFailed(true));
        return () => { alive = false; };
    }, [track, attempt]);

    const lessonById = useMemo(() => new Map(library.sections.flatMap((s) => s.lessons.map((l) => [l.id, l]))), [library]);
    // The exam's specialties, each with its sections: Medicine also holds Cardiology, Nephrology...
    const tabs = useMemo(() => {
        if (!outline) return [];
        const order = Object.values(VIDEO_SECTION);
        const homes = [...new Set(outline.milestones.map((m) => homeOf(m.id)))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
        return homes.map((id) => {
            const sections = outline.milestones.filter((m) => homeOf(m.id) === id);
            return { id, sections, steps: sections.flatMap((m) => m.steps) };
        });
    }, [outline]);

    const { visit } = study;
    const open = useCallback((step, tab = 'summary', how) => {
        if (!isStepUnlocked(step, isSubscriber)) { setPanel({ locked: true }, how); return; }
        visit(step.id);
        setPanel({ id: step.id, tab }, how);
    }, [isSubscriber, visit, setPanel]);

    // A link to a lesson opens it; a link to a specialty shows it. A locked
    // lesson only shows its place, the same as pressing it.
    useEffect(() => {
        if (!slug || !outline) return;
        const step = outline.stepById[slug];
        if (step && isStepUnlocked(step, isSubscriber)) open(step, params.get('tab') === 'questions' ? 'questions' : 'summary', { replace: true });
        // Only for the address itself: closing the lesson must not open it again.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [slug, outline]);

    if (failed) {
        return (
            <div className="study sx" dir={dir}>
                <div className="study-state" role="alert">
                    <p>{t.loadError}</p>
                    <button type="button" className="study-btn" onClick={() => setAttempt((n) => n + 1)}>{t.retry}</button>
                </div>
            </div>
        );
    }
    if (!outline || library.status === 'loading') return <div className="study sx" dir={dir}><Spinner fullScreen label={ts.loading} /></div>;
    if (!outline.steps.length) {
        return (
            <div className="study sx" dir={dir}>
                <div className="study-state">
                    <h1>{ts.comingSoonTitle(trackLabel(track, lang))}</h1>
                    <p>{ts.comingSoonBody(examLabel(track, lang))}</p>
                </div>
                <div className="hubx"><BankBox compact {...bank} /></div>
            </div>
        );
    }

    const hasVideos = library.status === 'ready';
    const state = (step) => lessonState(step, lessonById.get(step.id), study, progress);
    const pctOf = (steps) => shown(mean(steps.map((s) => state(s).pct)));
    const unlocked = (step) => isStepUnlocked(step, isSubscriber);
    const usable = outline.steps.filter(unlocked);

    // The lesson to go on with: the last one touched, video or summary, if it is
    // not finished; otherwise the first unfinished one, in path order.
    const touched = usable
        .map((step) => {
            const videos = lessonById.get(step.id)?.videos || [];
            return { step, at: Math.max(study.path.lastStepId === step.id ? study.path.lastAt : 0, ...videos.map((v) => progress[v.id]?.at || 0)) };
        })
        .filter((x) => x.at > 0 && state(x.step).pct < 100)
        .sort((a, b) => b.at - a.at)[0]?.step;
    const inTab = (id) => tabs.find((x) => x.id === id);
    const asked = slug && (outline.stepById[slug] ? homeOf(outline.stepById[slug].milestoneId) : homeOf(slug));
    const first = touched || usable.find((s) => state(s).pct < 100) || null;
    const tab = inTab(params.get('s')) || inTab(asked) || inTab(first && homeOf(first.milestoneId)) || tabs[0];
    const nameOf = (id) => getTypeLabel(typeOfSection(id), lang);
    const iconOf = (x) => specialtiesOf(track).find((s) => s.key === typeOfSection(x.id))?.icon || x.sections[0].icon;

    const videoStep = (step) => {
        const { ready, video } = state(step);
        if (!ready.length) return null;
        const v = videoToOpen(ready, progress);
        const resuming = progress[v.id]?.t > 5 && !isDone(progress, v);
        return { kind: 'video', title: resuming ? t.resume : t.stepVideo, note: <><span className="ns-film"><bdi dir="ltr">{v.short}</bdi></span> <bdi className="ns-time">{clock(v.seconds)}</bdi></>, to: `/videos/${v.id}`, done: video >= 100 };
    };
    const nextSteps = (step) => {
        const s = state(step);
        return [
            videoStep(step),
            { kind: 'summary', title: t.stepSummary, note: t.readFor(step.min), onClick: () => open(step), done: s.summary >= 100 },
            step.qs > 0 && { kind: 'questions', title: t.stepQuestions, note: s.questions > 0 ? t.answered(shown(s.questions)) : t.notStarted, onClick: () => open(step, 'questions'), done: s.questions >= 100 },
        ].filter(Boolean);
    };

    const row = (step) => (
        <TopicRow
            key={step.id}
            step={step}
            lesson={lessonById.get(step.id)}
            study={study}
            progress={progress}
            locked={!unlocked(step)}
            isSubscriber={isSubscriber}
            showVideo={hasVideos}
            t={t}
            tv={tv}
            onOpen={open}
        />
    );

    const q = query.trim().toLowerCase();
    const found = q ? outline.steps.filter((s) => `${s.title} ${s.covers} ${outline.milestones.find((m) => m.id === s.milestoneId).title}`.toLowerCase().includes(q)) : null;

    // With several sections in a specialty, one is open: where the student is.
    const here = (slug && outline.stepById[slug]?.milestoneId) || (slug && tab.sections.find((m) => m.id === slug)?.id)
        || tab.sections.find((m) => m.id === first?.milestoneId)?.id || tab.sections[0].id;
    const isOpen = (m) => tab.sections.length === 1 || (groups[m.id] ?? m.id === here);

    const shownStep = panel?.id && outline.stepById[panel.id];
    const shownSection = panel && outline.milestones.find((m) => m.id === (shownStep ? shownStep.milestoneId : panel.checkpoint));
    const shownVideo = shownStep && lessonById.get(shownStep.id) ? videoStep(shownStep) : null;

    return (
        <div className="study sx" dir={dir}>
            <header className="study-top">
                <div>
                    <h1>{t.title}</h1>
                    <p>{hasVideos ? t.sub : t.subNoVideo}</p>
                </div>
                {pctOf(outline.steps) > 0 && <span className="study-all">{t.pathDone(fmt(pctOf(outline.steps)))}</span>}
            </header>

            {first ? (
                <NextStep
                    kicker={`${touched ? t.nextKicker : usable.some((s) => state(s).pct > 0) ? t.thenKicker : t.startKicker} · ${nameOf(homeOf(first.milestoneId))}`}
                    title={first.title}
                    note={<bdi dir="ltr">{first.why}</bdi>}
                    steps={nextSteps(first)}
                />
            ) : isSubscriber && <div className="study-state is-done"><h2>{t.allDone}</h2><p>{t.allDoneBody}</p></div>}

            {!isSubscriber && (
                <Link className="study-unlock" to="/subscribe">
                    <Icon name="lock" size={19} aria-hidden="true" />
                    <span>{t.unlock}</span>
                    <Icon name={dir === 'rtl' ? 'chevron-left' : 'chevron-right'} size={18} aria-hidden="true" />
                </Link>
            )}

            {/* Recalls, quick quiz, custom quiz, wrong answers, collections, Telegram. */}
            <div className="hubx"><BankBox compact {...bank} /></div>

            <label className="study-search">
                <Icon name="search" size={20} aria-hidden="true" />
                <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} aria-label={t.searchLabel} />
                {query && <button type="button" onClick={() => setQuery('')} aria-label={t.clear}><Icon name="x" size={18} /></button>}
            </label>

            {found ? (
                <section>
                    <p className="study-found" role="status">{found.length ? t.found(found.length) : t.none}</p>
                    <ul className="tr-list">{found.slice(0, 40).map(row)}</ul>
                </section>
            ) : (
                <div className="folder">
                    <SpecialtyTabs
                        label={t.specialties}
                        value={tab.id}
                        onChange={(id) => setParams({ s: id }, { replace: true })}
                        items={tabs.map((x) => ({ id: x.id, icon: iconOf(x), label: tv.shortNames[x.id] || nameOf(x.id), title: nameOf(x.id), note: t.pct(fmt(pctOf(x.steps))) }))}
                    />
                    <div role="tabpanel" aria-label={nameOf(tab.id)}>
                        {tab.sections.map((m, i) => {
                            const passed = Boolean(study.path.checkpoints?.[m.id]);
                            const body = (
                                <>
                                    <ul className="tr-list">{m.steps.map(row)}</ul>
                                    {/* A section's test covers lessons a free account has not been shown. */}
                                    {isSubscriber && (
                                        <button type="button" className={`study-check${passed ? ' is-passed' : ''}`} onClick={() => setPanel({ checkpoint: m.id, next: tab.sections[i + 1]?.id || null })}>
                                            <Icon name={passed ? 'check-circle' : 'flag'} size={20} aria-hidden="true" />
                                            <span>{passed ? t.checkpointDone : t.checkpoint}: <bdi dir="ltr">{m.title}</bdi></span>
                                            <Icon name={dir === 'rtl' ? 'chevron-left' : 'chevron-right'} size={18} aria-hidden="true" />
                                        </button>
                                    )}
                                </>
                            );
                            if (tab.sections.length === 1) return <div key={m.id} className="study-group">{body}</div>;
                            return (
                                <section key={m.id} className="study-group">
                                    <h2>
                                        <button type="button" className="study-head" aria-expanded={isOpen(m)} onClick={() => setGroups((g) => ({ ...g, [m.id]: !isOpen(m) }))}>
                                            <Icon name={m.icon} size={22} aria-hidden="true" />
                                            <span><bdi dir="ltr">{m.title}</bdi><small>{t.pct(fmt(pctOf(m.steps)))}</small></span>
                                            <Icon name="chevron-down" size={20} aria-hidden="true" />
                                        </button>
                                    </h2>
                                    {isOpen(m) && body}
                                </section>
                            );
                        })}
                        <button type="button" className="study-bank" onClick={() => start({ types: typeOfSection(tab.id), from: 'study' })} disabled={bank.content?.questionsByType?.[typeOfSection(tab.id)] === 0}>
                            <Icon name="zap" size={24} aria-hidden="true" />
                            <span><strong>{t.bank(nameOf(tab.id))}</strong>{bank.content && <small>{t.pct(fmt(shown(Number(bank.content.progressByType?.[typeOfSection(tab.id)]) || 0)))}</small>}</span>
                            <b>{t.bankGo}</b>
                        </button>
                    </div>
                </div>
            )}

            {panel?.locked && (
                <div className="study-toast" role="alertdialog" aria-label={t.locked}>
                    <span>{t.unlock}</span>
                    <Link className="study-btn" to="/subscribe">{t.locked}</Link>
                    <button type="button" onClick={() => setPanel(null)} aria-label={ts.close}><Icon name="x" size={18} /></button>
                </div>
            )}
            {shownSection && (
                <Suspense fallback={null}>
                    <LessonPanel
                        key={panel.id || panel.checkpoint}
                        step={shownStep || null}
                        milestone={shownSection}
                        checkpoint={!shownStep}
                        next={outline.milestones.find((m) => m.id === panel.next) || null}
                        firstTab={panel.tab}
                        place={shownStep && { no: outline.steps.indexOf(shownStep) + 1, total: outline.steps.length }}
                        videoTo={shownVideo?.to}
                        study={study}
                        user={user}
                        sessionToken={sessionToken}
                        onClose={() => setPanel(null)}
                    />
                </Suspense>
            )}
        </div>
    );
}
