// A lesson, full screen: its summary, then its own questions, with drawing tools.
// Loaded, with its styles and the lesson's text, only when a lesson is opened.
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import QuestionCard from '../summaries/QuestionCard.jsx';
import PathCheckpoint from '../summaries/PathCheckpoint.jsx';
import SummaryAnnotation from '../summaries/SummaryAnnotation.jsx';
import { checkQuestions, loadSection } from '../summaries/outline/index.js';
import Icon from '../common/Icon.jsx';
import Spinner from '../common/Spinner.jsx';
import { useCopy, useLang } from '../../i18n';
import summariesCopy from '../../i18n/copy/summaries.js';
import Globals from '../../global.js';
import studyCopy from './studyCopy.js';
import '../summaries/Summaries.css';

// `labelKey` indexes into the summaries copy, so the tool names follow the UI language.
const TOOLS = [
    { id: 'move', icon: 'cursor', labelKey: 'move' },
    { id: 'pen', icon: 'pen', labelKey: 'pen' },
    { id: 'highlighter', icon: 'highlighter', labelKey: 'highlighter' },
    { id: 'eraser', icon: 'eraser', labelKey: 'eraser' },
];
const COLORS = ['#2563eb', '#ef4444', '#16a34a', '#f59e0b', '#0f172a'];

/** Wide tables scroll inside their own box, with a shadow while there is more. */
function wrapTables(root) {
    const undo = [];
    root.querySelectorAll('.sub-summary table').forEach((table) => {
        if (table.closest('.table-scroll')) return;
        const outer = document.createElement('div');
        outer.className = 'table-scroll';
        const inner = document.createElement('div');
        inner.className = 'table-scroll-inner';
        table.parentNode.insertBefore(outer, table);
        inner.appendChild(table);
        outer.appendChild(inner);
        const update = () => outer.classList.toggle('can-scroll', inner.scrollWidth - inner.clientWidth - inner.scrollLeft > 1);
        update();
        inner.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        undo.push(() => window.removeEventListener('resize', update));
    });
    return () => undo.forEach((fn) => fn());
}

/** Gated figures need the session header, which a plain src cannot send. */
function loadFigures(root, user, sessionToken) {
    const urls = [];
    let cancelled = false;
    root.querySelectorAll('img[data-figure-key]:not([data-figure-loaded])').forEach((img) => {
        img.setAttribute('data-figure-loaded', '1');
        img.classList.add('deck-img-loading');
        fetch(`${Globals.URL}/api/summaries/figure/${encodeURIComponent(img.getAttribute('data-figure-key'))}?username=${encodeURIComponent(user.username)}`, {
            headers: { Authorization: `Bearer ${sessionToken}` },
        })
            .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
            .then((blob) => {
                if (cancelled) return;
                const url = URL.createObjectURL(blob);
                urls.push(url);
                img.src = url;
                img.classList.remove('deck-img-loading');
            })
            .catch(() => {
                if (cancelled) return;
                img.classList.remove('deck-img-loading');
                img.classList.add('deck-img-error');
            });
    });
    return () => { cancelled = true; urls.forEach((u) => URL.revokeObjectURL(u)); };
}

/**
 * step       the lesson to show, or null with `checkpoint` for a section's test
 * milestone  the section it is in, from the outline
 * place      { no, total } on the whole path
 */
export default function LessonPanel({ step, milestone, next, checkpoint, firstTab = 'summary', place, videoTo, study, user, sessionToken, onClose }) {
    const t = useCopy(summariesCopy);
    const ts = useCopy(studyCopy);
    const { dir } = useLang();
    const [section, setSection] = useState(null);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);
    const [tab, setTab] = useState(firstTab);
    const [tool, setTool] = useState('move');
    const [color, setColor] = useState(COLORS[0]);
    const [toolsOpen, setToolsOpen] = useState(false);
    const [isFs, setIsFs] = useState(false);
    const panelRef = useRef(null);
    const bodyRef = useRef(null);
    const annotationRef = useRef(null);

    useEffect(() => {
        let alive = true;
        setFailed(false);
        loadSection(milestone.id).then((s) => alive && setSection(s)).catch(() => alive && setFailed(true));
        return () => { alive = false; };
    }, [milestone.id, attempt]);

    const subtopic = step && section?.subtopics.find((x) => x.id === step.id);
    const questions = subtopic?.questions || [];
    const read = Boolean(step && study.done[step.id]);

    // The page behind stays put, Escape closes, and the keyboard starts in here.
    const closeRef = useRef(onClose);
    closeRef.current = () => { if (document.fullscreenElement) document.exitFullscreen?.(); onClose(); };
    useEffect(() => {
        const back = document.activeElement;
        const onKey = (e) => { if (e.key === 'Escape') closeRef.current(); };
        const onFs = () => setIsFs(Boolean(document.fullscreenElement));
        const overflow = document.body.style.overflow;
        window.addEventListener('keydown', onKey);
        document.addEventListener('fullscreenchange', onFs);
        document.body.style.overflow = 'hidden';
        panelRef.current?.focus();
        return () => {
            window.removeEventListener('keydown', onKey);
            document.removeEventListener('fullscreenchange', onFs);
            document.body.style.overflow = overflow;
            back?.focus?.({ preventScroll: true });
        };
    }, []);

    useEffect(() => {
        if (!subtopic || tab !== 'summary' || !bodyRef.current) return undefined;
        const undoTables = wrapTables(bodyRef.current);
        const undoFigures = user && sessionToken ? loadFigures(bodyRef.current, user, sessionToken) : () => {};
        return () => { undoTables(); undoFigures(); };
    }, [subtopic, tab, user, sessionToken]);

    // Tells the server how far the student has read, for the report and the mails.
    // Raw fetch, silent: it must never interrupt someone reading.
    const sent = useRef('');
    useEffect(() => {
        if (!step || !user || !sessionToken) return;
        const page = milestone.steps.findIndex((s) => s.id === step.id) + 1;
        const completed = milestone.steps.every((s) => study.done[s.id]);
        const signature = `${milestone.id}:${page}:${completed}`;
        if (page < 1 || sent.current === signature) return;
        sent.current = signature;
        fetch(`${Globals.URL}/api/summaries/${encodeURIComponent(milestone.id)}/progress?username=${encodeURIComponent(user.username)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${sessionToken}` },
            body: JSON.stringify({ last_page: page, total_pages: milestone.steps.length, completed }),
        }).catch(() => { sent.current = ''; });
    }, [step, milestone, study.done, user, sessionToken]);

    // Changing tab goes back to browsing, so the questions can be pressed.
    const changeTab = (to) => { setTab(to); setTool('move'); bodyRef.current?.scrollTo(0, 0); };
    const toggleFs = () => (document.fullscreenElement ? document.exitFullscreen?.() : panelRef.current?.requestFullscreen?.());

    return (
        <div className="summaries-hub" style={{ display: 'contents', ...(section?.accent ? { '--accent': section.accent } : {}) }}>
        <div className="summary-panel" dir={dir} ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label={step ? step.title : milestone.title}>
            <header className="panel-head">
                <div className="panel-head-text">
                    <span className="panel-spec" dir="ltr"><Icon name={milestone.icon} size={18} /> {milestone.title}</span>
                    {place && <em className="panel-step">{t.panelStep(place.no, place.total)}</em>}
                    <h2 className="panel-title" dir={step ? 'ltr' : undefined}>{step ? step.title : t.checkpoint.label}</h2>
                    {step?.covers && <span className="panel-title-en" dir="ltr">{step.covers}</span>}
                </div>
                <button type="button" className="panel-close" onClick={() => closeRef.current()} aria-label={t.close}><Icon name="x" size={20} /></button>
            </header>

            {step && (
                <div className="panel-tabs">
                    <button type="button" className={`panel-tab ${tab === 'summary' ? 'active' : ''}`} aria-pressed={tab === 'summary'} onClick={() => changeTab('summary')}>{t.tabSummary}</button>
                    {step.qs > 0 && (
                        <button type="button" className={`panel-tab ${tab === 'questions' ? 'active' : ''}`} aria-pressed={tab === 'questions'} onClick={() => changeTab('questions')}>
                            {t.tabQuestions} <span className="panel-tab-badge">{step.qs}</span>
                        </button>
                    )}
                    {videoTo && <Link className="panel-tab panel-video" to={videoTo}><Icon name="monitor" size={16} aria-hidden="true" /> {ts.openVideo}</Link>}
                    <button type="button" className={`panel-done-btn ${read ? 'on' : ''}`} onClick={() => study.toggleDone(step.id)} aria-pressed={read} title={read ? t.markedTitle : t.markTitle}>
                        <Icon name={read ? 'check' : 'circle'} size={16} />
                        <span className="label">{read ? ts.read : ts.markRead}</span>
                    </button>
                </div>
            )}

            <div className="panel-body" ref={bodyRef}>
                <div className="panel-inner">
                    {failed ? (
                        <div className="hub-empty">
                            <p>{ts.lessonError}</p>
                            <button type="button" className="hub-empty-clear" onClick={() => setAttempt((n) => n + 1)}>{ts.retry}</button>
                        </div>
                    ) : !section ? <Spinner size="md" /> : checkpoint ? (
                        <PathCheckpoint
                            milestone={{ ...milestone, checkpoint: { questions: checkQuestions(section), prompt: '' } }}
                            nextMilestone={next}
                            passed={Boolean(study.path.checkpoints?.[milestone.id])}
                            doneCount={milestone.steps.filter((s) => study.done[s.id]).length}
                            onPass={() => study.setCheckpoint(milestone.id, true)}
                            onRedo={() => study.setCheckpoint(milestone.id, false)}
                        />
                    ) : tab === 'summary' ? (
                        <div className="sum-doc sub-summary" dir="ltr" dangerouslySetInnerHTML={{ __html: subtopic?.summaryHtml || '' }} />
                    ) : (
                        <div className="sub-questions">
                            {questions.map((q, i) => <QuestionCard key={i} question={q} number={i + 1} onAnswer={(right) => study.answer(step.id, i, right)} />)}
                        </div>
                    )}
                </div>
                {step && section && (
                    <SummaryAnnotation key={`${step.id}-${tab}`} ref={annotationRef} tool={tool} color={color} containerRef={bodyRef} />
                )}
            </div>

            {step && (!toolsOpen ? (
                <button type="button" className="summary-fab-toggle" onClick={() => setToolsOpen(true)} aria-label={t.tools.openAria} aria-expanded="false" title={t.tools.openTitle}>
                    <Icon name="pen" size={17} />
                    <span className="label">{t.tools.open}</span>
                </button>
            ) : (
                <div className="summary-fab" role="toolbar" aria-label={t.tools.toolbar}>
                    <div className="stb-group">
                        {TOOLS.map((x) => (
                            <button key={x.id} type="button" className={`stb-btn ${tool === x.id ? 'on' : ''}`} title={t.tools[x.labelKey]} aria-label={t.tools[x.labelKey]} aria-pressed={tool === x.id} onClick={() => setTool(x.id)}>
                                <Icon name={x.icon} size={18} />
                            </button>
                        ))}
                    </div>
                    <div className="stb-sep" />
                    <div className="stb-group">
                        {COLORS.map((c) => (
                            <button key={c} type="button" className={`stb-color ${color === c ? 'on' : ''}`} style={{ background: c }} aria-label={t.tools.color(c)} aria-pressed={color === c}
                                onClick={() => { setColor(c); if (tool === 'move' || tool === 'eraser') setTool('pen'); }} />
                        ))}
                    </div>
                    <div className="stb-sep" />
                    <div className="stb-group">
                        <button type="button" className="stb-btn" title={t.tools.undo} aria-label={t.tools.undo} onClick={() => annotationRef.current?.undo()}><Icon name="undo" size={18} /></button>
                        <button type="button" className="stb-btn" title={t.tools.clear} aria-label={t.tools.clear} onClick={() => annotationRef.current?.clear()}><Icon name="trash" size={18} /></button>
                        <button type="button" className="stb-btn" title={isFs ? t.tools.exitFullscreen : t.tools.fullscreen} aria-label={isFs ? t.tools.exitFullscreen : t.tools.fullscreen} onClick={toggleFs}><Icon name="maximize" size={18} /></button>
                    </div>
                    <div className="stb-sep" />
                    <button type="button" className="stb-btn stb-collapse" title={t.tools.hide} aria-label={t.tools.hide} onClick={() => { setToolsOpen(false); setTool('move'); }}><Icon name="x" size={18} /></button>
                </div>
            ))}
        </div>
        </div>
    );
}
