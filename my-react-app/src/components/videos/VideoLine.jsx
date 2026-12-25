// One video in a list: a play button whose ring shows how much was watched, the
// title, the exam question it answers, and its length.
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import { clock, isDone, seenShare } from './videoData.js';
import './study.css';

export const PlayMark = ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 4.6v14.8L19.5 12z" /></svg>
);

export default function VideoLine({ video, progress, locked, current, t }) {
    const done = isDone(progress, video);
    const dot = !video.ready ? video.part
        : locked ? <Icon name="lock" size={17} aria-hidden="true" />
            : done ? <Icon name="check" size={19} aria-hidden="true" />
                : <PlayMark />;
    const body = (
        <>
            <span className="vl-dot" style={{ '--seen': `${seenShare(progress, video)}%` }}>{dot}</span>
            <span className="vl-text">
                <strong><bdi dir="ltr">{video.short}</bdi></strong>
                {video.sub && video.sub !== video.short && <small><bdi dir="ltr">{video.sub}</bdi></small>}
            </span>
            <span className="vl-time">{video.ready ? <bdi>{clock(video.seconds)}</bdi> : t.soon}</span>
        </>
    );
    if (!video.ready) return <span className="vl is-soon">{body}</span>;
    return (
        <Link className={`vl${done ? ' is-done' : ''}`} to={locked ? '/subscribe' : `/videos/${video.id}`} aria-current={current ? 'page' : undefined}>
            {body}
        </Link>
    );
}
