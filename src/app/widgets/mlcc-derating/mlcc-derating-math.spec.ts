import { formatPercent, formatSI } from '../../core/format';
import {
  capacitanceAt,
  CURVES,
  NOMINAL,
  parseSize,
  shareTone,
  SIZES,
  V_MAX,
  type ShareTone,
  type Size,
} from './mlcc-derating-math';

const NBSP = '\u00a0';

const shown = (size: Size, volts: number, lang: 'en' | 'es' = 'en') => {
  const c = capacitanceAt(size, volts);
  return [formatSI(c * 1e-6, 'F', lang), formatPercent(c / NOMINAL, lang, 0)];
};

describe('capacitanceAt', () => {
  // The brief's table (§2), typed again here so a slip in either copy shows.
  const VOLTS = [0, 2, 4, 6, 8, 10, 12, 16];
  const TABLE: Record<Size, number[]> = {
    '0805': [4.7, 4.56, 3.84, 3.02, 2.32, 1.86, 1.53, 1.1],
    '1206': [4.7, 4.68, 4.55, 4.35, 4.07, 3.78, 3.43, 2.75],
    '1210': [4.7, 4.7, 4.66, 4.59, 4.48, 4.34, 4.16, 3.79],
  };
  for (const size of SIZES) {
    it(`returns every ${size} reading as it was read`, () => {
      expect(CURVES[size].map(([v]) => v)).toEqual(VOLTS);
      expect(VOLTS.map((v) => capacitanceAt(size, v))).toEqual(TABLE[size]);
    });
  }

  it('W-1: 0805 at 12 V, the start state', () => {
    expect(shown('0805', 12)).toEqual(['1.53 µF', '33%']);
    expect(shown('0805', 12, 'es')).toEqual(['1,53 µF', `33${NBSP}%`]);
  });

  it('W-2: a bigger part at the same 12 V', () => {
    expect(shown('1206', 12)).toEqual(['3.43 µF', '73%']);
    expect(shown('1210', 12)).toEqual(['4.16 µF', '89%']);
    expect(shown('1206', 12, 'es')[0]).toBe('3,43 µF');
    expect(shown('1210', 12, 'es')[0]).toBe('4,16 µF');
  });

  const W3: [number, Record<Size, [string, string]>][] = [
    [0, { '0805': ['4.7 µF', '100%'], '1206': ['4.7 µF', '100%'], '1210': ['4.7 µF', '100%'] }],
    [3.3, { '0805': ['4.09 µF', '87%'], '1206': ['4.6 µF', '98%'], '1210': ['4.67 µF', '99%'] }],
    [5, { '0805': ['3.43 µF', '73%'], '1206': ['4.45 µF', '95%'], '1210': ['4.63 µF', '99%'] }],
    [9, { '0805': ['2.09 µF', '44%'], '1206': ['3.93 µF', '84%'], '1210': ['4.41 µF', '94%'] }],
    [16, { '0805': ['1.1 µF', '23%'], '1206': ['2.75 µF', '59%'], '1210': ['3.79 µF', '81%'] }],
  ];
  for (const [volts, row] of W3) {
    it(`W-3: ${volts} V, all three sizes`, () => {
      for (const size of SIZES) expect(shown(size, volts), size).toEqual(row[size]);
    });
  }

  it('clamps to both ends of the curve', () => {
    for (const size of SIZES) {
      expect(capacitanceAt(size, -1)).toBe(NOMINAL);
      expect(capacitanceAt(size, 40)).toBe(capacitanceAt(size, V_MAX));
    }
  });

  it('never rises with voltage, and a bigger part never keeps less', () => {
    for (let step = 1; step <= 1600; step++) {
      const v = step / 100;
      const [small, medium, large] = SIZES.map((size) => capacitanceAt(size, v));
      expect(large, `at ${v} V`).toBeGreaterThanOrEqual(medium);
      expect(medium, `at ${v} V`).toBeGreaterThanOrEqual(small);
      for (const size of SIZES) {
        expect(capacitanceAt(size, v)).toBeLessThanOrEqual(capacitanceAt(size, v - 0.01));
      }
    }
  });
});

describe('shareTone', () => {
  it('turns to warn when less than half is left: 0805 between 7.92 and 7.93 V', () => {
    expect(shareTone(NOMINAL / 2)).toBe('plain');
    expect(capacitanceAt('0805', 7.92)).toBe(2.35);
    expect(shareTone(capacitanceAt('0805', 7.92))).toBe('plain');
    expect(capacitanceAt('0805', 7.93)).toBe(2.34);
    expect(shareTone(capacitanceAt('0805', 7.93))).toBe('warn');
  });

  it('never warns for 1206 and 1210, not even at 16 V', () => {
    const tones: ShareTone[] = [
      shareTone(capacitanceAt('1206', V_MAX)),
      shareTone(capacitanceAt('1210', V_MAX)),
    ];
    expect(tones).toEqual(['plain', 'plain']);
  });
});

describe('parseSize', () => {
  it('accepts the three sizes and turns anything else into 0805', () => {
    for (const size of SIZES) expect(parseSize(size)).toBe(size);
    for (const bad of [undefined, '', '0603', '805', ' 1206', 'constructor']) {
      expect(parseSize(bad)).toBe('0805');
    }
  });
});
