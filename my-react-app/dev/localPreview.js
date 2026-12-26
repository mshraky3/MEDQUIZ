// Local preview only. Active when SQB_VIDEO_DIR points at the private video folder:
//   - serves the videos, captions and posters from that folder (nothing is copied into the repo)
//   - answers the app's API calls with sample data, so no real server or database is touched
//   - signs in a sample student (add ?plan=guest to see the public pages signed out,
//     ?plan=free to see the locked look, ?plan=paid to go back,
//     ?track=nursing, dental, public_health or radiology for the other students; ?track=medical goes back)
// Never part of a build: the plugin only hooks the dev server.
import fs from 'node:fs';
import path from 'node:path';

const PART = /^\/(SMLE|SNLE|SDLE|SPHLE|SRTLE)\/([a-z0-9-]+(?:\/v4)?)\/out\/([A-Za-z0-9-]+)\.(mp4|vtt|jpg)$/;
const TYPES = { mp4: 'video/mp4', vtt: 'text/vtt; charset=utf-8', jpg: 'image/jpeg' };
const LABELS = { title: 'Start', cue: 'How the exam asks', trap: 'Traps', outro: 'Before you answer' };

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const norm = (text) => String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '');

function lessonFiles(root) {
    const out = [];
    for (const exam of ['SMLE', 'SNLE', 'SDLE', 'SPHLE', 'SRTLE']) {
        const examDir = path.join(root, exam);
        if (!fs.existsSync(examDir)) continue;
        for (const folder of fs.readdirSync(examDir)) {
            const top = path.join(examDir, folder);
            if (folder.startsWith('_') || !fs.statSync(top).isDirectory()) continue;
            const parts = (at) => fs.readdirSync(at).filter((file) => /^lesson(-p\d+)?\.json$/.test(file));
            // SPHLE lessons were only ever written in the v4 look, one folder down.
            const v4 = !parts(top).length && fs.existsSync(path.join(top, 'v4'));
            const dir = v4 ? path.join(top, 'v4') : top;
            for (const file of parts(dir)) out.push({ exam, folder: v4 ? `${folder}/v4` : folder, dir, file });
        }
    }
    return out;
}

function describe({ exam, folder, dir, file }) {
    const data = readJson(path.join(dir, file));
    const part = data.part || 1;
    const id = `${data.exam}-${data.lesson}${data.parts > 1 ? `-p${part}` : ''}`;
    const out = path.join(dir, 'out', id);
    const report = fs.existsSync(`${out}-report.txt`) ? fs.readFileSync(`${out}-report.txt`, 'utf8') : '';
    const length = /length ([\d.]+)s/.exec(report);
    const info = !length && fs.existsSync(`${out}-info.json`) ? readJson(`${out}-info.json`) : null;
    const title = data.scenes.find((s) => s.type === 'title') || {};
    return {
        data,
        out,
        entry: {
            id,
            exam,
            folder,
            lesson: data.lesson,
            part,
            title: data.title,
            sub: title.sub || data.scenes.find((s) => s.heading && !/in the exam$|^what goes wrong$/i.test(s.heading))?.heading || '',
            ready: fs.existsSync(`${out}.mp4`),
            seconds: Math.round(Number(length ? length[1] : info?.seconds || 0)),
            questions: data.scenes.filter((s) => s.type === 'question').length,
        },
    };
}

/** Caption cues as [{ start, text }], used to find where each scene begins. */
function cues(file) {
    if (!fs.existsSync(file)) return [];
    return fs.readFileSync(file, 'utf8').split(/\r?\n\r?\n/).map((block) => {
        const lines = block.split(/\r?\n/);
        const at = lines.findIndex((l) => l.includes('-->'));
        if (at < 0) return null;
        const [h, m, s] = lines[at].split('-->')[0].trim().split(':').map(Number);
        return { start: h * 3600 + m * 60 + s, text: norm(lines.slice(at + 1).join(' ')) };
    }).filter(Boolean);
}

// Reading every lesson takes many seconds, so it is done once per server.
let all;
const lessons = (root) => (all ||= lessonFiles(root).map(describe));

function detail(root, id) {
    const hit = lessons(root).find((d) => d.entry.id === id);
    if (!hit) return null;
    const { data, out, entry } = hit;
    const list = cues(`${out}.vtt`);
    let from = 0;
    const chapters = [];
    for (const scene of data.scenes) {
        const said = norm(scene.say || scene.items?.[0]?.say).slice(0, 18);
        const at = said ? list.findIndex((c, i) => i >= from && (c.text.startsWith(said) || said.startsWith(c.text.slice(0, 18)))) : -1;
        if (at < 0) continue;
        from = at + 1;
        chapters.push({ at: Math.floor(list[at].start), label: LABELS[scene.type] || scene.heading || 'Next' });
    }
    const items = (type) => data.scenes.filter((s) => s.type === type).flatMap((s) => s.items || []);
    return {
        ...entry,
        chapters,
        clues: items('cue').map(({ clue, answer }) => ({ clue, answer })),
        traps: items('trap').map(({ wrong, right }) => ({ wrong, right })),
        quiz: data.scenes.filter((s) => s.type === 'question').map((s) => ({
            stem: s.question, options: s.options, answer: s.answer, clues: s.clues || [], why: s.why || [],
        })),
    };
}

const SAMPLE_PH = {
    topics: [
        { question_type: 'epidemiology', total_answered: 48, accuracy: 62, total_correct: 30 },
        { question_type: 'biostatistics', total_answered: 33, accuracy: 55, total_correct: 18 },
        { question_type: 'public health fundamentals', total_answered: 21, accuracy: 76, total_correct: 16 },
    ],
    questionsByType: {
        'biological and life sciences': 310, 'public health fundamentals': 420, biostatistics: 280,
        'environmental and occupational health': 350, epidemiology: 510, 'health policy and management': 390,
        'social and behavioral health': 300,
    },
};

const sample = (names) => ({
    topics: names.slice(0, 3).map((question_type, i) => ({ question_type, total_answered: 48 - i * 13, accuracy: 62 + i * 6, total_correct: Math.round((48 - i * 13) * (62 + i * 6) / 100) })),
    questionsByType: Object.fromEntries(names.map((name, i) => [name, 300 + i * 40])),
});
const SAMPLES = {
    public_health: SAMPLE_PH,
    nursing: sample(['nursing fundamentals', 'medical surgical nursing', 'maternal and newborn nursing', 'pediatric nursing',
        'mental health nursing', 'nursing pharmacology']),
    dental: sample(['endodontics', 'restorative dentistry', 'dental materials', 'periodontics', 'implant dentistry',
        'fixed prosthodontics', 'removable prosthodontics', 'orthodontics', 'pediatric dentistry', 'oral surgery',
        'oral medicine and radiology', 'medical dentistry', 'professionalism and infection control']),
    radiology: sample(['radiology professional practice', 'radiation health and safety', 'imaging equipment operation',
        'imaging protocol management']),
};

/** Sample numbers for the signed-in screens. They are invented, for layout only. */
function sampleApi(url, track) {
    if (url.startsWith('/api/public/stats')) {
        return { success: true, questionsTotal: 18639, summaryDecks: 41, questionsAnsweredThisMonth: 14303, contentUpdatedAt: '2026-12-23' };
    }
    const own = SAMPLES[track];
    if (own && url.startsWith('/topic-analysis/')) return own.topics;
    if (own && url.startsWith('/api/track-content-status')) {
        const progressByType = Object.fromEntries(Object.keys(own.questionsByType).map((name, i) => [name, Math.max(0, 34 - i * 9)]));
        return { track, hasQuestions: true, hasSummaries: true, selectableSources: [], questionsByType: own.questionsByType, progressByType };
    }
    if (url.startsWith('/user-analysis/')) return { total_quizzes: 6, total_questions_answered: 118, total_correct_answers: 75, avg_accuracy: 64, total_duration: 5400, avg_duration: 900 };
    if (url.startsWith('/topic-analysis/')) {
        return [
            { question_type: 'obstetrics and gynecology', total_answered: 52, accuracy: 61, total_correct: 32 },
            { question_type: 'pediatric', total_answered: 40, accuracy: 70, total_correct: 28 },
            { question_type: 'medicine', total_answered: 26, accuracy: 58, total_correct: 15 },
        ];
    }
    if (url.startsWith('/api/track-content-status')) {
        return {
            track: 'medical', hasQuestions: true, hasSummaries: true, selectableSources: [
                { key: 'MedicalDecemberRecall', total: 2680, completedPct: 4, priority: 1 }, { key: 'MedicalNovemberRecall', total: 1500, completedPct: 38, priority: 2 },
                { key: 'MedicalOctoberRecall', total: 1100, completedPct: 100, priority: 3 }, { key: 'MedicalSeptemberRecall', total: 900, completedPct: 0, priority: 4 },
                { key: 'MedicalMonthlyRecall', total: 3200, completedPct: 12, priority: 5 },
            ],
            progressByType: { pediatric: 12, 'obstetrics and gynecology': 27, medicine: 3, surgery: 0 },
            questionsByType: { pediatric: 2400, 'obstetrics and gynecology': 1900, medicine: 3800, surgery: 1800 },
        };
    }
    if (url.startsWith('/quiz-sessions/progress/')) {
        const typeBreakdown = { pediatric: { answered: 290, total: 2400 }, 'obstetrics and gynecology': { answered: 510, total: 1900 }, medicine: { answered: 110, total: 3800 }, surgery: { answered: 0, total: 1800 } };
        return { totalQuestions: 9900, answeredQuestions: 910, typeBreakdown, sourceBreakdown: { MedicalDecemberRecall: { answered: 107, total: 2680 } } };
    }
    if (url.startsWith('/user-streaks/')) return { current_streak: 4, longest_streak: 9 };
    if (url.startsWith('/wrong-questions/')) {
        const q = (n, question_type, question_text, correct_option) => ({
            question_id: n, question_type, question_text, correct_option, option1: correct_option, option2: 'Observation', option3: 'CT scan', option4: 'Discharge home',
            selected_option: 'Observation', source: 'dec_2026', explanation: '', attempted_at: '2026-12-20T10:00:00Z',
        });
        const rows = [
            q(1, 'medicine', 'A 60-year-old with exertional syncope has an ejection systolic murmur radiating to the carotids. Diagnosis?', 'Aortic stenosis'),
            q(2, 'medicine', 'A mid-diastolic rumbling murmur with an opening snap at the apex. Diagnosis?', 'Mitral stenosis'),
            q(3, 'medicine', 'A pansystolic murmur at the apex radiating to the axilla. Diagnosis?', 'Mitral regurgitation'),
            q(4, 'surgery', 'Right iliac fossa pain with rebound tenderness and fever. Next step?', 'Appendectomy'),
        ];
        return { wrongQuestions: rows, total: 43, byType: { medicine: 30, surgery: 13 }, limit: 50, offset: 0 };
    }
    return {};
}

export default function localPreview(root) {
    return {
        name: 'sqb-local-preview',
        apply: 'serve',
        transformIndexHtml() {
            return [{
                tag: 'script',
                injectTo: 'head-prepend',
                children: `(function(){var q=new URLSearchParams(location.search).get('plan');
if(q)localStorage.setItem('previewPlan',q);
var plan=localStorage.getItem('previewPlan');
if(plan==='guest'){localStorage.removeItem('user');localStorage.removeItem('sessionToken');return;}
var free=plan==='free';
var w=new URLSearchParams(location.search).get('track');
if(w)localStorage.setItem('previewTrack',w);
var track=localStorage.getItem('previewTrack')||'medical';
document.cookie='previewTrack='+encodeURIComponent(track)+';path=/';
localStorage.setItem('user',JSON.stringify({id:1,username:'preview',track:track,accessAllowed:!free}));
localStorage.setItem('sessionToken','local-preview');})();`,
            }];
        },
        configureServer(server) {
            const send = (res, body) => {
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify(body));
            };
            server.middlewares.use('/mock-api', (req, res) => send(res, sampleApi(req.url, /previewTrack=(\w+)/.exec(req.headers.cookie || '')?.[1])));
            server.middlewares.use('/local-videos', (req, res) => {
                const url = decodeURIComponent(req.url.split('?')[0]);
                if (url === '/catalog.json') {
                    return send(res, lessons(root).map((d) => d.entry));
                }
                const one = /^\/video\/([A-Za-z0-9-]+)\.json$/.exec(url);
                if (one) {
                    const body = detail(root, one[1]);
                    if (!body) res.statusCode = 404;
                    return send(res, body || {});
                }
                const match = PART.exec(url);
                const file = match && path.join(root, match[1], match[2], 'out', `${match[3]}.${match[4]}`);
                if (!file || !fs.existsSync(file)) {
                    res.statusCode = 404;
                    return res.end();
                }
                const { size } = fs.statSync(file);
                const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
                res.setHeader('Content-Type', TYPES[match[4]]);
                res.setHeader('Accept-Ranges', 'bytes');
                if (!range) {
                    res.setHeader('Content-Length', size);
                    return fs.createReadStream(file).pipe(res);
                }
                const start = Number(range[1] || 0);
                const end = Math.min(range[2] ? Number(range[2]) : size - 1, size - 1);
                res.statusCode = 206;
                res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
                res.setHeader('Content-Length', end - start + 1);
                return fs.createReadStream(file, { start, end }).pipe(res);
            });
        },
    };
}
