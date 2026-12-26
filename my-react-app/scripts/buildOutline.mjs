// Builds the light list of lessons the pages read (src/components/summaries/outline/data).
//
// The lessons themselves are up to 1.4 MB per track. The home, the study page and
// the report only need their titles, so those come from here and a lesson's text
// is fetched when it is opened. Run after changing anything in summaries/content
// or summaries/pathMeta.js (outline.test.js fails until you do):
//
//   node scripts/buildOutline.mjs
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadPath } from '../src/components/summaries/pathMeta.js';
import { words } from '../src/components/summaries/outline/match.js';

const src = resolve(dirname(fileURLToPath(import.meta.url)), '../src/components/summaries');
const out = join(src, 'outline/data');
const TRACKS = ['medical', 'nursing', 'dental', 'public_health', 'radiology'];
const TERMS = 60;
const head = '// Made by scripts/buildOutline.mjs. Do not edit here.\n';

const plain = (html) => (html || '').replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ');

/** Each lesson's most telling words, with their weight: "mitral 34 murmur 30". */
function termsOf(steps) {
    const counts = steps.map((s) => {
        const c = new Map();
        const add = (text, n) => words(text).forEach((w) => c.set(w, (c.get(w) || 0) + n));
        add(plain(s.subtopic.summaryHtml), 1);
        add(`${s.title} ${s.covers}`, 8);
        return c;
    });
    const spread = new Map();
    counts.forEach((c) => c.forEach((_, w) => spread.set(w, (spread.get(w) || 0) + 1)));
    return Object.fromEntries(steps.map((s, i) => [s.id, [...counts[i]]
        .map(([w, n]) => [w, Math.round(10 * Math.log(1 + n) * Math.log(steps.length / spread.get(w)))])
        .filter(([, weight]) => weight > 0)
        .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
        .slice(0, TERMS)
        .map((x) => x.join(' ')).join(' ')]));
}

/** Every generated file, by name. */
export async function outlineFiles() {
    const files = {};
    for (const track of TRACKS) {
        const path = await loadPath(track);
        const data = path.milestones.map((m) => ({
            id: m.id, title: m.title, icon: m.icon, goal: m.goal,
            steps: m.steps.map((s) => ({ id: s.id, title: s.title, covers: s.covers, why: s.why, min: s.minutes, qs: s.questionCount })),
        }));
        files[`${track}.js`] = `${head}export default ${JSON.stringify(data, null, 1)};\n`;
        files[`${track}.terms.js`] = `${head}export default ${JSON.stringify(termsOf(path.steps), null, 1)};\n`;
    }
    const rows = [];
    for (const file of readdirSync(join(src, 'content')).filter((f) => f.endsWith('.js') && f !== 'index.js').sort()) {
        const { default: section } = await import(pathToFileURL(join(src, 'content', file)).href);
        rows.push(`    '${section.id}': () => import('../../content/${file}'),`);
    }
    files['sections.js'] = `${head}// The full text of one specialty, by its id.\nexport default {\n${rows.join('\n')}\n};\n`;
    return files;
}

export const outlineDir = out;
export const readOutlineFile = (name) => {
    try { return readFileSync(join(out, name), 'utf8').replace(/\r\n/g, '\n'); } catch { return ''; }
};

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
    mkdirSync(out, { recursive: true });
    for (const [name, body] of Object.entries(await outlineFiles())) {
        writeFileSync(join(out, name), body);
        console.log(name, `${Math.round(body.length / 1024)} KB`);
    }
}
