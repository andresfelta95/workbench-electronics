/**
 * Reads a curve given as points, with a straight line between each two: how
 * the instruments use a maker's published curve, without inventing a formula
 * for it. `points` run left to right in x and there are at least two. Outside
 * them there is no data, so the answer is NaN; a widget that wants the end
 * value clamps `x` first.
 */
export function interpolate(points: readonly (readonly [number, number])[], x: number): number {
  if (!(x >= points[0][0] && x <= points[points.length - 1][0])) return NaN;
  const next = Math.max(
    1,
    points.findIndex(([at]) => at >= x),
  );
  const [x0, y0] = points[next - 1];
  const [x1, y1] = points[next];
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
}
