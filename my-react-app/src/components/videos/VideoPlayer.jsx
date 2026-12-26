// The lesson player: double-click or double-tap a side to skip 10 seconds, subtitles,
// speed, chapters on the timeline, keyboard shortcuts, full screen and mini player.
// The bar stays left-to-right in Arabic too: media controls are not mirrored.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { safeGetItem, safeSetItem } from '../../utils/safeStorage.js';
import { cueAt, shortCues } from './captions.js';
import { clock } from './videoData.js';
import { reportIssue } from '../../utils/errorTracking.js';
import { useLang } from '../../i18n';
import { SKIP, TAP_GAP, nextTap, sideOf } from './skipTaps.js';
import './VideoPlayer.css';

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const SIZES = ['small', 'medium', 'large'];
const PREFS = 'sqb.videos.player';
// On a phone the picture is small, so subtitles start under it, not over the slide.
const DEFAULTS = {
    rate: 1, volume: 1, muted: false, captions: true, size: 'medium',
    place: typeof window !== 'undefined' && window.innerWidth < 720 ? 'below' : 'video',
};

const readPrefs = () => {
    try { return { ...DEFAULTS, ...JSON.parse(safeGetItem(PREFS) || '{}') }; } catch { return DEFAULTS; }
};

// Solid shapes, drawn for this bar: they stay readable over a bright slide.
const SHAPES = {
    play: <path d="M8.2 4.9c0-1 1.1-1.6 2-1.1l10 6.6c.8.5.8 1.7 0 2.2l-10 6.6c-.9.6-2 0-2-1.1z" transform="translate(-1.6 .5)" />,
    pause: <><rect x="5.6" y="4.4" width="4.6" height="15.2" rx="1.5" /><rect x="13.8" y="4.4" width="4.6" height="15.2" rx="1.5" /></>,
    sound: <><path d="M3 10.2c0-.7.5-1.2 1.2-1.2h2.9l4.2-3.7c.7-.6 1.7-.1 1.7.8v11.8c0 .9-1 1.4-1.7.8L7.1 15H4.2C3.5 15 3 14.5 3 13.8z" /><path className="is-line" d="M16 8.8a4.6 4.6 0 0 1 0 6.4M18.6 6.2a8.2 8.2 0 0 1 0 11.6" /></>,
    muted: <><path d="M3 10.2c0-.7.5-1.2 1.2-1.2h2.9l4.2-3.7c.7-.6 1.7-.1 1.7.8v11.8c0 .9-1 1.4-1.7.8L7.1 15H4.2C3.5 15 3 14.5 3 13.8z" /><path className="is-line" d="m16.2 9.6 4.8 4.8m0-4.8-4.8 4.8" /></>,
    captions: <path fillRule="evenodd" d="M5 4.5h14A2.5 2.5 0 0 1 21.5 7v10a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 17V7A2.5 2.5 0 0 1 5 4.5zM10.9 10.3l-1.1.9a1.4 1.4 0 1 0 0 1.6l1.1.9a2.9 2.9 0 1 1 0-3.4zm6.6 0-1.1.9a1.4 1.4 0 1 0 0 1.6l1.1.9a2.9 2.9 0 1 1 0-3.4z" />,
    gear: <path fillRule="evenodd" d="m10.2 2.9-.4 2.2c-.6.2-1.1.5-1.6.9l-2.1-.8-1.8 3.1 1.8 1.4a7 7 0 0 0 0 1.9l-1.8 1.4 1.8 3.1 2.1-.8c.5.4 1 .7 1.6.9l.4 2.2h3.6l.4-2.2c.6-.2 1.1-.5 1.6-.9l2.1.8 1.8-3.1-1.8-1.4a7 7 0 0 0 0-1.9l1.8-1.4-1.8-3.1-2.1.8c-.5-.4-1-.7-1.6-.9l-.4-2.2zM12 7.8a2.85 2.85 0 1 1 0 5.7 2.85 2.85 0 0 1 0-5.7z" transform="translate(0 1.3)" />,
    wide: <path fillRule="evenodd" d="M4.5 6.5h15a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm0 1.8v7.4h15V8.3z" />,
    full: <path className="is-line" d="M4.5 9V6A1.5 1.5 0 0 1 6 4.5h3M15 4.5h3A1.5 1.5 0 0 1 19.5 6v3M19.5 15v3a1.5 1.5 0 0 1-1.5 1.5h-3M9 19.5H6A1.5 1.5 0 0 1 4.5 18v-3" />,
    shrink: <path className="is-line" d="M9 4.5v3A1.5 1.5 0 0 1 7.5 9h-3M19.5 9h-3A1.5 1.5 0 0 1 15 7.5v-3M15 19.5v-3a1.5 1.5 0 0 1 1.5-1.5h3M4.5 15h3A1.5 1.5 0 0 1 9 16.5v3" />,
    replay: <><path className="is-line" d="M5.6 7.6A8 8 0 1 1 4 12.5" /><path className="is-line" d="M5.2 3.6v4.3h4.3" /></>,
    mini: <><rect className="is-line" x="3" y="5" width="18" height="14" rx="2" /><rect x="12" y="11.5" width="7" height="5.5" rx="1" /></>,
};

const Glyph = ({ name, size = 22 }) => (
    <svg className="vp-glyph" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {SHAPES[name]}
    </svg>
);

const Btn = ({ icon, label, hint, className = '', children, ...props }) => (
    <button type="button" className={`vp-btn ${className}`} aria-label={label} title={hint ? `${label} (${hint})` : label} {...props}>
        {icon && <Glyph name={icon} size={24} />}
        {children}
    </button>
);

export default function VideoPlayer({
    videoRef, src, poster, track, cues, chapters, resumeAt, t,
    onProgress, onQuiz, hasQuiz, next, onNext, wide, onWide,
}) {
    const { dir } = useLang();
    const [prefs, setPrefs] = useState(readPrefs);
    const [playing, setPlaying] = useState(false);
    const [started, setStarted] = useState(false);
    const [ended, setEnded] = useState(false);
    const [waiting, setWaiting] = useState(false);
    const [broken, setBroken] = useState(false);
    const [time, setTime] = useState(0);
    const [length, setLength] = useState(0);
    const [loaded, setLoaded] = useState(0);
    const [menu, setMenu] = useState(false);
    const [idle, setIdle] = useState(false);
    const [full, setFull] = useState(false);
    const [hover, setHover] = useState(null);
    // The sign for a skip ({ side, seconds }) and for play or pause.
    const [skipped, setSkipped] = useState(null);
    const [bezel, setBezel] = useState(null);
    const [resumed, setResumed] = useState(0);
    const box = useRef(null);
    const trackRef = useRef(null);
    const timers = useRef({});
    const pointer = useRef('mouse');
    const lastTap = useRef(null);
    const skipRun = useRef(null);
    const lines = useMemo(() => shortCues(cues), [cues]);

    const video = () => videoRef.current;
    const later = (key, fn, ms) => {
        clearTimeout(timers.current[key]);
        timers.current[key] = setTimeout(fn, ms);
    };
    useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), []);

    const change = (patch) => setPrefs((p) => {
        const merged = { ...p, ...patch };
        safeSetItem(PREFS, JSON.stringify(merged));
        return merged;
    });

    useEffect(() => {
        const el = video();
        if (!el) return;
        el.playbackRate = prefs.rate;
        el.defaultPlaybackRate = prefs.rate;
        el.volume = prefs.volume;
        el.muted = prefs.muted;
    }, [prefs.rate, prefs.volume, prefs.muted, src]);

    const wake = () => {
        setIdle(false);
        later('idle', () => setIdle(true), 2600);
    };

    const toggle = () => {
        const el = video();
        const starts = el.paused || el.ended;
        if (starts) el.play().catch(() => {});
        else el.pause();
        if (started) {
            setBezel({ icon: starts ? 'play' : 'pause', at: Date.now() });
            later('bezel', () => setBezel(null), 500);
        }
        wake();
    };

    const seek = (to) => {
        const el = video();
        const clamped = Math.max(0, Math.min(to, el.duration || to));
        el.currentTime = clamped;
        setTime(clamped);
        setEnded(false);
        setResumed(0);
    };

    const skip = (by) => {
        seek(video().currentTime + by);
        // Skips in a row are added up on the sign: 10, 20, 30...
        const now = Date.now();
        const side = Math.sign(by);
        const last = skipRun.current;
        const goesOn = last && last.side === side && now - last.at < 800;
        skipRun.current = { side, at: now, seconds: (goesOn ? last.seconds : 0) + Math.abs(by), step: goesOn ? last.step + 1 : 0 };
        setSkipped(skipRun.current);
        later('skipped', () => setSkipped(null), 800);
    };

    // The browser's own subtitles are only for places our lines can't follow:
    // the iPhone full-screen player and the floating mini player.
    const nativeCaptions = (on) => {
        const tt = trackRef.current?.track;
        if (tt) tt.mode = on && prefs.captions ? 'showing' : 'hidden';
    };

    const fullscreen = () => {
        const host = box.current;
        const active = document.fullscreenElement || document.webkitFullscreenElement;
        if (active) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        const request = host.requestFullscreen || host.webkitRequestFullscreen;
        if (request) {
            return Promise.resolve(request.call(host))
                .then(() => window.screen.orientation?.lock?.('landscape'))
                .catch(() => {});
        }
        nativeCaptions(true);
        return video().webkitEnterFullscreen?.();
    };

    const miniPlayer = () => {
        if (document.pictureInPictureElement) return document.exitPictureInPicture().catch(() => {});
        return video().requestPictureInPicture?.().catch(() => {});
    };

    useEffect(() => {
        const onFull = () => setFull(Boolean(document.fullscreenElement || document.webkitFullscreenElement));
        document.addEventListener('fullscreenchange', onFull);
        document.addEventListener('webkitfullscreenchange', onFull);
        return () => {
            document.removeEventListener('fullscreenchange', onFull);
            document.removeEventListener('webkitfullscreenchange', onFull);
        };
    }, []);

    useEffect(() => {
        const el = video();
        if (!el) return undefined;
        const enter = () => nativeCaptions(true);
        const leave = () => nativeCaptions(false);
        const events = [['enterpictureinpicture', enter], ['leavepictureinpicture', leave], ['webkitendfullscreen', leave]];
        events.forEach(([name, fn]) => el.addEventListener(name, fn));
        return () => events.forEach(([name, fn]) => el.removeEventListener(name, fn));
    });

    // Lock screen and headset buttons skip 10 seconds too.
    useEffect(() => {
        const media = navigator.mediaSession;
        if (!media) return undefined;
        const set = (name, fn) => { try { media.setActionHandler(name, fn); } catch { /* not supported */ } };
        set('seekbackward', () => skip(-SKIP));
        set('seekforward', () => skip(SKIP));
        return () => { set('seekbackward', null); set('seekforward', null); };
    });

    useEffect(() => {
        const onKey = (e) => {
            if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
            const at = e.target;
            if (at.closest?.('input, textarea, select, [contenteditable="true"]')) return;
            const inPlayer = box.current?.contains(at);
            const free = inPlayer || at === document.body;
            if ((e.key === ' ' || e.key === 'Enter') && at.closest?.('button, a')) return;
            const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
            const actions = {
                ' ': free && toggle,
                k: toggle,
                j: () => skip(-SKIP),
                l: () => skip(SKIP),
                ArrowLeft: free && (() => skip(-SKIP)),
                ArrowRight: free && (() => skip(SKIP)),
                ArrowUp: inPlayer && (() => change({ volume: Math.min(1, prefs.volume + 0.1), muted: false })),
                ArrowDown: inPlayer && (() => change({ volume: Math.max(0, prefs.volume - 0.1) })),
                m: () => change({ muted: !prefs.muted }),
                c: () => change({ captions: !prefs.captions }),
                f: fullscreen,
                '>': () => change({ rate: SPEEDS[Math.min(SPEEDS.length - 1, SPEEDS.indexOf(prefs.rate) + 1)] }),
                '<': () => change({ rate: SPEEDS[Math.max(0, SPEEDS.indexOf(prefs.rate) - 1)] }),
                Escape: menu && (() => setMenu(false)),
            };
            const digit = /^[0-9]$/.test(key) && length ? () => seek((length * Number(key)) / 10) : null;
            const run = actions[key] || digit;
            if (!run) return;
            e.preventDefault();
            run();
            wake();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    });

    // One click or tap: the mouse plays and pauses, a finger shows or hides the
    // controls. Two on a side skip. Two in the middle fill the screen (mouse only).
    // A single one waits a moment, so a double never also pauses the video.
    const onStageClick = (e) => {
        if (menu) return setMenu(false);
        const touch = pointer.current === 'touch';
        if (!started) return toggle();
        const rect = e.currentTarget.getBoundingClientRect();
        const tap = nextTap(lastTap.current, sideOf(e.clientX - rect.left, rect.width), Date.now());
        lastTap.current = tap;
        clearTimeout(timers.current.tap);
        if (tap.count > 1) {
            if (tap.side) return skip(tap.side * SKIP);
            if (!touch && tap.count === 2) return fullscreen();
            return undefined;
        }
        const single = touch ? () => (shown && playing ? setIdle(true) : wake()) : toggle;
        return later('tap', single, TAP_GAP);
    };

    const onLoaded = () => {
        const el = video();
        setLength(el.duration);
        el.playbackRate = prefs.rate;
        nativeCaptions(false);
        if (resumeAt > 5 && resumeAt < el.duration - 5) {
            el.currentTime = resumeAt;
            setTime(resumeAt);
            setResumed(resumeAt);
        }
    };

    const onPlay = () => {
        setPlaying(true);
        setStarted(true);
        setEnded(false);
        wake();
        later('resumed', () => setResumed(0), 6000);
    };

    const onSeekHover = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const share = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        setHover({ share, at: share * length });
    };

    const chapterAt = (at) => [...chapters].reverse().find((c) => at >= c.at);
    const line = prefs.captions && started ? lines[cueAt(lines, time)] : null;
    const caption = line && time <= line.end + 0.4 ? line.text : '';
    const shown = !playing || !idle || menu;
    const share = length ? (time / length) * 100 : 0;
    const starts = [...new Set([0, ...chapters.map((c) => c.at).filter((at) => at > 0 && at < length)])];
    const pieces = starts.map((from, i) => ({ from, to: starts[i + 1] ?? (length || 1) }));
    const fill = (p, at) => Math.max(0, Math.min(1, (at - p.from) / (p.to - p.from))) * 100;
    const chapter = chapterAt(time);

    const option = (key, value, label) => (
        <button type="button" key={value} role="menuitemradio" aria-checked={prefs[key] === value}
            onClick={() => change({ [key]: value })}>
            {label}
        </button>
    );

    return (
        <div
            ref={box}
            className={`vp${shown ? '' : ' is-idle'}${started ? '' : ' is-new'}${full ? ' is-full' : ''} vp--${prefs.size}`}
            dir="ltr"
            onPointerMove={(e) => e.pointerType === 'mouse' && wake()}
            onPointerLeave={(e) => e.pointerType === 'mouse' && playing && setIdle(true)}
        >
            <div className="vp-frame">
            <div className="vp-stage">
                <video
                    ref={videoRef}
                    playsInline
                    preload="metadata"
                    poster={poster}
                    src={src}
                    onLoadedMetadata={onLoaded}
                    onTimeUpdate={(e) => { setTime(e.target.currentTime); onProgress(false); }}
                    onSeeked={(e) => { setTime(e.target.currentTime); onProgress(true); }}
                    onDurationChange={(e) => setLength(e.target.duration)}
                    onProgress={(e) => {
                        const b = e.target.buffered;
                        if (b.length) setLoaded(b.end(b.length - 1));
                    }}
                    onPlay={onPlay}
                    onPause={() => { setPlaying(false); onProgress(true); }}
                    onEnded={() => { setEnded(true); setPlaying(false); onProgress(true); }}
                    onWaiting={() => setWaiting(true)}
                    onPlaying={() => setWaiting(false)}
                    onCanPlay={() => setWaiting(false)}
                    onError={(e) => {
                        setBroken(true);
                        // 1 = stopped by the user, 2 = their connection. 3 and 4 mean our file or link is bad.
                        const code = e.currentTarget.error?.code;
                        if (code >= 3) {
                            reportIssue('VIDEO_PLAYBACK_ERROR', `A lesson video would not play (media error ${code})`, {
                                info: { file: String(src).split('?')[0].split('/').pop() },
                            });
                        }
                    }}
                >
                    <track ref={trackRef} kind="captions" srcLang="en" label="English" src={track} />
                </video>

                {/* Catches clicks and taps; the keyboard has the buttons below. */}
                <div
                    className="vp-touch"
                    role="presentation"
                    onPointerDown={(e) => { pointer.current = e.pointerType; }}
                    onClick={onStageClick}
                />

                {caption && prefs.place === 'video' && <div className="vp-cap"><span>{caption}</span></div>}
                {!started && length > 0 && <span className="vp-length">{clock(length)}</span>}
                {waiting && !broken && <span className="vp-spin" role="status" aria-label={t.loading} />}
                {skipped && (
                    <div key={skipped.at} className={`vp-skip ${skipped.side < 0 ? 'is-back' : 'is-forward'}${skipped.step ? ' is-more' : ''}`}>
                        <span className="vp-skip-wave" aria-hidden="true" />
                        <span className="vp-skip-sign" role="status" aria-label={skipped.side < 0 ? t.skipBack(skipped.seconds) : t.skipForward(skipped.seconds)}>
                            <svg viewBox="0 0 54 20" width="54" height="20" fill="currentColor" aria-hidden="true">
                                {[2, 20, 38].map((x) => <path key={x} d={`M${x} 3.4c0-1 1.1-1.6 2-1l10 6.6c.7.5.7 1.5 0 2l-10 6.6c-.9.6-2 0-2-1z`} />)}
                            </svg>
                            <b dir="auto">{t.seconds(skipped.seconds)}</b>
                        </span>
                    </div>
                )}
                {bezel && <span key={bezel.at} className="vp-bezel" aria-hidden="true"><Glyph name={bezel.icon} size={34} /></span>}

                {!started && !broken && (
                    <button type="button" className="vp-big" aria-label={t.playBtn} onClick={toggle}><Glyph name="play" size={34} /></button>
                )}
                {started && !ended && !broken && (
                    <div className="vp-center">
                        <Btn icon={playing ? 'pause' : 'play'} label={playing ? t.pause : t.playBtn} onClick={toggle} />
                    </div>
                )}

                {resumed > 0 && !ended && (
                    <button type="button" className="vp-restart" onClick={() => seek(0)}>
                        <Glyph name="replay" size={16} /> {t.startOver}
                    </button>
                )}

                {ended && (
                    <div className="vp-end">
                        {hasQuiz && (
                            <button type="button" className="vp-end-main" onClick={() => { if (full) fullscreen(); onQuiz(); }}>{t.answerBtn}</button>
                        )}
                        {next && <button type="button" onClick={onNext}>{t.next}</button>}
                        <button type="button" onClick={() => { seek(0); video().play().catch(() => {}); }}>
                            <Glyph name="replay" size={16} /> {t.replay}
                        </button>
                    </div>
                )}

                {broken && (
                    <div className="vp-end" role="alert">
                        <span>{t.playError}</span>
                        <button type="button" onClick={() => { setBroken(false); video().load(); }}>{t.again}</button>
                    </div>
                )}

                <div className="vp-bar">
                    <div className="vp-seek" onPointerMove={onSeekHover} onPointerLeave={() => setHover(null)}>
                        <div className="vp-rail">
                            {/* One piece per chapter, with a gap between them. */}
                            {pieces.map((p) => (
                                <span key={p.from} className={hover && hover.at >= p.from && hover.at < p.to ? 'is-over' : undefined} style={{ flexGrow: p.to - p.from }}>
                                    <i className="vp-loaded" style={{ width: `${fill(p, loaded)}%` }} />
                                    <i className="vp-played" style={{ width: `${fill(p, time)}%` }} />
                                </span>
                            ))}
                        </div>
                        <em className="vp-knob" style={{ left: `${share}%` }} aria-hidden="true" />
                        <input
                            type="range"
                            min="0"
                            max={Math.floor(length) || 0}
                            step="1"
                            value={Math.floor(time)}
                            aria-label={t.timeline}
                            aria-valuetext={`${clock(time)} / ${clock(length)}`}
                            onChange={(e) => seek(Number(e.target.value))}
                            onKeyDown={(e) => {
                                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                                    e.preventDefault();
                                    skip(e.key === 'ArrowLeft' ? -SKIP : SKIP);
                                }
                            }}
                        />
                        {hover && length > 0 && (
                            <span className="vp-tip" style={{ left: `${hover.share * 100}%`, transform: `translateX(-${hover.share * 100}%)` }}>
                                {chapterAt(hover.at)?.label && <em>{chapterAt(hover.at).label}</em>}
                                {clock(hover.at)}
                            </span>
                        )}
                    </div>

                    <div className="vp-row">
                        <div className="vp-pill">
                        <Btn icon={playing ? 'pause' : 'play'} className="vp-play" label={playing ? t.pause : t.playBtn} hint="K" onClick={toggle} />
                        <span className="vp-volume vp-wide">
                            <Btn icon={prefs.muted || !prefs.volume ? 'muted' : 'sound'} label={prefs.muted ? t.unmute : t.mute} hint="M"
                                onClick={() => change({ muted: !prefs.muted })} />
                            <input type="range" min="0" max="1" step="0.05" aria-label={t.volume}
                                value={prefs.muted ? 0 : prefs.volume}
                                onChange={(e) => change({ volume: Number(e.target.value), muted: false })} />
                        </span>
                        <span className="vp-time">{clock(time)} / {clock(length)}</span>
                        <span className="vp-chapter">{chapter?.label}</span>
                        </div>

                        <div className="vp-pill">
                        <Btn icon="captions" className="vp-cc" label={t.captions} hint="C" aria-pressed={prefs.captions}
                            onClick={() => change({ captions: !prefs.captions })} />
                        <Btn icon="gear" className="vp-gear" label={t.settings} aria-expanded={menu} onClick={() => setMenu(!menu)}>
                            {prefs.rate !== 1 && <small>{prefs.rate}×</small>}
                        </Btn>
                        <Btn icon="wide" className="vp-theater" label={t.theater} aria-pressed={wide} onClick={onWide} />
                        <Btn icon={full ? 'shrink' : 'full'} label={full ? t.exitFullscreen : t.fullscreen} hint="F" onClick={fullscreen} />
                        </div>
                    </div>
                </div>
            </div>

                {menu && (
                    <div className="vp-menu" role="menu" dir={dir}>
                        <p>{t.speed}</p>
                        <div className="vp-speeds" dir="ltr">{SPEEDS.map((s) => option('rate', s, `${s}×`))}</div>
                        <p>{t.captionSize}</p>
                        <div>{SIZES.map((s) => option('size', s, t[s]))}</div>
                        <p>{t.captionPlace}</p>
                        <div>{option('place', 'video', t.onVideo)}{option('place', 'below', t.underVideo)}</div>
                        {document.pictureInPictureEnabled && (
                            <button type="button" role="menuitem" className="vp-mini" onClick={() => { setMenu(false); miniPlayer(); }}>
                                <Glyph name="mini" size={20} /> {t.miniPlayer}
                            </button>
                        )}
                    </div>
                )}
            </div>

            {prefs.captions && prefs.place === 'below' && (
                <div className="vp-under" aria-live="off"><span>{caption}</span></div>
            )}
        </div>
    );
}
