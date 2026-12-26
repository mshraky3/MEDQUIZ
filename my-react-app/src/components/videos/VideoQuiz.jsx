// The questions from the video, one at a time: tap an option, then see the clue
// in the question and why each option is right or wrong. The score comes last.
import React, { useRef, useState } from 'react';
import Icon from '../common/Icon.jsx';

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const highlight = (stem, clues) => {
    if (!clues.length) return stem;
    const pattern = new RegExp(`(${clues.map(escape).join('|')})`, 'gi');
    return stem.split(pattern).map((piece, i) => (i % 2 ? <mark className="mk" key={i}>{piece}</mark> : piece));
};

/** `after` is what to do next: shown with the score, or alone if there are no questions. */
export default function VideoQuiz({ quiz, t, after }) {
    const [picked, setPicked] = useState({});
    const [at, setAt] = useState(0);
    const top = useRef(null);

    if (!quiz.length) return <div className="vq"><p className="vx-note">{t.empty}</p>{after}</div>;

    const right = quiz.filter((q, i) => picked[i] === q.answer).length;
    const isRight = (i) => picked[i] === quiz[i].answer;

    const go = (to) => {
        setAt(to);
        requestAnimationFrame(() => {
            // Only if the new question starts above the screen.
            if (top.current?.getBoundingClientRect().top < 80) top.current.scrollIntoView({ block: 'start', behavior: 'smooth' });
        });
    };

    const steps = (
        <div className="vq-steps">
            {quiz.map((q, i) => (
                <button
                    type="button"
                    key={q.stem}
                    aria-label={t.question(i + 1, quiz.length)}
                    aria-current={i === at ? 'step' : undefined}
                    className={picked[i] === undefined ? '' : isRight(i) ? 'is-right' : 'is-wrong'}
                    onClick={() => go(i)}
                >
                    {picked[i] === undefined ? i + 1 : <Icon name={isRight(i) ? 'check' : 'x'} size={16} aria-hidden="true" />}
                </button>
            ))}
        </div>
    );

    if (at >= quiz.length) {
        return (
            <div className="vq" ref={top}>
                <div className="vq-score" role="status">
                    <strong>{t.score(right, quiz.length)}</strong>
                    {steps}
                </div>
                {after}
                <button type="button" className="vx-link" onClick={() => { setPicked({}); go(0); }}>
                    <Icon name="refresh" size={16} aria-hidden="true" />{t.again}
                </button>
            </div>
        );
    }

    const q = quiz[at];
    const choice = picked[at];
    const open = choice !== undefined;
    // Answered questions may be out of order: "next" is the first one still blank.
    const blank = quiz.findIndex((_, i) => picked[i] === undefined);

    return (
        <div className="vq" ref={top}>
            <header>
                <span>{t.question(at + 1, quiz.length)}</span>
                {steps}
            </header>
            <p className="vq-stem" dir="ltr">{open ? highlight(q.stem, q.clues) : q.stem}</p>
            <ul dir="ltr">
                {q.options.map((option, n) => {
                    const state = !open ? '' : n === q.answer ? 'is-right' : n === choice ? 'is-wrong' : 'is-other';
                    return (
                        <li key={option}>
                            <button type="button" className={`vq-option ${state}`} disabled={open} onClick={() => setPicked((p) => ({ ...p, [at]: n }))}>
                                <b>
                                    {state === 'is-right' ? <Icon name="check" size={17} aria-hidden="true" />
                                        : state === 'is-wrong' ? <Icon name="x" size={17} aria-hidden="true" />
                                            : String.fromCharCode(65 + n)}
                                </b>
                                <span>
                                    {option}
                                    {open && q.why[n] && <small>{q.why[n]}</small>}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>
            {open && (
                <div className="vq-foot">
                    <strong role="status" className={isRight(at) ? 'is-right' : 'is-wrong'}>{isRight(at) ? t.correct : t.wrong}</strong>
                    <button type="button" className="vx-btn vx-btn--primary" onClick={() => go(blank < 0 ? quiz.length : blank)}>
                        {blank < 0 ? t.seeScore : t.nextQuestion}
                    </button>
                </div>
            )}
        </div>
    );
}
