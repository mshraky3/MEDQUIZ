// The lesson player: skip 10 seconds, subtitles, speed, chapters on the timeline,
// keyboard shortcuts, double-tap to skip on phones, full screen and mini player.
// The bar stays left-to-right in Arabic too: media controls are not mirrored.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { safeGetItem, safeSetItem } from '../../utils/safeStorage.js';
import { cueAt, shortCues } from './captions.js';
import { clock } from './videoData.js';
import { reportIssue } from '../../utils/errorTracking.js';
import './VideoPlayer.css';

export const SKIP = 10;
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

const SHAPES = {
    play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
    pause: <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none" />,
    back: <><path d="M5.6 7.6A8 8 0 1 1 4 12.5" /><path d="M5.2 3.6v4.3h4.3" /><text x="12.2" y="15.6">10</text></>,
    forward: <><path d="M18.4 7.6A8 8 0 1 0 20 12.5" /><path d="M18.8 3.6v4.3h-4.3" /><text x="11.8" y="15.6">10</text></>,
    sound: <><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></>,
    muted: <><path d="M4 9v6h4l5 4V5L8 9z" /><path d="m16.5 9.5 5 5m0-5-5 5" /></>,
    captions: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M10.5 10.2a2.4 2.4 0 1 0 0 3.6M17 10.2a2.4 2.4 0 1 0 0 3.6" /></>,
    options: <><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></>,
    wide: <rect x="2.5" y="7" width="19" height="10" rx="2" />,
    mini: <><rect x="3" y="5" width="18" height="14" rx="2" /><rect x="12" y="11.5" width="7" height="5.5" rx="1" fill="currentColor" stroke="none" /></>,
    full: <path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4" />,
    shrink: <path d="M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4" />,
    replay: <><path d="M5.6 7.6A8 8 0 1 1 4 12.5" /><path d="M5.2 3.6v4.3h4.3" /></>,
};

const Glyph = ({ name, size = 22 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {SHAPES[name]}
    </svg>
);

const Btn = ({ icon, label, hint, className = '', children, ...props }) => (
    <button type="button" className={`vp-btn ${className}`} aria-label={label} title={hint ? `${label} (${hint})` : label} {...props}>
        {icon && <Glyph name={icon} />}
        {children}
    </button>
);

export default function VideoPlayer({
    videoRef, src, poster, track, cues, chapters, resumeAt, t,
    onProgress, onQuiz, hasQuiz, next, onNext, wide, onWide,
}) {
    const [prefs, setPrefs] = useState(readPrefs);
    const [playing, setPlaying] = useState(false);
    const [started, setStarted] = useState(false);
    const [ended, setEnded] = useState(false);
    const [waiting, setWaiting] = useState(false);
    const [broken, setBroken] = useState(false);
    const [time, setTime] = useState(0);
    const [length, setLength] = useState(0);
    const [loaded, setLoaded] = useState(0);
    const [menu, setMenu] = useState(null);
    const [idle, setIdle] = useState(false);
    const [full, setFull] = useState(false);
    const [hover, setHover] = useState(null);
    const [flash, setFlash] = useState(null);
    const [resumed, setResumed] = useState(0);
    const box = useRef(null);
    const trackRef = useRef(null);
    const timers = useRef({});
    const pointer = useRef('mouse');
    const lastTap = useRef({ at: 0, side: 0 });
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
        if (el.paused || el.ended) el.play().catch(() => {});
        else el.pause();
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
        setFlash({ by, at: Date.now() });
        later('flash', () => setFlash(null), 600);
        wake();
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
                Escape: menu && (() => setMenu(null)),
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

    // Mouse: click plays, double-click fills the screen. Finger: tap shows the
    // controls, double-tap on the left or right third skips.
    const onStageClick = (e) => {
        if (menu) return setMenu(null);
        if (pointer.current !== 'touch') return toggle();
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const side = x < 0.34 ? -1 : x > 0.66 ? 1 : 0;
        const now = Date.now();
        const double = side && now - lastTap.current.at < 320 && lastTap.current.side === side;
        lastTap.current = { at: now, side };
        if (double) return skip(side * SKIP);
        if (idle) return wake();
        return playing ? setIdle(true) : undefined;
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
    const shown = !playing || !idle || Boolean(menu);
    const share = length ? (time / length) * 100 : 0;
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
                    onDoubleClick={() => pointer.current !== 'touch' && fullscreen()}
                />

                {caption && prefs.place === 'video' && <div className="vp-cap"><span>{caption}</span></div>}
                {!started && length > 0 && <span className="vp-length">{clock(length)}</span>}
                {waiting && !broken && <span className="vp-spin" role="status" aria-label={t.loading} />}
                {flash && (
                    <span key={flash.at} className={`vp-flash ${flash.by < 0 ? 'is-back' : 'is-forward'}`} aria-live="polite">
                        {flash.by < 0 ? '−' : '+'}{Math.abs(flash.by)}s
                    </span>
                )}

                {!started && !broken && (
                    <button type="button" className="vp-big" aria-label={t.playBtn} onClick={toggle}><Glyph name="play" size={34} /></button>
                )}
                {started && !ended && !broken && (
                    <div className="vp-center">
                        <Btn icon="back" label={t.back10} onClick={() => skip(-SKIP)} />
                        <Btn icon={playing ? 'pause' : 'play'} label={playing ? t.pause : t.playBtn} onClick={toggle} />
                        <Btn icon="forward" label={t.forward10} onClick={() => skip(SKIP)} />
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
                            <i className="vp-loaded" style={{ width: `${length ? (loaded / length) * 100 : 0}%` }} />
                            <i className="vp-played" style={{ width: `${share}%` }} />
                            {length > 0 && chapters.slice(1).map((c) => <b key={c.at} style={{ left: `${(c.at / length) * 100}%` }} />)}
                        </div>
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
                        <Btn icon={playing ? 'pause' : 'play'} label={playing ? t.pause : t.playBtn} hint="K" onClick={toggle} />
                        <Btn icon="back" className="vp-wide" label={t.back10} hint="←" onClick={() => skip(-SKIP)} />
                        <Btn icon="forward" className="vp-wide" label={t.forward10} hint="→" onClick={() => skip(SKIP)} />
                        <span className="vp-volume vp-wide">
                            <Btn icon={prefs.muted || !prefs.volume ? 'muted' : 'sound'} label={prefs.muted ? t.unmute : t.mute} hint="M"
                                onClick={() => change({ muted: !prefs.muted })} />
                            <input type="range" min="0" max="1" step="0.05" aria-label={t.volume}
                                value={prefs.muted ? 0 : prefs.volume}
                                onChange={(e) => change({ volume: Number(e.target.value), muted: false })} />
                        </span>
                        <span className="vp-time">{clock(time)} / {clock(length)}</span>
                        <span className="vp-chapter">{chapter?.label}</span>

                        <Btn icon="captions" className="vp-cc" label={t.captions} hint="C" aria-pressed={prefs.captions}
                            onClick={() => change({ captions: !prefs.captions })} />
                        <Btn icon="options" label={t.captionOptions} aria-expanded={menu === 'captions'}
                            onClick={() => setMenu(menu === 'captions' ? null : 'captions')} />
                        <Btn className="vp-rate" label={t.speed} aria-expanded={menu === 'speed'}
                            onClick={() => setMenu(menu === 'speed' ? null : 'speed')}>{prefs.rate}×</Btn>
                        <Btn icon="wide" className="vp-theater" label={t.theater} aria-pressed={wide} onClick={onWide} />
                        {document.pictureInPictureEnabled && <Btn icon="mini" className="vp-wide" label={t.miniPlayer} onClick={miniPlayer} />}
                        <Btn icon={full ? 'shrink' : 'full'} label={full ? t.exitFullscreen : t.fullscreen} hint="F" onClick={fullscreen} />
                    </div>
                </div>
            </div>

                {menu && (
                    <div className="vp-menu" role="menu">
                        {menu === 'speed' ? (
                            <>
                                <p>{t.speed}</p>
                                <div>{SPEEDS.map((s) => option('rate', s, `${s}×`))}</div>
                            </>
                        ) : (
                            <>
                                <p>{t.captions}</p>
                                <div>{option('captions', true, t.on)}{option('captions', false, t.off)}</div>
                                <p>{t.captionSize}</p>
                                <div>{SIZES.map((s) => option('size', s, t[s]))}</div>
                                <p>{t.captionPlace}</p>
                                <div>{option('place', 'video', t.onVideo)}{option('place', 'below', t.underVideo)}</div>
                            </>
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
