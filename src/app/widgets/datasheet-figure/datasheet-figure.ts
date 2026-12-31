import { Component, computed, inject, input } from '@angular/core';
import { I18n } from '../../core/i18n';
import { formatPercent, formatSI } from '../../core/format';
import { Curve, type CurveLevel, type CurveMarker } from '../../ui/curve';
import { Panel, type PanelHeadingPart } from '../../ui/panel';
import { CURVES, NOMINAL, PLOT } from '../mlcc-derating/mlcc-derating-math';
import { CAPACITANCE, CONDITION, RATED_VOLTAGE, READ_AT, SIZE, X7R } from './datasheet-figure-math';

/** Fills `{name}` placeholders in a ui.ts sentence. */
function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/** Keeps a value and its unit on one line in wrapping text. */
function unbroken(value: string): string {
  return value.replace(/ /g, '\u00a0');
}

/** The boxed letter that ties a spot on the sheet to its line in the key. */
@Component({
  selector: 'app-datasheet-mark',
  template: `<span class="spoken">{{ i18n.t().widget.mark }} </span>{{ letter() }}`,
  styles: `
    /* Inverse video inside a border of the same colour: forced colours drop the
       fill, and the box stays. */
    :host {
      position: relative;
      display: inline-block;
      box-sizing: border-box;
      min-width: calc(1em + 2 * var(--px));
      border: var(--px) solid var(--pix-hot);
      background: var(--pix-hot);
      color: var(--pix-screen);
      font-size: var(--pix-text);
      line-height: 1;
      text-align: center;
    }

    .spoken {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `,
})
export class DatasheetMark {
  readonly letter = input.required<string>();
  protected readonly i18n = inject(I18n);
}

interface Row {
  name: string;
  condition: string;
  /** A mark beside the name, or beside the condition. */
  nameMark?: string;
  conditionMark?: string;
  /** Min, typ and max; empty where the sheet gives none. */
  cells: readonly [string, string, string];
}

/**
 * One page of a datasheet for a part that does not exist, with five marks and a
 * key that says what each one is for. It is a figure: there is nothing to
 * operate, so it has no controls, no focus stop and no live region
 * (docs/briefs/lesson-01-05.md §2).
 */
@Component({
  selector: 'app-datasheet-figure',
  imports: [Panel, Curve, DatasheetMark],
  template: `
    <app-panel [heading]="heading()" [headingLabel]="t().widget.datasheetSpoken">
      <div panelFigure class="sheet">
        <p class="sheet__part">EXAMPLE-475</p>
        <p class="sheet__description">{{ description() }}</p>

        <table>
          <caption>
            {{
              t().widget.electricalCharacteristics
            }}
          </caption>
          <colgroup></colgroup>
          <colgroup span="3"></colgroup>
          <thead>
            <tr>
              <th scope="col" rowspan="2">{{ t().widget.parameter }}</th>
              <th scope="colgroup" colspan="3">
                <app-datasheet-mark letter="B" /> {{ t().widget.value }}
              </th>
            </tr>
            <tr>
              <th scope="col">{{ t().widget.min }}</th>
              <th scope="col">{{ t().widget.typ }}</th>
              <th scope="col">{{ t().widget.max }}</th>
            </tr>
          </thead>
          <tbody>
            @for (row of rows(); track $index) {
              <tr>
                <th scope="row">
                  <span class="name">
                    @if (row.nameMark; as letter) {
                      <app-datasheet-mark [letter]="letter" />
                    }
                    {{ row.name }}
                  </span>
                  <span class="condition">
                    @if (row.conditionMark; as letter) {
                      <app-datasheet-mark [letter]="letter" />
                    }
                    {{ row.condition }}
                  </span>
                </th>
                @for (cell of row.cells; track $index) {
                  <td>
                    @if (cell) {
                      {{ cell }}
                    } @else {
                      <span aria-hidden="true">—</span>
                      <span class="spoken">{{ t().widget.notGiven }}</span>
                    }
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>

        <ol class="notes">
          <li>{{ t().widget.typicalNote }}</li>
          <li><app-datasheet-mark letter="D" /> {{ t().widget.biasNote }}</li>
        </ol>

        <p class="sheet__graph"><app-datasheet-mark letter="E" /> {{ t().widget.figureOne }}</p>
        <app-curve
          [w]="plot.w"
          [h]="plot.h"
          [xMin]="0"
          [xMax]="plot.xMax"
          [yMax]="plot.yMax"
          [points]="points"
          [xTicks]="plot.xTicks"
          [yTicks]="plot.yTicks"
          [xTitle]="plot.xTitle"
          [yTitle]="plot.yTitle"
          [level]="nominalLevel()"
          [markers]="markers"
          [label]="curveLabel()"
        />
      </div>

      <!-- The controls' place: beside the sheet when there is room, under it on
           a phone. -->
      <div panelControls>
        <p class="key__title">{{ t().widget.fiveMarks }}</p>
        <ol class="key">
          @for (mark of key(); track mark.letter) {
            <li>
              <app-datasheet-mark [letter]="mark.letter" />
              <span>{{ mark.text }}</span>
            </li>
          }
        </ol>
      </div>
    </app-panel>
  `,
  styles: `
    :host {
      display: block;
    }

    .sheet {
      color: var(--pix-screen-ink);
      font-size: var(--pix-text);
      line-height: 1.1;
    }

    .sheet__part {
      font-size: var(--pix-text-xl);
      line-height: 1;
    }

    .sheet__description {
      margin-top: var(--px);
      color: var(--pix-screen-muted);
    }

    table {
      width: 100%;
      margin-top: calc(5 * var(--px));
      border-collapse: collapse;
    }

    /* The section bar of a printed sheet, in inverse video. */
    caption {
      padding: calc(2 * var(--px)) calc(3 * var(--px));
      background: var(--pix-screen-ink);
      color: var(--pix-screen);
      text-align: left;
    }

    th,
    td {
      padding: calc(2 * var(--px));
      border: var(--px) solid var(--pix-screen-muted);
      font-weight: 400;
      text-align: center;
    }

    th[rowspan],
    th[scope='row'] {
      text-align: left;
    }

    th[rowspan] {
      vertical-align: bottom;
    }

    /* Room for "4.23 µF" on one line, taken from the first column. Where there
       is none, on the narrowest phones, the unit goes under the number. */
    td {
      position: relative;
      box-sizing: border-box;
      width: calc(7ch + 5 * var(--px));
    }

    /* Typ: "4.7 µF" is one character shorter. */
    td:nth-child(3) {
      width: calc(6ch + 5 * var(--px));
    }

    @container panel (max-width: 300px) {
      th,
      td {
        padding-inline: var(--px);
      }
    }

    .name,
    .condition {
      display: block;
    }

    .condition {
      margin-top: var(--px);
      font-size: var(--pix-text-sm);
      color: var(--pix-screen-muted);
    }

    .notes {
      margin: calc(4 * var(--px)) 0;
      padding-left: 1.2em;
    }

    .notes li + li {
      margin-top: calc(2 * var(--px));
    }

    .sheet__graph {
      padding-top: calc(4 * var(--px));
      border-top: var(--px) solid var(--pix-screen-muted);
    }

    app-curve {
      margin-top: calc(3 * var(--px));
    }

    .key__title {
      color: var(--pix-muted);
      font-size: var(--pix-text);
      line-height: 1.1;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .key {
      display: grid;
      gap: calc(5 * var(--px));
      margin: 0;
      padding: 0;
      list-style: none;
      font-size: var(--pix-text);
      line-height: 1.1;
    }

    .key li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: start;
      gap: calc(4 * var(--px));
    }

    .spoken {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `,
})
export class DatasheetFigure {
  /** WidgetHost gives every widget its directive's attributes. There are none. */
  readonly props = input<Record<string, string>>({});

  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;

  /** The second run is unbroken, so a narrow nameplate breaks between the two. */
  protected readonly heading = computed<PanelHeadingPart[]>(() => [
    { text: `${this.t().widget.exampleDatasheet} ` },
    { text: unbroken(this.t().widget.notARealPart), accent: true },
  ]);

  protected readonly description = computed(() =>
    fill(this.t().widget.examplePart, {
      c: unbroken(this.microfarads(NOMINAL)),
      v: unbroken(this.si(RATED_VOLTAGE, 'V')),
      size: SIZE,
    }),
  );

  protected readonly rows = computed<Row[]>(() => {
    const w = this.t().widget;
    const celsius = (value: number) => unbroken(this.signed(value, (v) => this.si(v, '°C')));
    const change = (value: number) => this.signed(value, (v) => this.percent(v));
    const noDc = unbroken(`${this.si(CONDITION.dcVolts, 'V')} DC`);
    const range = fill(w.temperatureRange, { low: celsius(X7R.low), high: celsius(X7R.high) });
    const measuredAt = [
      this.si(CONDITION.celsius, '°C'),
      this.si(CONDITION.hertz, 'Hz'),
      this.si(CONDITION.vrms, 'Vrms'),
    ].map(unbroken);
    return [
      {
        name: w.capacitance,
        condition: [...measuredAt, noDc].join(', '),
        conditionMark: 'A',
        cells: [
          this.microfarads(CAPACITANCE.min),
          this.microfarads(CAPACITANCE.typ),
          this.microfarads(CAPACITANCE.max),
        ],
      },
      {
        name: w.ratedVoltage,
        nameMark: 'C',
        condition: range,
        cells: ['', '', this.si(RATED_VOLTAGE, 'V')],
      },
      {
        name: w.changeWithTemperature,
        condition: `${range}, ${noDc}`,
        cells: [change(-X7R.change), '', change(X7R.change)],
      },
    ];
  });

  protected readonly key = computed(() => {
    const w = this.t().widget;
    return [
      { letter: 'A', text: w.markA },
      { letter: 'B', text: w.markB },
      { letter: 'C', text: w.markC },
      { letter: 'D', text: w.markD },
      { letter: 'E', text: w.markE },
    ];
  });

  /* Figure 1: the instrument's own plot of this size, without a present value. */

  protected readonly plot = PLOT;
  protected readonly points = CURVES[SIZE];
  protected readonly markers: readonly CurveMarker[] = [{ x: 0, y: NOMINAL, shape: 'hollow' }];
  protected readonly nominalLevel = computed<CurveLevel>(() => ({
    at: NOMINAL,
    label: fill(this.t().widget.nominalMark, { c: this.microfarads(NOMINAL) }),
    above: true,
  }));
  protected readonly curveLabel = computed(() => {
    const [start, middle, end] = READ_AT;
    return fill(this.t().widget.exampleCurveSpoken, {
      c0: this.microfarads(start.microfarads),
      v0: this.si(start.volts, 'V'),
      c12: this.microfarads(middle.microfarads),
      v12: this.si(middle.volts, 'V'),
      c16: this.microfarads(end.microfarads),
      v16: this.si(end.volts, 'V'),
    });
  });

  /* Formatting. */

  private si(value: number, unit: string): string {
    return formatSI(value, unit, this.i18n.lang());
  }

  private microfarads(value: number): string {
    return this.si(value * 1e-6, 'F');
  }

  private percent(fraction: number): string {
    return formatPercent(fraction, this.i18n.lang(), 0);
  }

  /** With its sign written out, and a real minus (Intl writes a hyphen). */
  private signed(value: number, format: (magnitude: number) => string): string {
    return `${value < 0 ? '−' : '+'}${format(Math.abs(value))}`;
  }
}
