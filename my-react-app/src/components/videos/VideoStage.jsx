// The video to watch next in one specialty, on the home screen: its picture with
// a big play button, so it reads as a video at a glance.
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import { PlayMark } from './VideoLine.jsx';
import { clock, isDone, isLocked, loadVideo, mediaUrl, seenShare, suggestIn } from './videoData.js';

function usePoster(videoId) {
    const [src, setSrc] = useState('');
    useEffect(() => {
        let alive = true;
        setSrc('');
        if (videoId) {
            loadVideo(videoId)
                .then((d) => alive && setSrc(mediaUrl(d, 'jpg', '-poster')))
                .catch(() => { /* the plain dark picture still has its play button */ });
        }
        return () => { alive = false; };
    }, [videoId]);
    return src;
}

export default function VideoStage({ section, label, progress, isSubscriber, t }) {
    const up = suggestIn(section, progress, isSubscriber);
    const poster = usePoster(up?.video.id);

    if (!up) {
        return (
            <div className="stage is-soon">
                <strong className="stage-title">{t.soonTitle(label)}</strong>
                <p>{t.soonBody}</p>
            </div>
        );
    }

    const { video, lesson } = up;
    const locked = isLocked(lesson, isSubscriber);
    const seen = progress[video.id];
    const resuming = !locked && !isDone(progress, video) && seen?.t > 5;

    return (
        <Link className="stage" to={locked ? '/subscribe' : `/videos/${video.id}`}>
            <span className="stage-shot">
                {poster && <img key={poster} src={poster} alt="" onError={(e) => { e.currentTarget.hidden = true; }} />}
                <span className="stage-kind"><PlayMark size={13} />{t.videoLesson}</span>
                <span className="stage-play" aria-hidden="true">{locked ? <Icon name="lock" size={32} /> : <PlayMark size={38} />}</span>
                <bdi className="stage-time">{clock(video.seconds)}</bdi>
                {resuming && <span className="stage-bar" aria-hidden="true"><i style={{ width: `${seenShare(progress, video)}%` }} /></span>}
            </span>
            <span className="stage-info">
                <strong className="stage-title"><bdi dir="ltr">{video.short}</bdi></strong>
                <span className="stage-sub">
                    {/* A one-video lesson often has the video's own name. */}
                    {lesson.title.toLowerCase() !== video.short.toLowerCase() && <bdi dir="ltr">{lesson.title}</bdi>}
                    <span>{t.partOf(video.part, lesson.videos.length)}</span>
                </span>
                <span className="stage-go">
                    {locked ? <Icon name="lock" size={18} aria-hidden="true" /> : <PlayMark size={19} />}
                    {locked ? t.unlock : resuming ? t.continueBtn : t.watchVideo}
                </span>
                {resuming && <span className="stage-when">{t.resume(clock(seen.t))}</span>}
            </span>
        </Link>
    );
}
