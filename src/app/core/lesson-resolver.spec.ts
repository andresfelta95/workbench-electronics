import { TestBed } from '@angular/core/testing';
import type { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { WIDGETS, type WidgetType } from '../lesson/widget-registry';
import { Content } from './content';
import type { Lesson } from './content.types';
import { INSTRUMENT_WAIT, lessonResolver } from './lesson-resolver';

const LESSON = { title: 'A lesson' } as Lesson;
const never = () => new Promise<never>(() => undefined);

describe('lessonResolver', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  /** Starts the resolver for a lesson with these instruments; `outcome` fills in when it ends. */
  function resolve(widgets: WidgetType[], loadLesson = () => Promise.resolve<Lesson>(LESSON)) {
    const content = { lessonBySlug: () => ({ lesson: { widgets } }), loadLesson };
    TestBed.configureTestingModule({ providers: [{ provide: Content, useValue: content }] });
    const route = {
      data: { lang: 'en' },
      params: { moduleSlug: 'm', lessonSlug: 'l' },
    } as unknown as ActivatedRouteSnapshot;
    const outcome: { lesson?: unknown; error?: unknown } = {};
    TestBed.runInInjectionContext(
      () => lessonResolver(route, {} as RouterStateSnapshot) as Promise<Lesson | null>,
    ).then(
      (lesson) => (outcome.lesson = lesson),
      (error: unknown) => (outcome.error = error),
    );
    return outcome;
  }

  /** Lets settled promises run without moving the clock. */
  const settle = () => vi.advanceTimersByTimeAsync(0);

  it('returns as soon as the lesson and its instruments are here', async () => {
    let arrive = (_: never) => undefined as void;
    vi.spyOn(WIDGETS, 'divider').mockReturnValue(new Promise<never>((done) => (arrive = done)));
    const outcome = resolve(['divider']);
    await vi.advanceTimersByTimeAsync(100);
    expect(outcome).toEqual({});
    arrive(class {} as never);
    await settle();
    expect(outcome).toEqual({ lesson: LESSON });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('returns at once for a lesson without instruments', async () => {
    const outcome = resolve([]);
    await settle();
    expect(outcome).toEqual({ lesson: LESSON });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('stops waiting for an instrument that never answers', async () => {
    vi.spyOn(WIDGETS, 'kirchhoff').mockImplementation(never);
    const outcome = resolve(['kirchhoff']);
    await vi.advanceTimersByTimeAsync(INSTRUMENT_WAIT - 1);
    expect(outcome).toEqual({});
    await vi.advanceTimersByTimeAsync(1);
    expect(outcome).toEqual({ lesson: LESSON });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('returns the lesson without a wait when an instrument fails to load', async () => {
    vi.spyOn(WIDGETS, 'thevenin').mockRejectedValue(new Error('no chunk'));
    const outcome = resolve(['thevenin']);
    await settle();
    expect(outcome).toEqual({ lesson: LESSON });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('waits for the lesson itself however long it takes', async () => {
    const late = () =>
      new Promise<Lesson>((done) => setTimeout(() => done(LESSON), 2 * INSTRUMENT_WAIT));
    const outcome = resolve([], late);
    await vi.advanceTimersByTimeAsync(2 * INSTRUMENT_WAIT - 1);
    expect(outcome).toEqual({});
    await vi.advanceTimersByTimeAsync(1);
    expect(outcome).toEqual({ lesson: LESSON });
  });

  it('leaves no timer behind when the lesson fails to load', async () => {
    vi.spyOn(WIDGETS, 'ohm-law').mockImplementation(never);
    const error = new Error('no lesson');
    const outcome = resolve(['ohm-law'], () => Promise.reject(error));
    await settle();
    expect(outcome).toEqual({ error });
    expect(vi.getTimerCount()).toBe(0);
  });
});
