// One topic: its video, its summary and its questions, side by side.
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import VideoLine, { PlayMark } from '../videos/VideoLine.jsx';
import { clock, isDone } from '../videos/videoData.js';
import { lessonState, shown } from './useStudy.js';

const Bar = ({ pct }) => <span className="tr-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>;

/** The video to open for a lesson: the one half-way, else the first not watched, else the first. */
export const videoToOpen = (ready, progress) => ready.find((v) => progress[v.id]?.t > 5 && !isDone(progress, v))
    || ready.find((v) => !isDone(progress, v)) || ready[0];

function TopicRow({ step, lesson, study, progress, locked, isSubscriber, showVideo, t, tv, onOpen }) {
    const s = lessonState(step, lesson, study, progress);
    const video = s.ready.length ? videoToOpen(s.ready, progress) : null;
    const seen = video && progress[video.id];
    const resuming = !locked && seen?.t > 5 && !isDone(progress, video);
    const finished = s.pct >= 100;
    const open = (tab) => () => onOpen(step, tab);

    return (
        <li id={`topic-${step.id}`} className={`tr${finished ? ' is-finished' : ''}`}>
            <div className="tr-head">
                <div>
                    <h3><bdi dir="ltr">{step.title}</bdi></h3>
                    <p><bdi dir="ltr">{step.why}</bdi></p>
                </div>
                {locked ? <span className="tr-tag"><Icon name="lock" size={14} aria-hidden="true" />{t.locked}</span>
                    : finished ? <span className="tr-tag is-ok"><Icon name="check" size={15} aria-hidden="true" />{t.finished}</span>
                        : s.pct > 0 ? <span className="tr-tag">{t.pct(shown(s.pct))}</span>
                            : !isSubscriber && step.free ? <span className="tr-tag is-ok">{t.free}</span> : null}
            </div>

            <div className={`tr-parts${showVideo ? '' : ' no-video'}`}>
                {showVideo && (video ? (
                    <Link className="tr-part tr-video" to={locked ? '/subscribe' : `/videos/${video.id}`}>
                        <span className="tr-play" aria-hidden="true">{locked ? <Icon name="lock" size={22} /> : s.video >= 100 ? <Icon name="check" size={24} /> : <PlayMark size={24} />}</span>
                        <strong>{s.video >= 100 ? t.watched : resuming ? t.resume : t.watch}</strong>
                        <small>{t.videos(s.ready.length)} · <bdi>{clock(resuming ? Math.max(0, video.seconds - seen.t) : video.seconds)}</bdi></small>
                        {s.video > 0 && <Bar pct={s.video} />}
                    </Link>
                ) : (
                    <span className="tr-part tr-video is-soon">
                        <span className="tr-play" aria-hidden="true"><Icon name="hourglass" size={20} /></span>
                        <strong>{t.videoSoon}</strong>
                    </span>
                ))}
                <button type="button" className="tr-part tr-read" onClick={open('summary')}>
                    <strong><Icon name="book-open" size={19} aria-hidden="true" />{t.summary}{s.summary > 0 && <Icon name="check" size={17} className="tr-check" aria-label={t.read} />}</strong>
                    {step.covers && <small className="tr-covers"><bdi dir="ltr">{step.covers}</bdi></small>}
                    <small>{s.summary > 0 ? t.read : t.readFor(step.min)}</small>
                </button>
                {step.qs > 0 && (
                    <button type="button" className="tr-part tr-qs" onClick={open('questions')}>
                        <strong><Icon name="clipboard" size={19} aria-hidden="true" />{t.questions}</strong>
                        <small>{s.questions > 0 ? t.answered(shown(s.questions)) : t.notStarted}</small>
                        <Bar pct={s.questions} />
                    </button>
                )}
            </div>

            {showVideo && lesson && lesson.videos.length > 1 && (
                <details className="tr-more">
                    <summary>{t.parts} ({lesson.videos.length})<Icon name="chevron-down" size={18} aria-hidden="true" /></summary>
                    <div>{lesson.videos.map((v) => <VideoLine key={v.id} video={v} progress={progress} locked={locked} t={tv} />)}</div>
                </details>
            )}
        </li>
    );
}

export default React.memo(TopicRow);
