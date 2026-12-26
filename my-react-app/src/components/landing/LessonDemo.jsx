import React, { useEffect, useRef, useState } from 'react';
import { LocaleLink as Link } from '../../i18n';
import { safeTrack } from '../../utils/analytics.js';
import PlayMark from './PlayMark.jsx';

/**
 * A small, working copy of one video lesson, drawn in code: the three things
 * every lesson does (how the exam asks, the traps, a question to answer). It
 * uses the look of the real videos: navy around the picture, marker yellow for
 * the exam's own words, green and red for right and wrong only.
 *
 * The lesson text is study content, so it stays English and left-to-right in
 * both site languages. The question is shortened from one already public at
 * /questions (id 25593).
 */
const STEM = [
    ['A 52-year-old heavy smoker with '], ['hypertension', true], [' has '], ['sudden, severe chest pain', true],
    [' that '], ['radiates to his back', true], ['. Within minutes he loses consciousness. BP is 85/56 mmHg. What is the most likely diagnosis?'],
];
const OPTIONS = [
    { key: 'A', text: 'Vasovagal attack', why: 'No severe chest pain' },
    { key: 'B', text: 'Pulmonary embolism', why: 'Breathless, low oxygen' },
    { key: 'C', text: 'Tear in the aortic intima', why: 'Sudden pain to the back', right: true },
    { key: 'D', text: 'Acute myocardial infarction', why: 'Goes to the arm or jaw' },
];
const CLUES = [
    ['Sudden pain that goes to the back', 'Aortic dissection'],
    ['Stable: which scan?', 'CT angiography'],
    ['Unstable: which scan?', 'Bedside echo'],
    ['Ascending aorta is torn', 'Emergency surgery'],
];
const TRAPS = [
    ['Chest pain, so give a thrombolytic', 'Never in dissection'],
    ['Lower the pressure with a vasodilator first', 'Beta-blocker first'],
    ['A normal ECG rules it out', 'Image the aorta'],
];
const SCENES = ['clues', 'traps', 'question'];

const LessonDemo = ({ t, showCta, onCta }) => {
    const [scene, setScene] = useState('question');
    const [chosen, setChosen] = useState(null);
    const picked = OPTIONS.find((o) => o.key === chosen);
    const answered = scene === 'question' && picked;

    // When it comes into view, the clue words light up one by one, the way the
    // lessons teach them. Once; the answer stays the visitor's to give.
    const [live, setLive] = useState(false);
    const box = useRef(null);
    useEffect(() => {
        if (typeof IntersectionObserver === 'undefined') { setLive(true); return undefined; }
        const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setLive(true); io.disconnect(); } }, { threshold: 0.5 });
        io.observe(box.current);
        return () => io.disconnect();
    }, []);

    const choose = (option) => {
        if (chosen) return;
        setChosen(option.key);
        safeTrack('landing_demo_answer', { correct: Boolean(option.right) });
    };

    return (
        <figure className="ld" ref={box} aria-label={t.look}>
            <div className="ld-top">
                <span className="ld-label"><PlayMark />{t.label}</span>
                <span className="ld-exam" dir="ltr">SMLE: Pericardium and Aorta</span>
            </div>

            <div className="ld-slide" dir="ltr" lang="en">
                {scene === 'clues' && (
                    <>
                        <p className="ld-title">How the exam asks this</p>
                        <ul className="ld-rows">
                            {CLUES.map(([clue, answer]) => (
                                <li key={clue} className="ld-clue"><span><mark>{clue}</mark></span><strong>{answer}</strong></li>
                            ))}
                        </ul>
                    </>
                )}
                {scene === 'traps' && (
                    <>
                        <p className="ld-title">Where students lose the mark</p>
                        <ul className="ld-rows">
                            {TRAPS.map(([wrong, right]) => (
                                <li key={wrong} className="ld-trap">
                                    <span className="ld-bad"><i aria-hidden="true">✗</i><s>{wrong}</s></span>
                                    <span className="ld-ok"><i aria-hidden="true">✓</i>{right}</span>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
                {scene === 'question' && (
                    <div className={picked ? 'ld-q is-answered' : live ? 'ld-q is-live' : 'ld-q'}>
                        <p className="ld-stem">
                            {STEM.map(([text, clue]) => (clue ? <mark key={text}>{text}</mark> : <span key={text}>{text}</span>))}
                        </p>
                        <div className="ld-options">
                            {OPTIONS.map((o) => (
                                <button
                                    key={o.key}
                                    type="button"
                                    className={`ld-option${picked ? (o.right ? ' is-right' : o === picked ? ' is-wrong' : ' is-other') : ''}`}
                                    aria-pressed={chosen === o.key}
                                    aria-disabled={Boolean(picked)}
                                    onClick={() => choose(o)}
                                >
                                    <b>{picked && o.right ? '✓' : picked === o ? '✗' : o.key}</b>
                                    <span>{o.text}</span>
                                    {picked && <small>{o.why}</small>}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div className="ld-scenes">
                {SCENES.map((key) => (
                    <button key={key} type="button" aria-pressed={scene === key} onClick={() => setScene(key)}>
                        {t.scenes[key]}
                    </button>
                ))}
            </div>

            <figcaption className="ld-say">
                <p aria-live="polite">{answered ? (picked.right ? t.right : t.wrong) : scene === 'question' ? t.ask : t.look}</p>
                {answered && (
                    <span className="ld-after">
                        {showCta && <Link to="/signup" className="btn ld-cta" onClick={() => onCta('hero_demo')}>{t.cta}</Link>}
                        <button type="button" className="ld-again" onClick={() => setChosen(null)}>{t.again}</button>
                    </span>
                )}
            </figcaption>
        </figure>
    );
};

export default LessonDemo;
