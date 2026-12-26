// The one thing to do next: a lesson to watch, read and answer. The first card
// of the study page and of the report, so both say "what now" the same way.
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import { useCopy, useLang } from '../../i18n';
import studyCopy from './studyCopy.js';
import './NextStep.css';

const ICONS = { video: 'play', summary: 'book-open', questions: 'clipboard' };
const Play = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 4.6v14.8L19.5 12z" /></svg>;

/**
 * steps: [{ kind: 'video' | 'summary' | 'questions', title, note, go, to, onClick, done, locked }].
 * The first one not done is the white one, with the filled button.
 */
export default function NextStep({ kicker, title, note, steps }) {
    const t = useCopy(studyCopy);
    const { dir } = useLang();
    const first = steps.find((s) => !s.done) || steps[0];
    return (
        <section className="ns">
            <p className="ns-kick">{kicker}</p>
            <h2 className="ns-title"><bdi dir="ltr">{title}</bdi></h2>
            {note && <p className="ns-note">{note}</p>}
            <div className="ns-steps">
                {steps.map((s) => {
                    const body = (
                        <>
                            <span className="ns-head">
                                <span className="ns-ico" aria-hidden="true">
                                    {s.locked ? <Icon name="lock" size={19} /> : s.done ? <Icon name="check" size={20} /> : ICONS[s.kind] === 'play' ? <Play /> : <Icon name={ICONS[s.kind]} size={20} />}
                                </span>
                                <strong>{s.title}</strong>
                            </span>
                            {s.note && <span className="ns-sub">{s.note}</span>}
                            <span className="ns-go"><span>{s.go || t.go[s.kind]}</span><Icon name={dir === 'rtl' ? 'chevron-left' : 'chevron-right'} size={17} aria-hidden="true" /></span>
                        </>
                    );
                    const cls = `ns-step${s === first ? ' is-first' : ''}${s.done ? ' is-done' : ''}`;
                    return s.to
                        ? <Link key={s.kind} className={cls} to={s.to}>{body}</Link>
                        : <button key={s.kind} type="button" className={cls} onClick={s.onClick}>{body}</button>;
                })}
            </div>
        </section>
    );
}
