import { capacitanceAt, NOMINAL, type Size, V_MAX } from '../mlcc-derating/mlcc-derating-math';

/**
 * The numbers on the example datasheet: a made-up part whose nominal value,
 * size and curve are those of the `mlcc-derating` instrument
 * (docs/briefs/lesson-01-05.md §3).
 */
export const SIZE: Size = '0805';

/** A common tolerance for such a part, as a fraction. */
export const TOLERANCE = 0.1;

/** The capacitance row, µF. The limits are computed from the tolerance. */
export const CAPACITANCE = {
  min: NOMINAL * (1 - TOLERANCE),
  typ: NOMINAL,
  max: NOMINAL * (1 + TOLERANCE),
} as const;

/** Rated voltage, V: where Figure 1 ends. */
export const RATED_VOLTAGE = V_MAX;

/** What the capacitance was measured at. */
export const CONDITION = { celsius: 25, hertz: 1000, vrms: 1, dcVolts: 0 } as const;

/** What X7R means: at most this change over this range, °C. */
export const X7R = { change: 0.15, low: -55, high: 125 } as const;

/** What the graph's spoken description reads out: V, and µF left there. */
export const READ_AT = [0, 12, V_MAX].map((volts) => ({
  volts,
  microfarads: capacitanceAt(SIZE, volts),
}));
