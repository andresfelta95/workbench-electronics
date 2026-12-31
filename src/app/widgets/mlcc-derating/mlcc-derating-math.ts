import { interpolate } from '../../core/interpolate';
import type { CurveTick } from '../../ui/curve';

/**
 * The data behind the `mlcc-derating` instrument: how much of a 4.7 µF X7R
 * ceramic capacitor is left at a steady DC voltage, for three package sizes.
 *
 * There is no formula here on purpose. The curves are typical readings for one
 * maker's parts in 2012 (fortunato-5527), and between two readings the value is
 * a straight line (docs/briefs/mlcc-derating.md §2, D-3).
 */

/** The value the parts are sold as, µF. */
export const NOMINAL = 4.7;

/** Where the 0805 curve ends, V. */
export const V_MAX = 16;

export const SIZES = ['0805', '1206', '1210'] as const;
export type Size = (typeof SIZES)[number];

/** One reading: DC volts, and the capacitance left in µF. */
export type Reading = readonly [volts: number, microfarads: number];

/**
 * fortunato-5527. 0 V is the nominal value and 12 V is printed in his Table 2.
 * The rest were read from his Fig. 1, to about ±0.03 µF, except 1206 at 2 V
 * and 4 V: other lines hide that curve there, so those two are from Fig. 2.
 * 1210 at 2 V is from Fig. 1, where the X7R 1210 and 1812 lines lie on top of
 * each other. Do not use the 1210 line in Fig. 2: it is the X5R part.
 */
export const CURVES: Record<Size, readonly Reading[]> = {
  '0805': [
    [0, NOMINAL],
    [2, 4.56],
    [4, 3.84],
    [6, 3.02],
    [8, 2.32],
    [10, 1.86],
    [12, 1.53],
    [V_MAX, 1.1],
  ],
  '1206': [
    [0, NOMINAL],
    [2, 4.68],
    [4, 4.55],
    [6, 4.35],
    [8, 4.07],
    [10, 3.78],
    [12, 3.43],
    [V_MAX, 2.75],
  ],
  '1210': [
    [0, NOMINAL],
    [2, 4.7],
    [4, 4.66],
    [6, 4.59],
    [8, 4.48],
    [10, 4.34],
    [12, 4.16],
    [V_MAX, 3.79],
  ],
};

/** To 0.01 µF, the most the readings support. The hair of slack rounds a half
 *  up even when the double behind it falls just short (3.925 becomes 3.93). */
function toHundredths(value: number): number {
  return Math.round(value * 100 + 1e-9) / 100;
}

/** Capacitance left, µF, at a DC voltage from 0 to V_MAX (clamped to it). */
export function capacitanceAt(size: Size, volts: number): number {
  return toHundredths(interpolate(CURVES[size], Math.min(V_MAX, Math.max(0, volts))));
}

const ticks = (...values: number[]): readonly CurveTick[] =>
  values.map((at) => ({ at, label: String(at) }));

/** The plot's size and axes, shared with the `datasheet-figure` so that both
 *  draw the same graph. The y axis is fixed, so a bigger part visibly lifts the
 *  curve; its headroom keeps the `µF` title clear of the marker at 4.7. */
export const PLOT = {
  w: 31,
  h: 14,
  xMax: V_MAX,
  yMax: 6,
  xTicks: ticks(0, 4, 8, 12, 16),
  yTicks: ticks(0, 2, 4),
  xTitle: 'V',
  yTitle: 'µF',
} as const;

export type ShareTone = 'plain' | 'warn';

/** `warn` once less than half of the nominal value is left (brief D-5). */
export function shareTone(microfarads: number): ShareTone {
  return microfarads < NOMINAL / 2 ? 'warn' : 'plain';
}

/** The `size` prop: one of the three sizes, anything else is 0805. */
export function parseSize(raw: string | undefined): Size {
  return SIZES.find((size) => size === raw) ?? '0805';
}
