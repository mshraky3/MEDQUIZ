// AUTO-COPIED from my-react-app/src/components/videos/videoData.js (the parts with no web code). Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
import { homeOf } from '@/features/summaries/outline';

/** Tracks whose videos are released. The others say "coming soon". */
export const RELEASED = { medical: 'SMLE', nursing: 'SNLE', dental: 'SDLE', public_health: 'SPHLE', radiology: 'SRTLE' };

/** Question type on the server -> the video specialty that goes with it. */
export const VIDEO_SECTION = {
    medicine: 'medicine', surgery: 'surgery', pediatric: 'pediatrics', 'obstetrics and gynecology': 'obgyn',
    'biological and life sciences': 'ph-biological', 'public health fundamentals': 'ph-fundamentals', biostatistics: 'ph-biostatistics',
    'environmental and occupational health': 'ph-environmental', epidemiology: 'ph-epidemiology',
    'health policy and management': 'ph-management', 'social and behavioral health': 'ph-behavioral',
    'nursing fundamentals': 'nursing-fundamentals', 'medical surgical nursing': 'medical-surgical-nursing',
    'maternal and newborn nursing': 'maternal-newborn-nursing', 'pediatric nursing': 'pediatric-nursing',
    'mental health nursing': 'mental-health-nursing', 'nursing pharmacology': 'nursing-pharmacology',
    endodontics: 'endodontics', 'restorative dentistry': 'restorative-dentistry', 'dental materials': 'dental-materials',
    periodontics: 'periodontics', 'implant dentistry': 'implant-dentistry', 'fixed prosthodontics': 'fixed-prosthodontics',
    'removable prosthodontics': 'removable-prosthodontics', orthodontics: 'orthodontics', 'pediatric dentistry': 'pediatric-dentistry',
    'oral surgery': 'oral-surgery', 'oral medicine and radiology': 'oral-medicine-and-radiology',
    'medical dentistry': 'medical-dentistry', 'professionalism and infection control': 'professionalism-and-infection-control',
    'radiology professional practice': 'rad-practice', 'radiation health and safety': 'rad-safety',
    'imaging equipment operation': 'rad-equipment', 'imaging protocol management': 'rad-protocols',
};
export const typeOfSection = (id) => Object.keys(VIDEO_SECTION).find((key) => VIDEO_SECTION[key] === id);

// The same order as the home screen's specialties (each track sorts only its own).
const ORDER = Object.values(VIDEO_SECTION);

/** "Gastroenterology: Bowel Trouble" under its lesson's heading is just "Bowel Trouble". */
const plain = (text) => text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '').replace(/labour/g, 'labor');
const shorten = (name, lesson) => {
    const [head, ...rest] = name.split(':');
    const tail = rest.join(':').trim();
    return tail && plain(head) === plain(lesson) ? tail.charAt(0).toUpperCase() + tail.slice(1) : name;
};

/** Specialties, each with its lessons in study-path order, each with its videos. */
export const arrange = (path, videos, exam) => {
    const byLesson = new Map();
    videos.filter((v) => v.exam === exam).forEach((v) => {
        if (!byLesson.has(v.lesson)) byLesson.set(v.lesson, []);
        byLesson.get(v.lesson).push(v);
    });
    byLesson.forEach((list, lesson) => {
        // Some lessons give every part the same title; the subtitle tells them apart.
        const names = list.map((v) => v.title);
        byLesson.set(lesson, list
            .map((v) => ({ ...v, name: names.indexOf(v.title) === names.lastIndexOf(v.title) ? v.title : v.sub || v.title }))
            .sort((a, b) => a.part - b.part));
    });

    const sections = [];
    path.milestones.forEach((m) => {
        const home = homeOf(m.id) === m.id ? '' : homeOf(m.id);
        const lessons = m.steps
            .filter((s) => byLesson.has(s.id))
            .map((s) => ({
                id: s.id,
                title: home ? `${m.title}: ${s.title}` : s.title,
                free: s.free,
                videos: byLesson.get(s.id).map((v) => ({ ...v, short: shorten(v.name, s.title) })),
            }));
        if (!lessons.length) return;
        const into = sections.find((x) => x.id === (home || m.id));
        if (into) into.lessons.push(...lessons);
        else {
            const main = home ? path.milestones.find((x) => x.id === home) || m : m;
            sections.push({ id: main.id, title: main.title, icon: main.icon, lessons });
        }
    });
    return sections
        .map((x) => ({ ...x, videos: x.lessons.flatMap((l) => l.videos) }))
        .sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
};

export const isDone = (progress, video) => Boolean(progress[video.id]?.done);

/** How much of a video was watched, 0 to 100. */
export const seenShare = (progress, video) => {
    const seen = progress[video.id];
    return seen?.d ? Math.min(100, (seen.t / seen.d) * 100) : 0;
};

/** The first lesson of every specialty is free: the same rule as the study path. */
export const isLocked = (lesson, isSubscriber) => !isSubscriber && !lesson.free;

/**
 * What to put on the "continue" card: the video last left half-way, otherwise
 * the first one not yet finished that this student can open.
 */
export function nextUp(sections, progress, isSubscriber) {
    const open = sections.flatMap((s) => s.lessons
        .filter((l) => !isLocked(l, isSubscriber))
        .flatMap((l) => l.videos.filter((v) => v.ready).map((v) => ({ video: v, lesson: l, section: s }))));
    const started = open
        .filter((x) => progress[x.video.id] && !progress[x.video.id].done)
        .sort((a, b) => progress[b.video.id].at - progress[a.video.id].at);
    return started[0] || open.find((x) => !isDone(progress, x.video)) || null;
}

/** One specialty's video to offer: the next one, else any finished or locked one, else null. */
export function suggestIn(section, progress, isSubscriber) {
    if (!section) return null;
    const next = nextUp([section], progress, isSubscriber);
    if (next) return next;
    const lesson = section.lessons.find((l) => l.videos.some((v) => v.ready));
    return lesson ? { video: lesson.videos.find((v) => v.ready), lesson, section } : null;
}

export const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
