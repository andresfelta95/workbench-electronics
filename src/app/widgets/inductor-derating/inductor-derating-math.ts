import { interpolate } from '../../core/interpolate';

/**
 * The data behind the `inductor-derating` instrument: what a steady current
 * does to two real 10 µH power inductors from one maker, one with a ferrite
 * core and one with a composite core (docs/briefs/inductor-derating.md §2).
 *
 * Assumptions: steady DC, so no core loss; DCR at its 25 °C maximum, although a
 * warm wire has more (+15 % at 65 °C, coilcraft-doc361 eq. 4); inductance at
 * its nominal value with no current, although both parts are sold as ±20 %.
 */

/** The value both parts are sold as, µH. */
export const NOMINAL = 10;

/** Top of the current control, A. */
export const I_MAX = 8;

/** The drop from the inductance at no current that defines Isat here. */
export const SATURATION_DROP = 0.3;

export const CORES = ['ferrite', 'composite'] as const;
export type Core = (typeof CORES)[number];

/** One point: DC amps, and the share of the no-current inductance left. */
export type CurvePoint = readonly [amps: number, share: number];

export interface Part {
  /** Resistance of the wire, maximum at 25 °C, Ω. */
  readonly dcr: number;
  /** DC current at which 30 % of the inductance is gone, A. */
  readonly isat: number;
  /** DC current that heats the part 40 °C above 25 °C still air, A. */
  readonly irms: number;
  /** Straight lines join the points; past the last one there is no data. */
  readonly curve: readonly CurvePoint[];
}

/**
 * DCR, Isat and Irms are printed in the datasheets. So are the ferrite points
 * at 3.08, 3.84 and 4.32 A and the composite one at 7.6 A. The others were read
 * from the maker's "L vs Current" graphs: composite to ±1 point, ferrite to
 * ±4 points. Where graph and table disagree, the table wins.
 */
export const PARTS: Record<Core, Part> = {
  // coilcraft-mss1048: MSS1048-103ML. The maker's curve ends at 5.03 A.
  ferrite: {
    dcr: 23.0e-3,
    isat: 4.32,
    irms: 4.79,
    curve: [
      [0, 1],
      [2, 0.97],
      [3.08, 0.9],
      [3.84, 0.8],
      [4.32, 0.7],
      [5, 0.53],
    ],
  },
  // coilcraft-xal60xx: XAL6060-103ME.
  composite: {
    dcr: 29.82e-3,
    isat: 7.6,
    irms: 7.0,
    curve: [
      [0, 1],
      [2, 0.95],
      [4, 0.875],
      [6, 0.775],
      [7.6, 0.7],
      [9, 0.615],
    ],
  },
};

/** Where the maker's curve ends, A. */
export function curveEnd(core: Core): number {
  const { curve } = PARTS[core];
  return curve[curve.length - 1][0];
}

/** Inductance left, µH, at a DC current; NaN past the end of the maker's
 *  curve. Rounded to 1e-6 µH only to drop floating-point dust, so a value that
 *  is exactly half a step (65.5 %) rounds the same way on every screen. */
export function inductanceAt(core: Core, amps: number): number {
  return Math.round(interpolate(PARTS[core].curve, amps) * NOMINAL * 1e6) / 1e6;
}

/** The drawn curve, [A, µH], cut at the control's range. */
export function plotPoints(core: Core): (readonly [number, number])[] {
  const end = Math.min(I_MAX, curveEnd(core));
  const inside = PARTS[core].curve.filter(([amps]) => amps < end).map(([amps]) => amps);
  return [...inside, end].map((amps) => [amps, inductanceAt(core, amps)] as const);
}

/** Heat in the wire, W: I² · DCR. */
export function heat(core: Core, amps: number): number {
  return amps * amps * PARTS[core].dcr;
}

/** Which of the two limits a current has reached. */
export function limits(core: Core, amps: number): { saturated: boolean; hot: boolean } {
  const { isat, irms } = PARTS[core];
  return { saturated: amps >= isat, hot: amps >= irms };
}

/** The `core` prop: one of the two cores, anything else is ferrite. */
export function parseCore(raw: string | undefined): Core {
  return CORES.find((core) => core === raw) ?? 'ferrite';
}
