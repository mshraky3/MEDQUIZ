// Subtitles: read the lesson's .vtt once and use it twice, for the lines on the
// player and for the transcript under it.
import { useEffect, useState } from 'react';
import { reportIssue } from '../../utils/errorTracking.js';

const seconds = (stamp) => stamp.trim().split(':').reduce((total, part) => total * 60 + Number(part.replace(',', '.')), 0);

export const parseVtt = (text) => text.split(/\r?\n\r?\n/).map((block) => {
    const lines = block.split(/\r?\n/);
    const at = lines.findIndex((l) => l.includes('-->'));
    if (at < 0) return null;
    const [start, end] = lines[at].split('-->');
    const words = lines.slice(at + 1).join(' ').replace(/<[^>]+>/g, '').trim();
    return words ? { start: seconds(start), end: seconds(end.trim().split(/\s+/)[0]), text: words } : null;
}).filter(Boolean);

const LIMIT = 90;

/** A long cue would cover the slide, so show it a sentence at a time. */
export const shortCues = (cues) => cues.flatMap((cue) => {
    if (cue.text.length <= LIMIT) return [cue];
    // Split after punctuation. No regex lookbehind: Safari before 16.4 cannot even parse it.
    const pieces = cue.text.match(/\S.*?(?:[.!?;:,](?=\s)|$)/g)
        .flatMap((p) => (p.length <= LIMIT ? [p] : p.match(new RegExp(`.{1,${LIMIT}}(\\s|$)|\\S+`, 'g'))));
    const lines = pieces.reduce((out, piece) => {
        const last = out[out.length - 1];
        if (last && last.length + piece.length < LIMIT) out[out.length - 1] = `${last} ${piece.trim()}`;
        else out.push(piece.trim());
        return out;
    }, []);
    const total = lines.reduce((n, l) => n + l.length, 0);
    let from = cue.start;
    return lines.map((text) => {
        const end = from + ((cue.end - cue.start) * text.length) / total;
        const line = { start: from, end, text };
        from = end;
        return line;
    });
});

/** The index of the line being said, or of the last one said. */
export const cueAt = (cues, time) => {
    let found = -1;
    for (let i = 0; i < cues.length && cues[i].start <= time + 0.05; i += 1) found = i;
    return found;
};

export function useCues(url) {
    const [cues, setCues] = useState([]);

    useEffect(() => {
        let alive = true;
        setCues([]);
        if (url) {
            fetch(url)
                .then((res) => (res.ok ? res.text() : Promise.reject(new Error(String(res.status)))))
                .then((text) => {
                    if (!alive) return;
                    const lines = parseVtt(text);
                    setCues(lines);
                    if (!lines.length) reportIssue('CAPTIONS_ERROR', 'The captions file has no lines');
                })
                .catch(() => {
                    if (alive) reportIssue('CAPTIONS_ERROR', 'The captions could not be loaded');
                });
        }
        return () => { alive = false; };
    }, [url]);

    return cues;
}
