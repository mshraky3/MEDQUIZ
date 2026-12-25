// Everything said in the video, as text: tap a line to jump there.
import React, { useEffect, useRef } from 'react';
import { cueAt } from './captions.js';
import { clock } from './videoData.js';

export default function Transcript({ cues, time, onJump, t }) {
    const list = useRef(null);
    const current = time > 0 ? cueAt(cues, time) : -1;

    // Keep the spoken line in view inside the list, without moving the page.
    useEffect(() => {
        const box = list.current;
        const row = box?.children[current];
        if (row) box.scrollTo({ top: row.offsetTop - box.clientHeight / 3, behavior: 'smooth' });
    }, [current]);

    if (!cues.length) return <p className="vx-note">{t.empty}</p>;
    return (
        <ol className="vx-script" ref={list} dir="ltr">
            {cues.map((c, i) => (
                <li key={c.start}>
                    <button type="button" aria-current={i === current} onClick={() => onJump(c.start)}>
                        <b>{clock(c.start)}</b>
                        <span>{c.text}</span>
                    </button>
                </li>
            ))}
        </ol>
    );
}
