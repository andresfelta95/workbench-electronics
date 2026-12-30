/**
 * The arithmetic behind the `cap-holdup` instrument: a capacitor alone keeps a
 * chip running after its supply disappears, until the voltage reaches the
 * chip's brown-out reset threshold.
 *
 *   Q  = C · V                 so losing ΔQ lowers the voltage by ΔQ / C
 *   I  = C · ΔV / Δt           (kuphaldt-liec vol. I ch. 13)
 *   t  = C · (5 V − Vr) / I    with I constant
 *
 * Model assumptions (docs/briefs/cap-holdup.md §1, §5):
 *   1. The chip draws the same current all the way down. The real one draws
 *      less as its supply falls (microchip-atmega328p Fig. 35-5), so the true
 *      time is longer and the error is on the safe side.
 *   2. The supply opens (it is not shorted), and only this chip is on the rail.
 *   3. The capacitor is ideal and has its marked value: no leakage, no ESR.
 *   4. The device figures are typical ones.
 */

/** The supply before it is lost, V (brief D-2). */
export const SUPPLY = 5;

/** Typical ATmega328P brown-out levels, V (microchip-atmega328p Table 29-12). */
export const THRESHOLDS = [2.7, 4.3] as const;
export type Threshold = (typeof THRESHOLDS)[number];

/** What the logger still has to save (brief D-5): 16 EEPROM bytes at 3.3 ms
 *  each (microchip-atmega328p Table 8-2, typical), 52.8 ms in all. */
export const SAVE_BYTES = 16;
export const SAVE_TIME = SAVE_BYTES * 3.3e-3;

/** The smallest an electrolytic marked C can be: −20 % (chemicon-kmq). */
export const TOLERANCE = 0.2;

/** From here up the symbol shows a `+`: the part is usually an aluminium
 *  electrolytic, which has one. A drawing convention of this course (D-4). */
export const POLARISED_FROM = 10e-6;

export interface HoldupInput {
  /** Capacitance, F. */
  readonly c: number;
  /** Load current, A. */
  readonly i: number;
  /** Reset threshold, V. */
  readonly threshold: number;
}

export interface HoldupResult {
  /** Hold-up time, s. */
  readonly time: number;
  /** How fast the voltage falls, V/s. */
  readonly rate: number;
  /** Charge taken out by the time of the reset, C. */
  readonly used: number;
  /** Charge stored at the supply voltage, C. */
  readonly stored: number;
  /** used / stored, 0..1. */
  readonly share: number;
}

/** C and I must be positive; the controls guarantee it. */
export function solveHoldup({ c, i, threshold }: HoldupInput): HoldupResult {
  const drop = SUPPLY - threshold;
  return {
    time: (c * drop) / i,
    rate: i / c,
    used: c * drop,
    stored: c * SUPPLY,
    share: drop / SUPPLY,
  };
}

export type HoldupTone = 'signal' | 'warn' | 'danger';

/**
 * Whether the save finishes: `signal` with room for a −20 % part, `warn` when
 * only a part at its marked value makes it, `danger` when it does not.
 */
export function holdupTone(time: number, need = SAVE_TIME): HoldupTone {
  if (!(time >= need)) return 'danger';
  return (1 - TOLERANCE) * time >= need ? 'signal' : 'warn';
}

/**
 * The plot's time span: the smallest power of ten with t ≤ 0.6 · span, so the
 * falling line covers 6 % to 60 % of the width.
 */
export function plotSpan(time: number): number {
  if (!Number.isFinite(time) || time <= 0) return 1;
  // Two decades below any answer, so rounding in log10 cannot skip one.
  let exponent = Math.floor(Math.log10(time)) - 1;
  // Number('1e-3') is the exact double; Math.pow(10, -3) may be one ulp off.
  // The hair of slack keeps t = 0.6 · 10^k on its own decade.
  while (time > 0.6 * Number(`1e${exponent}`) * (1 + 1e-9)) exponent++;
  return Number(`1e${exponent}`);
}

/** The `bod` prop: 4.3 is 4.3, anything else is 2.7. */
export function parseThreshold(volts: number): Threshold {
  return volts === 4.3 ? 4.3 : 2.7;
}

/** Wire speed 0..1, on the same scale as the other instruments' wires (log,
 *  1 µA – 10 A); 0 for zero, negative or non-finite. */
export function holdupFlow(amps: number): number {
  if (!Number.isFinite(amps) || amps <= 0) return 0;
  return Math.min(1, Math.max(0.08, (Math.log10(amps) + 6) / 7));
}
