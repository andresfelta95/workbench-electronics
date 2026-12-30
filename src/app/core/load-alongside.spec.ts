import { loadAlongside } from './load-alongside';

// This spec stands in for one of lessonResolver, which imports the generated
// curriculum: unit tests must run without `pnpm content`.
const LIMIT = 3000;
const LESSON = 'the lesson';
const never = new Promise<never>(() => undefined);

describe('loadAlongside', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  /** Starts a wait; `outcome` fills in when it ends. */
  function start(main: Promise<string>, extras: Promise<unknown>[]) {
    const outcome: { result?: string; error?: unknown } = {};
    loadAlongside(main, extras, LIMIT).then(
      (result) => (outcome.result = result),
      (error: unknown) => (outcome.error = error),
    );
    return outcome;
  }

  /** Lets settled promises run without moving the clock. */
  const settle = () => vi.advanceTimersByTimeAsync(0);

  it('returns as soon as the lesson and every instrument are here', async () => {
    let arrive!: () => void;
    const slower = new Promise<void>((done) => (arrive = done));
    const outcome = start(Promise.resolve(LESSON), [Promise.resolve(), slower]);
    await vi.advanceTimersByTimeAsync(100);
    expect(outcome).toEqual({});
    arrive();
    await settle();
    expect(outcome).toEqual({ result: LESSON });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('returns at once when there are no instruments', async () => {
    const outcome = start(Promise.resolve(LESSON), []);
    await settle();
    expect(outcome).toEqual({ result: LESSON });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('stops waiting for an instrument that never answers', async () => {
    const outcome = start(Promise.resolve(LESSON), [never]);
    await vi.advanceTimersByTimeAsync(LIMIT - 1);
    expect(outcome).toEqual({});
    await vi.advanceTimersByTimeAsync(1);
    expect(outcome).toEqual({ result: LESSON });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('returns the lesson without a wait when an instrument fails', async () => {
    const outcome = start(Promise.resolve(LESSON), [Promise.reject(new Error('no chunk'))]);
    await settle();
    expect(outcome).toEqual({ result: LESSON });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('waits for the lesson itself however long it takes', async () => {
    const late = new Promise<string>((done) => setTimeout(() => done(LESSON), 2 * LIMIT));
    const outcome = start(late, []);
    await vi.advanceTimersByTimeAsync(2 * LIMIT - 1);
    expect(outcome).toEqual({});
    await vi.advanceTimersByTimeAsync(1);
    expect(outcome).toEqual({ result: LESSON });
  });

  it('fails with the lesson, and leaves no timer behind', async () => {
    const error = new Error('no lesson');
    const outcome = start(Promise.reject(error), [never]);
    await settle();
    expect(outcome).toEqual({ error });
    expect(vi.getTimerCount()).toBe(0);
  });
});
