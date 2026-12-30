import { formatPercent, formatSI } from '../../core/format';
import {
  type Core,
  CORES,
  curveEnd,
  heat,
  I_MAX,
  inductanceAt,
  limits,
  NOMINAL,
  parseCore,
  PARTS,
  plotPoints,
} from './inductor-derating-math';

const NBSP = '\u00a0';

/** Inductance, share and heat, as the readouts print them. */
const shown = (core: Core, amps: number, lang: 'en' | 'es' = 'en') => {
  const l = inductanceAt(core, amps);
  return [
    formatSI(l * 1e-6, 'H', lang),
    formatPercent(l / NOMINAL, lang, 0),
    formatSI(heat(core, amps), 'W', lang),
  ];
};

const reached = (core: Core, amps: number) => {
  const { saturated, hot } = limits(core, amps);
  return [saturated && 'Isat', hot && 'Irms'].filter(Boolean).join('+');
};

// The brief's tables (§2), typed again here so a slip in either copy shows.
describe('the two parts', () => {
  const TABLE: Record<Core, [number, number][]> = {
    ferrite: [
      [0, 10],
      [2, 9.7],
      [3.08, 9],
      [3.84, 8],
      [4.32, 7],
      [5, 5.3],
    ],
    composite: [
      [0, 10],
      [2, 9.5],
      [4, 8.75],
      [6, 7.75],
      [7.6, 7],
      [9, 6.15],
    ],
  };
  for (const core of CORES) {
    it(`returns every ${core} point as it was read`, () => {
      expect(PARTS[core].curve.map(([i]) => i)).toEqual(TABLE[core].map(([i]) => i));
      for (const [i, l] of TABLE[core]) expect(inductanceAt(core, i), `${i} A`).toBe(l);
    });

    it(`has lost exactly 30 % at the ${core} part's Isat`, () => {
      expect(inductanceAt(core, PARTS[core].isat)).toBe(7);
    });
  }

  it('keeps the printed DCR, Isat and Irms', () => {
    const { ferrite, composite } = PARTS;
    expect([ferrite.dcr, ferrite.isat, ferrite.irms]).toEqual([0.023, 4.32, 4.79]);
    expect([composite.dcr, composite.isat, composite.irms]).toEqual([0.02982, 7.6, 7]);
  });

  it('never gains inductance with current', () => {
    for (const core of CORES) {
      for (let step = 1; step <= curveEnd(core) * 100; step++) {
        const i = step / 100;
        expect(inductanceAt(core, i), `${core} ${i} A`).toBeLessThan(inductanceAt(core, i - 0.01));
      }
    }
  });
});

describe('worked examples', () => {
  // [A, ferrite µH, %, heat, limits, composite µH, %, heat, limits]
  const W1: [number, string[], string, string[], string][] = [
    [2, ['9.7 µH', '97%', '92 mW'], '', ['9.5 µH', '95%', '119 mW'], ''],
    [4, ['7.67 µH', '77%', '368 mW'], '', ['8.75 µH', '88%', '477 mW'], ''],
    [4.5, ['6.55 µH', '66%', '466 mW'], 'Isat', ['8.5 µH', '85%', '604 mW'], ''],
    [5, ['5.3 µH', '53%', '575 mW'], 'Isat+Irms', ['8.25 µH', '83%', '745 mW'], ''],
    [7, ['— H', '—', '1.13 W'], 'Isat+Irms', ['7.28 µH', '73%', '1.46 W'], 'Irms'],
    [7.5, ['— H', '—', '1.29 W'], 'Isat+Irms', ['7.05 µH', '70%', '1.68 W'], 'Irms'],
    [8, ['— H', '—', '1.47 W'], 'Isat+Irms', ['6.76 µH', '68%', '1.91 W'], 'Isat+Irms'],
  ];
  for (const [amps, ferrite, ferriteLimits, composite, compositeLimits] of W1) {
    it(`W-1: ${amps} A, both cores`, () => {
      expect(shown('ferrite', amps)).toEqual(ferrite);
      expect(reached('ferrite', amps)).toBe(ferriteLimits);
      expect(shown('composite', amps)).toEqual(composite);
      expect(reached('composite', amps)).toBe(compositeLimits);
    });
  }

  it('W-1 in Spanish: decimal comma, space before the percent sign', () => {
    expect(shown('ferrite', 4.5, 'es')).toEqual(['6,55 µH', `66${NBSP}%`, '466 mW']);
    expect(shown('composite', 7, 'es')).toEqual(['7,28 µH', `73${NBSP}%`, '1,46 W']);
  });

  it('W-2: from 4 A to 5 A, a hard and a soft drop', () => {
    const lost = (core: Core) =>
      formatSI((inductanceAt(core, 4) - inductanceAt(core, 5)) * 1e-6, 'H', 'en');
    expect(lost('ferrite')).toBe('2.37 µH');
    expect(lost('composite')).toBe('500 nH');
  });

  it('W-3: three honest Isat values for one part', () => {
    expect(shown('ferrite', 3.08).slice(0, 2)).toEqual(['9 µH', '90%']);
    expect(shown('ferrite', 3.84).slice(0, 2)).toEqual(['8 µH', '80%']);
    expect(shown('ferrite', 4.32).slice(0, 2)).toEqual(['7 µH', '70%']);
  });
});

describe('ends of the range', () => {
  it('at 0 A both parts are whole, cold and under both limits', () => {
    for (const core of CORES) {
      expect(shown(core, 0)).toEqual(['10 µH', '100%', '0 W']);
      expect(reached(core, 0)).toBe('');
    }
  });

  it('gives no ferrite inductance past 5 A, but still the heat', () => {
    expect(inductanceAt('ferrite', 5)).toBe(5.3);
    expect(inductanceAt('ferrite', 5.01)).toBeNaN();
    expect(formatSI(heat('ferrite', 5.01), 'W', 'en')).toBe('577 mW');
  });

  it('a limit counts as reached at exactly its current', () => {
    for (const core of CORES) {
      const { isat, irms } = PARTS[core];
      expect(limits(core, isat).saturated).toBe(true);
      expect(limits(core, isat - 0.01).saturated).toBe(false);
      expect(limits(core, irms).hot).toBe(true);
      expect(limits(core, irms - 0.01).hot).toBe(false);
    }
  });

  it('draws the ferrite curve to its end and cuts the composite one at 8 A', () => {
    expect(plotPoints('ferrite').at(-1)).toEqual([5, 5.3]);
    expect(plotPoints('ferrite')).toHaveLength(6);
    const [amps, microhenries] = plotPoints('composite').at(-1)!;
    expect(amps).toBe(I_MAX);
    expect(microhenries).toBeCloseTo(6.757, 3);
    expect(plotPoints('composite')).toHaveLength(6);
  });
});

describe('parseCore', () => {
  it('accepts the two cores and turns anything else into ferrite', () => {
    for (const core of CORES) expect(parseCore(core)).toBe(core);
    for (const bad of [undefined, '', 'iron', 'Composite', ' composite', 'constructor']) {
      expect(parseCore(bad)).toBe('ferrite');
    }
  });
});
