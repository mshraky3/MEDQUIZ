// AUTO-COPIED from my-react-app/src/components/summaries/outline/index.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// The study path as a list: specialties, their lessons, no lesson text. The text
// of one specialty is fetched when one of its lessons is opened (loadLesson).
// The data files are generated: see scripts/buildOutline.mjs.
import { normalizeTrack } from '@/lib/tracks';
import SECTIONS from './data/sections.js';

const OUTLINES = {
    medical: () => import('./data/medical.js'),
    nursing: () => import('./data/nursing.js'),
    dental: () => import('./data/dental.js'),
    public_health: () => import('./data/public_health.js'),
    radiology: () => import('./data/radiology.js'),
};
const TERMS = {
    medical: () => import('./data/medical.terms.js'),
    nursing: () => import('./data/nursing.terms.js'),
    dental: () => import('./data/dental.terms.js'),
    public_health: () => import('./data/public_health.terms.js'),
    radiology: () => import('./data/radiology.terms.js'),
};

// One download each. A failed one is forgotten, so trying again works.
const cache = new Map();
const once = (key, load) => {
    if (!cache.has(key)) cache.set(key, load().catch((err) => { cache.delete(key); throw err; }));
    return cache.get(key);
};

// The study path also has a section for each branch of medicine (Cardiology,
// Nephrology...). The exam has four specialties, so those belong to Medicine.
const HOME_OF = {
    cardiology: 'medicine', pulmonology: 'medicine', nephrology: 'medicine', neurology: 'medicine',
    gastroenterology: 'medicine', hematology: 'medicine', 'endocrinology-infectious': 'medicine', rheumatology: 'medicine',
};
export const homeOf = (milestoneId) => HOME_OF[milestoneId] || milestoneId;

/**
 * { specialty: its lesson ids } to match questions with. Medicine's own section
 * is eight overviews of the branches that follow it, so a valve question fits
 * "Cardiology" and "Valves" alike: only the detailed lessons are used.
 */
export const matchable = ({ milestones }) => {
    const all = {};
    milestones.forEach((m) => {
        const home = homeOf(m.id);
        if (home === m.id && milestones.some((x) => x !== m && homeOf(x.id) === home)) return;
        (all[home] ||= []).push(...m.steps.map((s) => s.id));
    });
    return all;
};

/** The first lesson of every specialty is free, the rest belong to the subscription. */
export const isStepUnlocked = (step, isSubscriber) => Boolean(isSubscriber) || Boolean(step?.free);

/** { milestones: [{ id, title, icon, goal, steps }], steps, stepById } */
export const loadOutline = (track) => {
    const key = normalizeTrack(track);
    return once(`outline:${key}`, async () => {
        const { default: data } = await OUTLINES[key]();
        const milestones = data.map((m) => ({
            ...m,
            steps: m.steps.map((s, i) => ({ ...s, free: i === 0, milestoneId: m.id })),
        }));
        const steps = milestones.flatMap((m) => m.steps);
        return { milestones, steps, stepById: Object.fromEntries(steps.map((s) => [s.id, s])) };
    });
};

/** { lessonId: { word: weight } }, for matchLesson. */
export const loadTerms = (track) => {
    const key = normalizeTrack(track);
    return once(`terms:${key}`, async () => {
        const { default: data } = await TERMS[key]();
        return Object.fromEntries(Object.entries(data).map(([id, text]) => {
            const parts = text.split(' ');
            const own = {};
            for (let i = 0; i < parts.length; i += 2) own[parts[i]] = Number(parts[i + 1]);
            return [id, own];
        }));
    });
};

/** One specialty in full: { id, title, icon, accent, subtopics: [{ id, title, summaryHtml, questions }] } */
export const loadSection = (id) => (SECTIONS[id]
    ? once(`section:${id}`, () => SECTIONS[id]().then((m) => m.default))
    : Promise.reject(new Error(`no section ${id}`)));

/** A few questions spread over a specialty: its first, middle and last lessons. */
export const checkQuestions = (section, wanted = 3) => {
    const pool = section.subtopics.filter((t) => t.questions?.length);
    const count = Math.min(wanted, pool.length);
    return Array.from({ length: count }, (_, i) => {
        const t = pool[Math.round((i * (pool.length - 1)) / Math.max(1, count - 1))];
        return { ...t.questions[0], fromTitle: t.title.replace(/^\s*\d+\s*[—–-]\s*/, '').trim() };
    });
};
