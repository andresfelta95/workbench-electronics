import { formatPercent, formatSI } from '../../core/format';
import {
  holdupFlow,
  holdupTone,
  parseThreshold,
  plotSpan,
  SAVE_TIME,
  solveHoldup,
  type HoldupTone,
} from './cap-holdup-math';

const NBSP = '\u00a0';
const u = 1e-6;
const m = 1e-3;

const si = (value: number, unit: string) => formatSI(value, unit, 'en');
const siEs = (value: number, unit: string) => formatSI(value, unit, 'es');

describe('solveHoldup', () => {
  it('W-1: the start state, 470 µF, 5.2 mA, 2.7 V', () => {
    const r = solveHoldup({ c: 470 * u, i: 5.2 * m, threshold: 2.7 });
    expect(si(r.time, 's')).toBe('208 ms');
    expect(si(r.rate, 'V/s')).toBe('11.1 V/s');
    expect(siEs(r.rate, 'V/s')).toBe('11,1 V/s');
    expect(si(r.used, 'C')).toBe('1.08 mC');
    expect(siEs(r.used, 'C')).toBe('1,08 mC');
    expect(si(r.stored, 'C')).toBe('2.35 mC');
    expect(siEs(r.stored, 'C')).toBe('2,35 mC');
    expect(formatPercent(r.share, 'en', 0)).toBe('46%');
    expect(formatPercent(r.share, 'es', 0)).toBe(`46${NBSP}%`);
    expect(holdupTone(r.time)).toBe('signal');
  });

  const W2: [number, string, string, string, HoldupTone][] = [
    [100e-9, '44.2 µs', '44,2 µs', '52 kV/s', 'danger'],
    [100 * u, '44.2 ms', '44,2 ms', '52 V/s', 'danger'],
    [120 * u, '53.1 ms', '53,1 ms', '43.3 V/s', 'warn'],
    [150 * u, '66.3 ms', '66,3 ms', '34.7 V/s', 'signal'],
    [470 * u, '208 ms', '208 ms', '11.1 V/s', 'signal'],
    [1000 * u, '442 ms', '442 ms', '5.2 V/s', 'signal'],
  ];
  for (const [c, time, timeEs, rate, tone] of W2) {
    it(`W-2: ${formatSI(c, 'F', 'en')} holds ${time}`, () => {
      const r = solveHoldup({ c, i: 5.2 * m, threshold: 2.7 });
      expect(si(r.time, 's')).toBe(time);
      expect(siEs(r.time, 's')).toBe(timeEs);
      expect(si(r.rate, 'V/s')).toBe(rate);
      expect(holdupTone(r.time)).toBe(tone);
    });
  }

  it('W-2: a −20 % part, and the smallest value that works on paper', () => {
    const at = (c: number) => solveHoldup({ c, i: 5.2 * m, threshold: 2.7 }).time;
    expect(si(at(0.8 * 120 * u), 's')).toBe('42.5 ms');
    expect(si(at(0.8 * 150 * u), 's')).toBe('53.1 ms');
    expect(si((SAVE_TIME * 5.2 * m) / 2.3, 'F')).toBe('119 µF');
  });

  it('W-3: the 4.3 V threshold', () => {
    const r = solveHoldup({ c: 470 * u, i: 5.2 * m, threshold: 4.3 });
    expect(si(r.time, 's')).toBe('63.3 ms');
    expect(si(r.used, 'C')).toBe('329 µC');
    expect(formatPercent(r.share, 'en', 0)).toBe('14%');
    expect(holdupTone(r.time)).toBe('warn');
  });

  it('W-3: a 20 mA load', () => {
    const r = solveHoldup({ c: 470 * u, i: 20 * m, threshold: 2.7 });
    expect(si(r.time, 's')).toBe('54 ms');
    expect(si(r.used, 'C')).toBe('1.08 mC');
    expect(formatPercent(r.share, 'en', 0)).toBe('46%');
    expect(holdupTone(r.time)).toBe('warn');
  });
});

describe('holdupTone', () => {
  it('needs 52.8 ms, and is inclusive at both boundaries', () => {
    expect(si(SAVE_TIME, 's')).toBe('52.8 ms');
    expect(holdupTone(10, 10)).toBe('warn');
    expect(holdupTone(9.99, 10)).toBe('danger');
    expect(holdupTone(12.5, 10)).toBe('signal');
    expect(holdupTone(12.49, 10)).toBe('warn');
    expect(holdupTone(NaN)).toBe('danger');
  });
});

describe('plotSpan', () => {
  it('keeps t = 0.6 · 10^k on its own decade and moves up just past it', () => {
    for (let k = -6; k <= 1; k++) {
      const span = Number(`1e${k}`);
      expect(plotSpan(0.6 * span), `at 0.6e${k}`).toBe(span);
      expect(plotSpan(0.601 * span), `past 0.6e${k}`).toBe(Number(`1e${k + 1}`));
      expect(plotSpan(0.061 * span), `low in 1e${k}`).toBe(span);
    }
  });

  it('puts the line between 6 % and 60 % of the width over the whole range', () => {
    for (const c of [100e-9, 1 * u, 120 * u, 470 * u, 1000 * u]) {
      for (const i of [1 * m, 5.2 * m, 20 * m, 100 * m]) {
        for (const threshold of [2.7, 4.3]) {
          const { time } = solveHoldup({ c, i, threshold });
          const fraction = time / plotSpan(time);
          expect(fraction).toBeGreaterThan(0.0599);
          expect(fraction).toBeLessThan(0.6001);
        }
      }
    }
    expect(plotSpan(0)).toBe(1);
    expect(plotSpan(NaN)).toBe(1);
  });
});

describe('parseThreshold and holdupFlow', () => {
  it('accepts 2.7 and 4.3 and turns anything else into 2.7', () => {
    expect(parseThreshold(2.7)).toBe(2.7);
    expect(parseThreshold(4.3)).toBe(4.3);
    for (const bad of [1.8, 5, 0, -4.3, NaN]) expect(parseThreshold(bad)).toBe(2.7);
  });

  it('moves the wire blocks faster with more current, and not at all without', () => {
    expect(holdupFlow(1 * m)).toBeCloseTo(3 / 7, 12);
    expect(holdupFlow(100 * m)).toBeGreaterThan(holdupFlow(1 * m));
    for (const none of [0, -1, NaN]) expect(holdupFlow(none)).toBe(0);
  });
});
