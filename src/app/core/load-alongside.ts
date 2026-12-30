/**
 * Waits for `main`, and also for the `extras` to settle, but for those at most
 * `limit` ms from now. An extra that fails counts as settled, and `main` is
 * waited for however long it takes. The timer is cleared when the wait ends,
 * also when `main` fails.
 */
export async function loadAlongside<T>(
  main: Promise<T>,
  extras: readonly Promise<unknown>[],
  limit: number,
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeUp = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, limit);
  });
  try {
    const [result] = await Promise.all([main, Promise.race([Promise.allSettled(extras), timeUp])]);
    return result;
  } finally {
    clearTimeout(timer);
  }
}
