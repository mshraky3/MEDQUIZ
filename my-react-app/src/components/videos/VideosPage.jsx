import React, { useContext, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { UserContext } from '../../UserContext';
import { useCopy, useLang } from '../../i18n';
import Icon from '../common/Icon.jsx';
import Spinner from '../common/Spinner.jsx';
import { getTypeLabel } from '../../utils/typeLabels';
import { specialtiesOf, userTrack } from '../../utils/tracks.js';
import videoCopy from './videoCopy.js';
import SpecialtyTabs from './SpecialtyTabs.jsx';
import VideoLine, { PlayMark } from './VideoLine.jsx';
import { clock, isDone, isLocked, nextUp, typeOfSection, useProgress, useVideoLibrary } from './videoData.js';
import './Videos.css';

function ComingSoon({ t }) {
    return (
        <section className="vx-soon">
            <span className="vx-soon-icon" aria-hidden="true"><Icon name="hourglass" size={30} /></span>
            <h1>{t.comingTitle}</h1>
            <p>{t.comingBody}</p>
            <Link className="vx-btn vx-btn--primary" to="/quizs">{t.practiseNow}</Link>
        </section>
    );
}

export default function VideosPage() {
    const t = useCopy(videoCopy);
    const { dir, lang } = useLang();
    const { user } = useContext(UserContext);
    const { status, sections } = useVideoLibrary(userTrack(user));
    const { progress } = useProgress(user?.id);
    const [params, setParams] = useSearchParams();
    // The open lesson per specialty. Untouched, it is the one to go on with.
    const [opened, setOpened] = useState({});
    const isSubscriber = user?.accessAllowed !== false;

    if (status === 'loading') return <div className="vx sx" dir={dir}><Spinner size="md" /></div>;
    if (status !== 'ready') return <div className="vx sx" dir={dir}><ComingSoon t={t} /></div>;

    const section = sections.find((s) => s.id === params.get('s'))
        || nextUp(sections, progress, isSubscriber)?.section
        || sections[0];
    const name = (s) => getTypeLabel(typeOfSection(s.id), lang);
    const iconOf = (s) => (userTrack(user) === 'dental' && specialtiesOf('dental').find((x) => x.key === typeOfSection(s.id))?.icon) || s.icon;
    const watchedOf = (videos) => videos.filter((v) => isDone(progress, v)).length;

    const up = nextUp([section], progress, isSubscriber);
    const seen = up && progress[up.video.id];
    const resuming = seen?.t > 5;
    const ready = section.lessons.filter((l) => l.videos.some((v) => v.ready));
    const later = section.lessons.filter((l) => !ready.includes(l));
    const openId = section.id in opened ? opened[section.id] : (up?.lesson.id || ready[0]?.id);

    const toggle = (id) => {
        // On a wide screen the videos have their own column, so one lesson stays open.
        const closes = openId === id && !window.matchMedia('(min-width: 900px)').matches;
        setOpened((o) => ({ ...o, [section.id]: closes ? null : id }));
    };

    return (
        <div className="vx sx" dir={dir}>
            <header className="vx-head">
                <h1>{t.library}</h1>
                <p>{t.librarySub}</p>
            </header>

            {!isSubscriber && (
                <Link className="vx-unlock" to="/subscribe">
                    <Icon name="lock" size={18} aria-hidden="true" />
                    <span>{t.unlock}</span>
                    <Icon name={dir === 'rtl' ? 'chevron-left' : 'chevron-right'} size={18} aria-hidden="true" />
                </Link>
            )}

            <div className="folder">
                <SpecialtyTabs
                    label={t.specialties}
                    value={section.id}
                    onChange={(id) => setParams({ s: id }, { replace: true })}
                    items={sections.map((s) => ({ id: s.id, icon: iconOf(s), label: t.shortNames[s.id] || name(s), title: name(s) }))}
                />

                <div className="lib" role="tabpanel" aria-label={name(section)}>
                    <div className="lib-top">
                        <div>
                            <h2>{name(section)}</h2>
                            <p>{ready.length ? t.watched(watchedOf(section.videos), section.videos.length) : t.soonTitle(name(section))}</p>
                        </div>
                        {up && (
                            <Link className="lib-next" to={`/videos/${up.video.id}`}>
                                <PlayMark size={19} />
                                <span>
                                    <strong>{resuming ? t.continueBtn : t.play}: <bdi dir="ltr">{up.video.short}</bdi></strong>
                                    <small>{resuming ? t.resume(clock(seen.t)) : <bdi>{clock(up.video.seconds)}</bdi>}</small>
                                </span>
                            </Link>
                        )}
                        {!ready.length && <Link className="lib-next is-plain" to="/quizs">{t.practiseNow}</Link>}
                    </div>

                    {ready.length > 0 && (
                        <ol className="lib-lessons" style={{ '--n': ready.length }}>
                            {ready.map((lesson) => {
                                const isOpen = lesson.id === openId;
                                const watched = watchedOf(lesson.videos);
                                return (
                                    <li key={lesson.id} className={isOpen ? 'is-open' : ''}>
                                        <button type="button" className="lib-lesson" aria-expanded={isOpen} onClick={() => toggle(lesson.id)}>
                                            <span>
                                                <strong><bdi dir="ltr">{lesson.title}</bdi></strong>
                                                <small>{t.watched(watched, lesson.videos.length)}</small>
                                            </span>
                                            {lesson.free && !isSubscriber && <em>{t.freeLesson}</em>}
                                            <Icon name="chevron-down" size={20} aria-hidden="true" />
                                        </button>
                                        {isOpen && (
                                            <div className="lib-videos">
                                                {lesson.videos.map((v) => (
                                                    <VideoLine key={v.id} video={v} progress={progress} locked={isLocked(lesson, isSubscriber)} t={t} />
                                                ))}
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ol>
                    )}

                    {later.length > 0 && (
                        <details className="lib-later" open={!ready.length}>
                            <summary>
                                <Icon name="hourglass" size={18} aria-hidden="true" />
                                <span>{t.soonLessons(later.length)}</span>
                                <Icon name="chevron-down" size={20} aria-hidden="true" />
                            </summary>
                            <ul>{later.map((l) => <li key={l.id}><bdi dir="ltr">{l.title}</bdi></li>)}</ul>
                        </details>
                    )}
                </div>
            </div>
        </div>
    );
}
