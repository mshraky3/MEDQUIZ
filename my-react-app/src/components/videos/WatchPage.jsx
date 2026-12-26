import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { UserContext } from '../../UserContext';
import { useCopy, useLang } from '../../i18n';
import { getTypeLabel } from '../../utils/typeLabels';
import { readQuizMode } from '../../utils/quizMode.js';
import Icon from '../common/Icon.jsx';
import Spinner from '../common/Spinner.jsx';
import { userTrack } from '../../utils/tracks.js';
import videoCopy from './videoCopy.js';
import VideoQuiz from './VideoQuiz.jsx';
import VideoPlayer from './VideoPlayer.jsx';
import Transcript from './Transcript.jsx';
import { useCues } from './captions.js';
import VideoLine from './VideoLine.jsx';
import { clock, isLocked, loadVideo, mediaUrl, typeOfSection, useProgress, useVideoLibrary } from './videoData.js';
import './Videos.css';

// The single question bank, as on the home screen.
const SOURCE = 'MidgardGameBoy';

export default function WatchPage() {
    const { videoId } = useParams();
    const t = useCopy(videoCopy);
    const { dir, lang } = useLang();
    const { user } = useContext(UserContext);
    const { status, sections } = useVideoLibrary(userTrack(user));
    const { progress, save } = useProgress(user?.id);
    const [detail, setDetail] = useState(null);
    const [failed, setFailed] = useState(false);
    const [tab, setTab] = useState('quiz');
    const [wide, setWide] = useState(false);
    const [now, setNow] = useState(0);
    const player = useRef(null);
    const savedAt = useRef(0);
    const tabsCard = useRef(null);
    const navigate = useNavigate();
    const cues = useCues(detail?.ready ? mediaUrl(detail, 'vtt') : '');
    const isSubscriber = user?.accessAllowed !== false;

    useEffect(() => {
        let alive = true;
        setDetail(null);
        setFailed(false);
        setTab('quiz');
        setNow(0);
        savedAt.current = 0;
        window.scrollTo(0, 0);
        loadVideo(videoId).then((d) => alive && setDetail(d)).catch(() => alive && setFailed(true));
        return () => { alive = false; };
    }, [videoId]);

    if (status === 'soon' || status === 'off') return <Navigate to="/videos" replace />;

    const section = sections.find((s) => s.videos.some((v) => v.id === videoId));
    const lesson = section?.lessons.find((l) => l.videos.some((v) => v.id === videoId));

    if (failed || (detail && !detail.ready)) {
        return (
            <div className="vx sx" dir={dir}>
                <p className="vx-note">{t.notFound}</p>
                <Link className="vx-btn" to="/videos">{t.back}</Link>
            </div>
        );
    }
    if (!detail || !lesson) return <div className="vx sx" dir={dir}><Spinner size="md" /></div>;
    if (detail.locked || isLocked(lesson, isSubscriber)) return <Navigate to="/subscribe" replace />;

    const index = lesson.videos.findIndex((v) => v.id === videoId);
    const next = lesson.videos.slice(index + 1).find((v) => v.ready);

    const remember = (force) => {
        const el = player.current;
        if (!el || !el.duration) return;
        setNow(el.currentTime);
        if (!force && Math.abs(el.currentTime - savedAt.current) < 5) return;
        savedAt.current = el.currentTime;
        save(videoId, el.currentTime, el.duration);
    };

    const seen = progress[videoId];

    const jump = (at) => {
        player.current.currentTime = at;
        player.current.play().catch(() => {});
        player.current.closest('.vp')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };

    const openQuiz = () => {
        setTab('quiz');
        tabsCard.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };

    const type = typeOfSection(section.id);
    const specialty = getTypeLabel(type, lang);
    const practise = () => navigate('/quiz/10', { state: { id: user?.id, types: type, source: SOURCE, timer: null, mode: readQuizMode() } });

    const current = [...detail.chapters].reverse().find((c) => now >= c.at);
    const tabs = [['quiz', t.tabQuiz], ['recap', t.tabRecap], ['chapters', t.tabChapters], ['script', t.tabScript]];
    const arrow = dir === 'rtl' ? 'chevron-left' : 'chevron-right';

    // After the last question: the next video, then more questions like these.
    const after = (
        <div className="vx-after">
            {next && (
                <Link className="vx-btn vx-btn--primary" to={`/videos/${next.id}`}>
                    {t.next}<Icon name={arrow} size={18} aria-hidden="true" />
                </Link>
            )}
            <button type="button" className={`vx-btn${next ? '' : ' vx-btn--primary'}`} onClick={practise}>
                <Icon name="target" size={18} aria-hidden="true" />{t.practise(specialty)}
            </button>
        </div>
    );

    return (
        <div className="vx sx vx-watch" dir={dir}>
            <div className={`wx${wide ? ' is-wide' : ''}`}>
                <div className="wx-video">
                    <VideoPlayer
                        key={detail.id}
                        videoRef={player}
                        src={mediaUrl(detail, 'mp4')}
                        poster={mediaUrl(detail, 'jpg', '-poster')}
                        track={mediaUrl(detail, 'vtt')}
                        cues={cues}
                        chapters={detail.chapters}
                        resumeAt={seen && !seen.done ? seen.t : 0}
                        t={t}
                        onProgress={remember}
                        hasQuiz={detail.quiz.length > 0}
                        onQuiz={openQuiz}
                        next={next}
                        onNext={() => navigate(`/videos/${next.id}`)}
                        wide={wide}
                        onWide={() => setWide((v) => !v)}
                    />
                    <header className="wx-title">
                        <h1><bdi dir="ltr">{lesson.videos[index].short}</bdi></h1>
                        <p>
                            <Link to={`/videos?s=${section.id}`}>{specialty}</Link>
                            {lesson.title.toLowerCase() !== lesson.videos[index].short.toLowerCase() && <bdi dir="ltr">{lesson.title}</bdi>}
                            <span>{t.partOf(detail.part, lesson.videos.length)}</span>
                        </p>
                    </header>
                </div>

                <section className="wx-panel" ref={tabsCard}>
                    <div className="wx-tabs" role="tablist">
                        {tabs.map(([key, label]) => (
                            <button type="button" role="tab" key={key} aria-selected={tab === key} onClick={() => setTab(key)}>{label}</button>
                        ))}
                    </div>

                    {/* Kept in the page while another tab is open, so answers are not lost. */}
                    <div hidden={tab !== 'quiz'}><VideoQuiz key={detail.id} quiz={detail.quiz} t={t} after={after} /></div>

                    {tab === 'recap' && (
                        <div className="wx-recap">
                            {detail.clues.length > 0 && (
                                <>
                                    <h2>{t.clueHead}</h2>
                                    <dl dir="ltr">
                                        {detail.clues.map((c) => (
                                            <div key={c.clue}><dt><span className="mk">{c.clue}</span></dt><dd>{c.answer}</dd></div>
                                        ))}
                                    </dl>
                                </>
                            )}
                            {detail.traps.length > 0 && (
                                <>
                                    <h2>{t.trapsHead}</h2>
                                    <ul dir="ltr">
                                        {detail.traps.map((x) => (
                                            <li key={x.wrong}>
                                                <span className="is-wrong"><Icon name="x" size={17} aria-hidden="true" />{x.wrong}</span>
                                                <span className="is-right"><Icon name="check" size={17} aria-hidden="true" />{x.right}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                            {!detail.clues.length && !detail.traps.length && <p className="vx-note">{t.empty}</p>}
                        </div>
                    )}

                    {tab === 'chapters' && (detail.chapters.length ? (
                        <ol className="vx-script" dir="ltr" aria-label={t.chapters}>
                            {detail.chapters.map((c) => (
                                <li key={c.at}>
                                    <button type="button" aria-current={current?.at === c.at} onClick={() => jump(c.at)}>
                                        <b>{clock(c.at)}</b><span>{c.label}</span>
                                    </button>
                                </li>
                            ))}
                        </ol>
                    ) : <p className="vx-note">{t.empty}</p>)}

                    {tab === 'script' && <Transcript cues={cues} time={now} onJump={jump} t={t} />}
                </section>

                <section className="wx-lesson">
                    <h2>{t.inLesson}</h2>
                    <div className="wx-list">
                        {lesson.videos.map((v) => (
                            <VideoLine key={v.id} video={v} progress={progress} current={v.id === videoId} locked={isLocked(lesson, isSubscriber)} t={t} />
                        ))}
                    </div>
                    <div className="wx-minor">
                        <Link to={`/summaries/${lesson.id}`}><Icon name="book-open" size={18} aria-hidden="true" />{t.readSummary}</Link>
                        <Link to="/contact"><Icon name="flag" size={18} aria-hidden="true" />{t.report}</Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
