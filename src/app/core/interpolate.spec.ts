import { interpolate } from './interpolate';

describe('interpolate', () => {
  const points = [
    [0, 10],
    [2, 8],
    [6, 0],
  ] as const;

  it('returns the points themselves, both ends included', () => {
    for (const [x, y] of points) expect(interpolate(points, x)).toBe(y);
  });

  it('draws a straight line between two points', () => {
    expect(interpolate(points, 1)).toBe(9);
    expect(interpolate(points, 5)).toBe(2);
  });

  it('has no answer outside the points', () => {
    for (const x of [-0.01, 6.01, Infinity, NaN]) expect(interpolate(points, x)).toBeNaN();
  });
});
