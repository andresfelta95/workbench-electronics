import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { I18n } from '../../core/i18n';
import { formatPercent, formatSI, parseValue } from '../../core/format';
import { SCHEMATIC } from '../../schematic/schematic';
import { Control } from '../../ui/control';
import { Curve, type CurveLevel, type CurveMarker, type CurveTick } from '../../ui/curve';
import { Panel } from '../../ui/panel';
import { Readout, type ReadoutTone } from '../../ui/readout';
import {
  capacitanceAt,
  CURVES,
  NOMINAL,
  parseSize,
  shareTone,
  type Size,
  SIZES,
  V_MAX,
} from './mlcc-derating-math';

// Same scheme as Control's ids: a module counter gives every instance its own
// radio group name.
let nextId = 0;

/** Fixed, so a bigger part visibly lifts the curve. The headroom keeps the
 *  `µF` title clear of the marker at 4.7. */
const Y_MAX = 6;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Fills `{name}` placeholders in a ui.ts sentence. */
function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

interface ReadoutRow {
  label: string;
  value: string;
  note: string;
  tone: ReadoutTone;
}

/**
 * A 4.7 µF ceramic capacitor on a DC supply. How much of the 4.7 µF is left,
 * and does the size of the part matter? The plot shows the capacitance falling
 * away from its nominal value as the voltage rises; a bigger package, at the
 * same voltage, lifts the whole curve.
 */
@Component({
  selector: 'app-mlcc-derating',
  imports: [...SCHEMATIC, Panel, Control, Readout, Curve],
  template: `
    <app-panel [heading]="heading()" [headingLabel]="t().widget.deratingSpoken">
      <div panelFigure class="figure">
        <!-- No flow on the wires: a charged capacitor on a steady voltage
             carries no current. -->
        <sch-canvas [w]="31" [h]="11" [label]="summary()">
          <svg:g schWire d="M70 20 H200 V30" />
          <svg:g schWire d="M70 65 V80 H200 V66" />
          <svg:g schSource [x]="7" [y]="2" [value]="voltageText()" />
          <svg:g schCapacitor [x]="20" [y]="3" name="C" [value]="nominalText()" />
          <svg:g schLabel [x]="21.6" [y]="7.2" [text]="size()" />
          <svg:g schJunction [x]="13" [y]="8" />
          <svg:g schGround [x]="13" [y]="8" />
        </sch-canvas>

        <app-curve
          class="curve"
          [w]="31"
          [h]="14"
          [xMin]="0"
          [xMax]="vMax"
          [yMax]="yMax"
          [points]="points()"
          [xTicks]="xTicks"
          [yTicks]="yTicks"
          xTitle="V"
          yTitle="µF"
          [level]="nominalLevel()"
          [markers]="markers()"
          [label]="curveLabel()"
        />
      </div>

      <div panelControls>
        <fieldset class="pix-segment">
          <legend>{{ t().widget.partSize }}</legend>
          @for (option of sizes; track option) {
            <label class="pix-key" [class.pix-key--on]="size() === option">
              <input
                type="radio"
                [name]="sizeName"
                [value]="option"
                [checked]="size() === option"
                (change)="size.set(option)"
              />
              {{ option }}
            </label>
          }
        </fieldset>
        <app-control [label]="t().widget.dcVoltage" unit="V" [min]="0" [max]="vMax" [(value)]="v" />
      </div>

      <div panelReadouts>
        @for (row of readouts(); track $index) {
          <app-readout
            [label]="row.label"
            [value]="row.value"
            [note]="row.note"
            [tone]="row.tone"
          />
        }
      </div>
    </app-panel>
  `,
  styles: `
    :host {
      display: block;
    }

    .figure {
      width: 100%;
    }

    .curve {
      margin-top: calc(4 * var(--px));
    }

    /* A little narrower than the kit's keys, so the three sizes stay in one
       row, smallest to largest, in the 250 px controls column. */
    .pix-key {
      padding-inline: calc(4 * var(--px));
    }
  `,
})
export class MlccDeratingWidget {
  readonly props = input<Record<string, string>>({});

  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;

  protected readonly sizeName = `mlcc-derating-size-${nextId++}`;

  protected readonly sizes = SIZES;
  protected readonly vMax = V_MAX;
  protected readonly yMax = Y_MAX;
  protected readonly xTicks: readonly CurveTick[] = [0, 4, 8, 12, 16].map((at) => ({
    at,
    label: String(at),
  }));
  protected readonly yTicks: readonly CurveTick[] = [0, 2, 4].map((at) => ({
    at,
    label: String(at),
  }));

  // Seeded from the directive, clamped to the control's range, then owned by
  // the reader.
  protected readonly size = linkedSignal<Size>(() => parseSize(this.props()['size']));
  protected readonly v = linkedSignal(() => clamp(parseValue(this.props()['v'], 12), 0, V_MAX));

  /** Capacitance left, µF. */
  private readonly c = computed(() => capacitanceAt(this.size(), this.v()));

  /* Text. */

  protected readonly nominalText = computed(() => this.microfarads(NOMINAL));
  protected readonly voltageText = computed(() => this.volts(this.v()));
  private readonly leftText = computed(() => this.microfarads(this.c()));
  private readonly shareText = computed(() =>
    formatPercent(this.c() / NOMINAL, this.i18n.lang(), 0),
  );

  /** The part, not a formula: there is none to show. */
  protected readonly heading = computed(() => `${this.nominalText()} X7R`);

  protected readonly readouts = computed<ReadoutRow[]>(() => {
    const w = this.t().widget;
    const tone = shareTone(this.c());
    return [
      {
        label: w.capacitanceLeft,
        value: this.leftText(),
        note: fill(w.atVoltage, { v: this.voltageText() }),
        tone: 'accent',
      },
      {
        label: w.ofNominalValue,
        value: this.shareText(),
        note: tone === 'warn' ? w.lessThanHalf : w.typicalValue,
        tone,
      },
    ];
  });

  /** The drawing's text equivalent. */
  protected readonly summary = computed(() =>
    fill(this.t().widget.deratingCircuitSpoken, {
      v: this.voltageText(),
      size: this.size(),
      nominal: this.nominalText(),
      c: this.leftText(),
      share: this.shareText(),
    }),
  );

  /* The plot (brief §4): the readings themselves, joined by straight lines. */

  protected readonly points = computed(() => CURVES[this.size()]);
  /** The nominal value as a dashed line: the gap down to the curve is the loss. */
  protected readonly nominalLevel = computed<CurveLevel>(() => ({
    at: NOMINAL,
    label: fill(this.t().widget.nominalMark, { c: this.nominalText() }),
    above: true,
  }));
  protected readonly markers = computed<CurveMarker[]>(() => [
    { x: 0, y: NOMINAL, shape: 'hollow' },
    { x: this.v(), y: this.c(), shape: 'filled', guide: true },
  ]);
  protected readonly curveLabel = computed(() =>
    fill(this.t().widget.deratingCurveSpoken, {
      size: this.size(),
      nominal: this.nominalText(),
      c: this.leftText(),
      v: this.voltageText(),
      cEnd: this.microfarads(capacitanceAt(this.size(), V_MAX)),
      vEnd: this.volts(V_MAX),
    }),
  );

  /* Formatting. */

  private volts(value: number): string {
    return formatSI(value, 'V', this.i18n.lang());
  }

  private microfarads(value: number): string {
    return formatSI(value * 1e-6, 'F', this.i18n.lang());
  }
}
