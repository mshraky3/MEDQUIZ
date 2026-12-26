import React, { useEffect, useRef, useState } from 'react';
import Icon from '../common/Icon.jsx';
import PlayMark from './PlayMark.jsx';
import useScrollReveal from './useScrollReveal.jsx';
import { LocaleLink as Link, formatNumber } from '../../i18n';

/**
 * The moving parts of the landing page, all drawn in code. Every animation
 * here ends: nothing loops, so the page can go idle (see the LCP note in
 * docs/DESIGN_MAP.md), and reduced motion gets the finished picture.
 */

const prefersStill = () => typeof window === 'undefined'
    || Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/** A heart trace that draws itself once. */
export const Ecg = () => (
    <svg className="lx-ecg" viewBox="0 0 1200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path
            pathLength="1"
            d="M0 70H190l14-9 14 9H250l12 8 16-68 18 96 14-36H360q22-26 44 0H560l14-9 14 9H620l12 8 16-68 18 96 14-36H730q22-26 44 0H930l14-9 14 9H990l12 8 16-68 18 96 14-36H1200"
        />
    </svg>
);

/**
 * The hero's right-hand side. On a computer the pieces shift a little with the
 * pointer; on touch screens and with reduced motion they stay put.
 */
export const HeroStage = ({ children }) => {
    const ref = useRef(null);
    const onMove = (event) => {
        const node = ref.current;
        if (!node || event.pointerType !== 'mouse' || prefersStill()) return;
        const box = node.getBoundingClientRect();
        node.style.setProperty('--px', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
        node.style.setProperty('--py', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
    };
    const onLeave = () => {
        ref.current?.style.setProperty('--px', '0');
        ref.current?.style.setProperty('--py', '0');
    };
    return (
        <div className="lx-stage" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
            {children}
        </div>
    );
};

/** A number that counts up once, when it first comes into view. */
export const CountUp = ({ value, lang }) => {
    const [ref, visible] = useScrollReveal(0.4);
    const [shown, setShown] = useState(() => (prefersStill() ? value : 0));

    useEffect(() => {
        if (!visible) return undefined;
        if (prefersStill()) {
            setShown(value);
            return undefined;
        }
        let frame;
        const start = performance.now();
        const step = (now) => {
            const part = Math.min(1, Math.max(0, (now - start) / 900));
            setShown(Math.round(value * (1 - (1 - part) ** 3)));
            if (part < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
        // A tab in the background gets no frames: land on the number anyway.
        const done = setTimeout(() => setShown(value), 1200);
        return () => {
            cancelAnimationFrame(frame);
            clearTimeout(done);
        };
    }, [visible, value]);

    return <span ref={ref}>{formatNumber(shown, lang)}</span>;
};

/** Two rows of specialty names that slide past each other as the page scrolls. */
export const TopicMarquee = ({ exams }) => (
    <div className="lx-marquee" aria-hidden="true">
        {[exams.slice(0, 2), exams.slice(2)].map((row, index) => (
            <div key={row[0].key} className={`lx-marquee-row is-${index}`}>
                {[0, 1].flatMap((copy) => row.flatMap((exam) => exam.specialties.map((sp) => (
                    <span key={`${copy}-${exam.key}-${sp.name}`} data-exam={exam.code}>
                        <Icon name={sp.icon} size={20} />
                        {sp.name}
                    </span>
                ))))}
            </div>
        ))}
    </div>
);

/**
 * Lesson, question, result: three steps, each with a small moving picture of
 * the screen it describes. The analytics figures are an example and say so.
 */
export const HowItWorks = ({ t, topics, lang }) => {
    const [ref, visible] = useScrollReveal(0.2);
    const bars = [82, 64, 47];
    const pictures = [
        <div className="hv hv-video" dir="ltr" key="video">
            <div className="hv-screen">
                <span className="hv-line" />
                <span className="hv-line is-short" />
                <span className="hv-mark" />
                <span className="hv-line is-mid" />
                <span className="hv-play"><PlayMark size={26} /></span>
            </div>
            <div className="hv-bar"><i /></div>
        </div>,
        <div className="hv hv-quiz" dir="ltr" key="quiz">
            {['A', 'B', 'C', 'D'].map((letter) => (
                <div key={letter} className={letter === 'C' ? 'hv-opt is-right' : 'hv-opt'}>
                    <b>{letter}</b>
                    <span />
                    {letter === 'C' && <Icon name="check" size={18} strokeWidth={3} />}
                </div>
            ))}
        </div>,
        <div className="hv hv-result" key="result">
            {bars.map((score, i) => (
                <div key={topics[i]} className="hv-score">
                    <span>{topics[i]}</span>
                    <strong>{formatNumber(score, lang)}%</strong>
                    <i style={{ '--w': `${score}%` }} />
                </div>
            ))}
            <small>{t.example}</small>
        </div>,
    ];

    return (
        <ol ref={ref} className={visible ? 'lx-how is-on' : 'lx-how'}>
            {t.steps.map((step, i) => (
                <li key={step.title}>
                    <div className="hv-frame" aria-hidden="true">{pictures[i]}</div>
                    <h3><b>{formatNumber(i + 1, lang)}</b>{step.title}</h3>
                    <p>{step.desc}</p>
                </li>
            ))}
        </ol>
    );
};

/**
 * The numbers, as four solid tiles. A tile is a link when there is somewhere to
 * go from it. Every figure is counted (the database or videoCounts.js), never typed
 * here; the caller passes a lower bound with `plus` when the count has not arrived.
 */
export const Scoreboard = ({ items, lang }) => (
    <ul className="lx-score">
        {items.map((item) => {
            const body = (
                <>
                    <span className="lx-score-art" aria-hidden="true"><Icon name={item.icon} size={112} strokeWidth={1.4} /></span>
                    <strong><CountUp value={item.value} lang={lang} />{item.plus && '+'}</strong>
                    <b>{item.label}</b>
                    <small>{item.sub}</small>
                </>
            );
            return (
                <li key={item.key} className={`is-${item.key}`}>
                    {item.to
                        ? <Link to={item.to} onClick={item.onClick}>{body}</Link>
                        : <div>{body}</div>}
                </li>
            );
        })}
    </ul>
);
