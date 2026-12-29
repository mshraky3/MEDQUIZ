import { describe, expect, it, vi } from 'vitest';

import { api } from '@/lib/api';
import { AUTO_LINK_GAP_MS, failedStatus, freshLink, loadCatalog, mayRefreshAlone, nextWatched } from '@/features/videos/data';
import { DEFAULT_PREFS, playerHtml } from '@/features/videos/playerHtml';
import { arrange, clock, nextUp } from '@/features/videos/videoLogic';
import { loadOutline } from '@/features/summaries/outline';
import { lessonState } from '@/features/study/studyLogic';

vi.mock('react-native', () => ({}));
vi.mock('@/lib/storage', () => ({ getJson: async () => null, setJson: async () => {} }));
vi.mock('@/lib/api', () => ({ api: { get: vi.fn() } }));
vi.mock('@/lib/auth', () => ({ useAuth: () => ({ user: null }) }));

const film = (lesson: string, part: number, extra: object = {}) => ({
  id: `${lesson}-${part}`,
  exam: 'SMLE',
  lesson,
  part,
  title: `Part ${part}`,
  ready: true,
  seconds: 100,
  ...extra,
});

describe('watched progress', () => {
  it('is finished at 90% and stays finished when watched again', () => {
    const half = nextWatched({}, 'a', 50, 100, 1);
    expect(half.a.done).toBe(false);
    const most = nextWatched(half, 'a', 90, 100, 2);
    expect(most.a.done).toBe(true);
    expect(nextWatched(most, 'a', 5, 100, 3).a).toEqual({ t: 5, d: 100, done: true, at: 3 });
  });

  it('never finishes a video of unknown length', () => {
    expect(nextWatched({}, 'a', 500, 0, 1).a.done).toBe(false);
  });
});

describe('the video list', () => {
  it('puts videos under their lessons of the real study path, parts in order', async () => {
    const path: any = await loadOutline('medical');
    const [first, second] = path.milestones[0].steps;
    const sections = arrange(path, [film(second.id, 2), film(second.id, 1), film(first.id, 1), film(first.id, 1, { exam: 'SNLE', id: 'other' })], 'SMLE') as any[];
    expect(sections).toHaveLength(1);
    expect(sections[0].videos.map((v: any) => v.id)).toEqual([`${first.id}-1`, `${second.id}-1`, `${second.id}-2`]);
  });

  it('offers the half-watched video first, and only open lessons to a free account', () => {
    const lesson = (id: string, free: boolean) => ({ id, title: id, free, videos: [film(id, 1), film(id, 2)] });
    const sections: any = [{ id: 's', lessons: [lesson('paid', false), lesson('open', true)] }];
    expect((nextUp(sections, {}, false) as any).video.id).toBe('open-1');
    const progress = { 'open-2': { t: 10, d: 100, done: false, at: 5 } };
    expect((nextUp(sections, progress, false) as any).video.id).toBe('open-2');
    expect((nextUp(sections, {}, true) as any).video.id).toBe('paid-1');
  });

  it('writes lengths as minutes and seconds', () => {
    expect(clock(65)).toBe('1:05');
  });
});

describe('a lesson’s share done', () => {
  const step = { id: 'x', qs: 2 };
  const lesson = { videos: [film('x', 1)] };

  it('averages the video, the summary and the questions', () => {
    const state = lessonState(step, lesson, { done: { x: true }, answers: { x: { 0: 1 } } }, { 'x-1': { t: 100, d: 100, done: true, at: 1 } }) as any;
    expect(state).toMatchObject({ video: 100, summary: 100, questions: 50 });
    expect(Math.round(state.pct)).toBe(83);
  });

  it('leaves out a part the lesson does not have', () => {
    const state = lessonState({ id: 'x', qs: 0 }, undefined, { done: { x: true }, answers: {} }, {}) as any;
    expect(state.pct).toBe(100);
  });
});

describe('the player page', () => {
  const config: any = {
    src: 'https://example.com/a.mp4?x=1&y="2"',
    title: '</script><script>alert(1)</script>',
    chapters: [],
    cues: [{ start: 0, end: 1, text: '</script>' }],
    prefs: DEFAULT_PREFS,
    labels: {},
    start: 0,
    rtl: false,
  };
  const html = playerHtml(config);

  it('cannot be broken out of by lesson text or a link', () => {
    expect(html.match(/<\/script>/g)).toHaveLength(2);
    expect(html).toContain('src="https://example.com/a.mp4?x=1&amp;y=&quot;2&quot;"');
  });

  it('carries a script that parses', () => {
    const script = html.split('<script>')[2].split('</script>')[0];
    expect(() => new Function(script)).not.toThrow();
  });
});

describe('when the list does not load', () => {
  const get = vi.mocked(api.get);

  it('is an error to retry, and the retry asks the server again', async () => {
    get.mockRejectedValueOnce(new Error('Network error'));
    const err = await loadCatalog('1:medical').catch((e) => e);
    expect(failedStatus(err)).toBe('error');
    get.mockResolvedValueOnce({ enabled: true, videos: [film('x', 1)] });
    expect(await loadCatalog('1:medical')).toHaveLength(1);
  });

  it('is simply off when the server says videos are off', async () => {
    get.mockResolvedValueOnce({ enabled: false, videos: [] });
    expect(failedStatus(await loadCatalog('2:medical').catch((e) => e))).toBe('off');
  });
});

describe('a playing link that died', () => {
  it('is renewed without asking once, then not again for a while', () => {
    expect(mayRefreshAlone(null, 1000)).toBe(true);
    expect(mayRefreshAlone(1000, 1000 + AUTO_LINK_GAP_MS - 1)).toBe(false);
    expect(mayRefreshAlone(1000, 1000 + AUTO_LINK_GAP_MS)).toBe(true);
  });

  it('fails when the server sends no new link', async () => {
    vi.mocked(api.get).mockResolvedValueOnce({ media: { mp4: 'https://new' } });
    expect(await freshLink('a')).toBe('https://new');
    vi.mocked(api.get).mockResolvedValueOnce({ locked: true, media: {} });
    await expect(freshLink('a')).rejects.toThrow();
  });
});

/** The player page's own script, run against just enough of a page. */
function openPlayer(resumeAt = 0) {
  const element = () => {
    const on: Record<string, ((e?: any) => void)[]> = {};
    const el: any = {
      hidden: false, style: {}, children: [], textContent: '', setAttribute() {}, getBoundingClientRect: () => ({ left: 0, width: 100 }),
      addEventListener: (n: string, fn: () => void) => (on[n] ||= []).push(fn),
      fire: (n: string) => on[n]?.forEach((fn) => fn({ currentTarget: el, target: el })),
      appendChild: (c: any) => el.children.push(c),
    };
    el.firstChild = { style: {} };
    Object.defineProperty(el, 'innerHTML', { set: () => (el.children = []), get: () => '' });
    return el;
  };
  const all: Record<string, any> = {};
  const $ = (id: string) => (all[id] ||= element());
  $('rail').children = [element()];
  const v = $('v');
  Object.assign(v, {
    paused: true, currentTime: 0, duration: 300,
    play: () => { v.paused = false; v.fire('play'); return Promise.resolve(); },
    pause: () => { v.paused = true; v.fire('pause'); },
    load: () => { v.paused = true; v.currentTime = 0; },
  });
  const posts: any[] = [];
  const config: any = { cues: [], chapters: [], prefs: { ...DEFAULT_PREFS }, labels: { again: 'again', seconds: [] }, src: 'https://old', poster: '', resumeAt, rtl: false };
  const window: any = { CONFIG: config, ReactNativeWebView: { postMessage: (m: string) => posts.push(JSON.parse(m)) } };
  const document = { getElementById: $, createElement: element, addEventListener() {} };
  const script = playerHtml(config).split('<script>')[2].split('</script>')[0];
  new Function('window', 'document', 'screen', 'setTimeout', 'clearTimeout', script)(window, document, {}, () => 0, () => {});
  return { v, $, sqb: window.sqb, errors: () => posts.filter((p) => p.type === 'error') };
}

describe('the player when a link dies', () => {
  it('asks for a new link and goes on from the same second, still playing', () => {
    const { v, $, sqb, errors } = openPlayer();
    v.fire('loadedmetadata');
    v.play();
    v.currentTime = 120;
    v.pause(); // the browser's own doing, before it reports the error
    v.fire('error');
    expect(errors()).toEqual([{ type: 'error', asked: false }]);
    expect([$('spin').hidden, $('end').hidden]).toEqual([false, true]);
    sqb.reload('https://new');
    expect(v.src).toBe('https://new');
    v.fire('loadedmetadata');
    expect([v.currentTime, v.paused, $('spin').hidden, $('end').hidden]).toEqual([120, false, true, true]);
  });

  it('stays paused if it was paused, or if the student left meanwhile', () => {
    for (const leave of [false, true]) {
      const { v, sqb } = openPlayer();
      if (leave) v.play();
      v.currentTime = 50;
      v.fire('error');
      if (leave) sqb.pause();
      sqb.reload('https://new');
      v.fire('loadedmetadata');
      expect([v.currentTime, v.paused]).toEqual([50, true]);
    }
  });

  it('shows the message, and Try again keeps the place even after a second failure', () => {
    const { v, $, sqb, errors } = openPlayer();
    v.play();
    v.currentTime = 120;
    v.fire('error');
    sqb.fail();
    expect([$('spin').hidden, $('end').hidden]).toEqual([true, false]);
    const again = () => $('end').children.find((c: any) => c.textContent === 'again').onclick();
    again();
    sqb.reload('https://dead-too');
    v.fire('error');
    sqb.fail();
    again();
    sqb.reload('https://new');
    v.fire('loadedmetadata');
    expect(errors().map((e) => e.asked)).toEqual([false, true, false, true]);
    expect([v.currentTime, v.paused, $('end').hidden]).toEqual([120, false, true]);
  });

  it('a chapter tap on a broken video asks again and lands on the chapter', () => {
    const { v, sqb, errors } = openPlayer();
    v.fire('error');
    sqb.fail();
    sqb.jump(200);
    expect(errors()).toHaveLength(2);
    sqb.reload('https://new');
    v.fire('loadedmetadata');
    expect([v.currentTime, v.paused]).toEqual([200, false]);
  });

  it('a link dead before the first play still resumes where the video was left', () => {
    const { v, sqb } = openPlayer(90);
    v.fire('error');
    sqb.reload('https://new');
    v.fire('loadedmetadata');
    expect([v.currentTime, v.paused]).toEqual([90, true]);
  });
});
