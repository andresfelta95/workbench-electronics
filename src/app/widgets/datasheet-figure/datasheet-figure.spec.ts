import { TestBed } from '@angular/core/testing';
import { I18n } from '../../core/i18n';
import { formatPercent, formatSI } from '../../core/format';
import { MlccDeratingWidget } from '../mlcc-derating/mlcc-derating';
import { capacitanceAt, NOMINAL } from '../mlcc-derating/mlcc-derating-math';
import { DatasheetFigure } from './datasheet-figure';
import { CAPACITANCE, READ_AT, SIZE } from './datasheet-figure-math';

const microfarads = (value: number) => formatSI(value * 1e-6, 'F', 'en');

describe('the numbers', () => {
  it('has limits 10 % either side of 4.7 µF', () => {
    expect(CAPACITANCE.min).toBeCloseTo(4.23, 10);
    expect(CAPACITANCE.max).toBeCloseTo(5.17, 10);
    expect(Object.values(CAPACITANCE).map(microfarads)).toEqual(['4.23 µF', '4.7 µF', '5.17 µF']);
  });

  it('reads out what the mlcc-derating instrument shows for an 0805 part', () => {
    expect(READ_AT.map((r) => [r.volts, r.microfarads])).toEqual([
      [0, 4.7],
      [12, 1.53],
      [16, 1.1],
    ]);
    for (const { volts, microfarads } of READ_AT) {
      expect(microfarads).toBe(capacitanceAt('0805', volts));
    }
  });

  // docs/briefs/lesson-01-05.md §4: what the lesson says about this part.
  it('W-2 and practice 3', () => {
    const share = capacitanceAt(SIZE, 12) / NOMINAL;
    expect(formatPercent(share, 'en', 0)).toBe('33%');
    expect(microfarads(share * CAPACITANCE.min)).toBe('1.38 µF');
    expect(microfarads(capacitanceAt(SIZE, 5))).toBe('3.43 µF');
    expect(formatPercent(capacitanceAt(SIZE, 5) / NOMINAL, 'en', 0)).toBe('73%');
  });
});

describe('the drawing', () => {
  function render(lang: 'en' | 'es') {
    TestBed.inject(I18n).set(lang);
    const fixture = TestBed.createComponent(DatasheetFigure);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const text = (el: Element) => el.textContent!.replace(/\s+/g, ' ').trim();
    return { root, texts: (selector: string) => [...root.querySelectorAll(selector)].map(text) };
  }

  it('reads caption, column heads, then each row with its condition (EN)', () => {
    expect(render('en').texts('caption, th, td')).toEqual([
      'Electrical characteristics',
      'Parameter',
      'mark B Value',
      ...['Min', 'Typ', 'Max'],
      'Capacitance mark A 25 °C, 1 kHz, 1 Vrms, 0 V DC',
      ...['4.23 µF', '4.7 µF', '5.17 µF'],
      'mark C Rated voltage −55 °C to +125 °C',
      ...['—not given', '—not given', '16 V'],
      'Change with temperature −55 °C to +125 °C, 0 V DC',
      ...['−15%', '—not given', '+15%'],
    ]);
  });

  it('reads the same in Spanish, with its own number format', () => {
    expect(render('es').texts('caption, th, td')).toEqual([
      'Características eléctricas',
      'Parámetro',
      'marca B Valor',
      ...['Mín', 'Típ', 'Máx'],
      'Capacitancia marca A 25 °C, 1 kHz, 1 Vrms, 0 V DC',
      ...['4,23 µF', '4,7 µF', '5,17 µF'],
      'marca C Tensión nominal −55 °C a +125 °C',
      ...['—sin dato', '—sin dato', '16 V'],
      'Cambio con la temperatura −55 °C a +125 °C, 0 V DC',
      ...['−15 %', '—sin dato', '+15 %'],
    ]);
  });

  it('has each mark once on the sheet and once in the key, in order', () => {
    const { texts } = render('en');
    const marks = ['mark A', 'mark B', 'mark C', 'mark D', 'mark E'];
    expect(texts('[panelFigure] app-datasheet-mark').sort()).toEqual(marks);
    expect(texts('[panelControls] app-datasheet-mark')).toEqual(marks);
  });

  it('says it is not real, and offers nothing to operate', () => {
    const { root, texts } = render('en');
    expect(texts('h3')[0]).toContain('NOT A REAL PART');
    expect(root.querySelector('button, input, a, [tabindex], [aria-live], [role=status]')).toBe(
      null,
    );
  });

  it('draws the very curve of the mlcc-derating instrument', () => {
    const { root } = render('en');
    const other = TestBed.createComponent(MlccDeratingWidget);
    other.componentRef.setInput('props', { size: '0805', v: '12' });
    other.detectChanges();
    const drawn = (el: HTMLElement) => ({
      box: el.querySelector('app-curve svg')!.getAttribute('viewBox'),
      paths: [...el.querySelectorAll('app-curve .curve, app-curve .axis, app-curve .level')].map(
        (path) => path.getAttribute('d'),
      ),
      words: [...el.querySelectorAll('app-curve text')].map((t) => t.textContent!.trim()),
    });
    expect(drawn(root)).toEqual(drawn(other.nativeElement));
    expect(root.querySelector('app-curve .hot')).toBeNull();
    expect(root.querySelector('app-curve svg')!.getAttribute('aria-label')).toBe(
      'Typical capacitance of the example part: 4.7 µF at 0 V, 1.53 µF at 12 V, 1.1 µF at 16 V.',
    );
  });
});
