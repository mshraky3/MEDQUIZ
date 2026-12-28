import { describe, expect, it, vi } from 'vitest';

import { nextWatched } from '@/features/videos/data';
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
