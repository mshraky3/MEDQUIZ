// Brings the website's study material into the app: the authored lesson HTML +
// questions, the reading-path logic (pathMeta.js) and the stylesheet the lessons
// are written against. The website is the source of truth: fix a lesson there,
// then run `npm run sync:summaries` here and commit the result.
//
//   node scripts/sync-summaries.mjs          copy (overwrite)
//   node scripts/sync-summaries.mjs --check  exit 1 if the app has drifted
//
// Only import paths are rewritten (the website's relative paths -> the app's
// alias); the content itself is copied byte for byte.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, '../../my-react-app/src');
const summaries = join(site, 'components/summaries');
const out = resolve(here, '../src/features/summaries');
const check = process.argv.includes('--check');

const banner = (from) =>
  `// AUTO-COPIED from my-react-app/src/${from}. Do not edit here:\n` +
  `// change the website's file, then run \`npm run sync:summaries\` in mobile/.\n`;

const files = [];

for (const name of readdirSync(join(summaries, 'content')).filter((f) => f.endsWith('.js'))) {
  let src = readFileSync(join(summaries, 'content', name), 'utf8').replace(/\r\n/g, '\n');
  src = src.replace(/from '\.\.\/\.\.\/\.\.\/utils\/tracks\.js'/g, "from '@/lib/tracks'");
  files.push({ target: join(out, 'content', name), from: `components/summaries/content/${name}`, body: src });
}

let pathMeta = readFileSync(join(summaries, 'pathMeta.js'), 'utf8').replace(/\r\n/g, '\n');
pathMeta = pathMeta.replace(/from '\.\.\/\.\.\/utils\/tracks\.js'/g, "from '@/lib/tracks'");
files.push({ target: join(out, 'pathMeta.js'), from: 'components/summaries/pathMeta.js', body: pathMeta });

// The website's study page: the lesson list it shows (outline/), and the pure
// parts of its video and progress logic, cut out of files that also hold web
// hooks. The marks below are lines of the website's own files: if one moves,
// this stops instead of copying half a function.
const read = (path) => readFileSync(join(site, path), 'utf8').replace(/\r\n/g, '\n');
const between = (src, name, from, to) => {
  const a = src.indexOf(from);
  const b = to === null ? src.length : src.indexOf(to, a + 1);
  if (a < 0 || b < 0) throw new Error(`${name}: could not find the part starting "${from}"`);
  return src.slice(a, b);
};

for (const name of ['index.js', 'match.js', ...readdirSync(join(summaries, 'outline/data')).map((f) => `data/${f}`)]) {
  const body = read(`components/summaries/outline/${name}`).replace(/from '\.\.\/\.\.\/\.\.\/utils\/tracks\.js'/g, "from '@/lib/tracks'");
  files.push({ target: join(out, 'outline', name), from: `components/summaries/outline/${name}`, body });
}

const videos = resolve(here, '../src/features/videos');
const videoData = read('components/videos/videoData.js');
files.push({
  target: join(videos, 'videoLogic.js'),
  from: 'components/videos/videoData.js (the parts with no web code)',
  body:
    "import { homeOf } from '@/features/summaries/outline';\n\n" +
    between(videoData, 'videoData.js', '/** Tracks whose videos', "// The server sends a video's") +
    between(videoData, 'videoData.js', '/** Specialties, each with', "/** { status: 'loading'").replace('const arrange =', 'export const arrange =') +
    between(videoData, 'videoData.js', 'export const isDone', null),
});

const captions = read('components/videos/captions.js');
files.push({
  target: join(videos, 'captions.js'),
  from: 'components/videos/captions.js (without its web hook)',
  body: between(captions, 'captions.js', 'const seconds =', 'export function useCues'),
});
files.push({ target: join(videos, 'skipTaps.js'), from: 'components/videos/skipTaps.js', body: read('components/videos/skipTaps.js') });

files.push({
  target: resolve(here, '../src/features/study/studyLogic.js'),
  from: 'components/study/useStudy.js (the parts with no web code)',
  body:
    "import { isDone, seenShare } from '@/features/videos/videoLogic';\n\n" +
    between(read('components/study/useStudy.js'), 'useStudy.js', 'const mean =', null),
});

const common = resolve(here, '../src/features/common');
files.push({ target: join(common, 'bankProgress.js'), from: 'utils/bankProgress.js', body: read('utils/bankProgress.js') });
const telegram = read('utils/telegramChannels.js');
files.push({
  target: join(common, 'telegramChannels.js'),
  from: 'utils/telegramChannels.js (the channels only)',
  body:
    between(telegram, 'telegramChannels.js', 'export const TELEGRAM_CHANNELS', '/** The one page that lists') +
    between(telegram, 'telegramChannels.js', 'export const CHANNEL_ORDER', '/**\n * The track a public page') +
    between(telegram, 'telegramChannels.js', 'const EXAM =', '/**\n * Every channel') +
    between(telegram, 'telegramChannels.js', 'export const trackExamName', null),
});

// How many video lessons each exam has, as the landing page states it.
files.push({
  target: resolve(here, '../src/features/welcome/videoCounts.js'),
  from: 'config/videoCounts.js',
  body: read('config/videoCounts.js').replace("from '../utils/tracks.js'", "from '@/lib/tracks'"),
});

// The lessons are styled by the website's Summaries.css plus the :root design
// tokens it reads. Both go into one string the lesson WebView injects.
const rootBlock = /^:root \{[\s\S]*?^\}/m.exec(readFileSync(join(site, 'index.css'), 'utf8').replace(/\r\n/g, '\n'));
if (!rootBlock) throw new Error('could not find :root in index.css');
const css = readFileSync(join(summaries, 'Summaries.css'), 'utf8').replace(/\r\n/g, '\n');
const cssModule =
  `// AUTO-GENERATED by scripts/sync-summaries.mjs from my-react-app/src/index.css (:root)\n` +
  `// and components/summaries/Summaries.css. Do not edit here.\n` +
  `export const SUMMARY_CSS = ${JSON.stringify(`${rootBlock[0]}\n${css}`)};\n`;
files.push({ target: join(out, 'styles.generated.ts'), from: 'Summaries.css', body: cssModule, raw: true });

let drift = 0;
for (const f of files) {
  const body = f.raw ? f.body : banner(f.from) + f.body;
  if (check) {
    // A Windows checkout (core.autocrlf) holds CRLF: line endings are not drift.
    const current = existsSync(f.target) ? readFileSync(f.target, 'utf8').replace(/\r\n/g, '\n') : '';
    if (current !== body) {
      drift += 1;
      console.log(`drifted: ${f.target.replace(out, 'summaries')}`);
    }
  } else {
    mkdirSync(dirname(f.target), { recursive: true });
    writeFileSync(f.target, body);
  }
}

if (check) {
  if (drift) {
    console.log(`${drift} file(s) differ from the website. Run: npm run sync:summaries`);
    process.exit(1);
  }
  console.log('summaries are in sync with the website');
} else {
  console.log(`wrote ${files.length} files to src/features/summaries`);
}
