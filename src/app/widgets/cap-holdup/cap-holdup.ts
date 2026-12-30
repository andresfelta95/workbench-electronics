import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { I18n } from '../../core/i18n';
import { formatPercent, formatSI, parseValue, snapToE24 } from '../../core/format';
import { SCHEMATIC } from '../../schematic/schematic';
import { Control } from '../../ui/control';
import { Curve, type CurveLevel, type CurveMarker, type CurveTick } from '../../ui/curve';
import { Panel, type PanelHeadingPart } from '../../ui/panel';
import { Readout, type ReadoutTone } from '../../ui/readout';
import {
  holdupFlow,
  holdupTone,
  parseThreshold,
  plotSpan,
  POLARISED_FROM,
  SAVE_BYTES,
  SAVE_TIME,
  solveHoldup,
  SUPPLY,
  THRESHOLDS,
  type Threshold,
  TOLERANCE,
} from './cap-holdup-math';

// Same scheme as Control's ids: a module counter gives every instance its own
// radio group name.
let nextId = 0;

const C_MIN = 100e-9;
const C_MAX = 1000e-6;
/** From 1 mA: below that the leakage the model leaves out starts to matter. */
const I_MIN = 1e-3;
const I_MAX = 100e-3;

/** Headroom above the 5 V start, enough to keep the `5` clear of the `V` title. */
const Y_MAX = 6.5;

/** The voltage you can afford to lose is the accented run. */
const HEADING: readonly PanelHeadingPart[] = [
  { text: 't = C · ' },
  { text: 'ΔV', accent: true },
  { text: ' / I' },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Fills `{name}` placeholders in a ui.ts sentence. */
function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/** The same text for a note that may wrap: no line break before the unit. */
function unbroken(text: string): string {
  return text.replace(' ', '\u00a0');
}

interface ReadoutRow {
  label: string;
  value: string;
  note: string;
  tone: ReadoutTone;
}

/**
 * The supply disappears. How long does this capacitor keep the chip running
 * before its brown-out detector resets it? The drawing shows the supply cut
 * off by a gap and the capacitor feeding the chip alone; the plot shows its
 * voltage falling at once, in a straight line, to the reset threshold.
 */
@Component({
  selector: 'app-cap-holdup',
  imports: [...SCHEMATIC, Panel, Control, Readout, Curve],
  template: `
    <app-panel [heading]="heading" [headingLabel]="t().widget.holdupSpoken">
      <div panelFigure class="figure">
        <sch-canvas [w]="31" [h]="16" [label]="summary()">
          <!-- The lost supply: dimmed, no current, and a gap with nothing in it. -->
          <svg:g schWire d="M40 50 V40 H80" [dim]="true" />
          <svg:g schWire d="M40 95 V130 H170" [dim]="true" />
          <svg:g schSource [x]="4" [y]="5" [value]="supplyText()" [dim]="true" />
          <svg:g schWire d="M120 40 H170" />
          <svg:g schTerminal [x]="8" [y]="4" [dim]="true" />
          <svg:g schTerminal [x]="12" [y]="4" />
          <svg:g schLabel [x]="10" [y]="2.8" [text]="t().widget.supplyLost" anchor="middle" />

          <!-- The live loop: out of the capacitor's + plate, through the chip, back. -->
          <svg:g schWire d="M170 70 V40 H270 V60" [flow]="flow()" />
          <svg:g schWire d="M270 110 V130 H170 V106" [flow]="flow()" />
          <svg:g schCapacitor [x]="17" [y]="7" [value]="text(c(), 'F')" [plus]="polarised()" />
          <svg:g schBox [x]="24" [y]="6" [w]="6" [h]="5" name="MCU" />
          <svg:g
            schLabel
            [x]="27"
            [y]="8.8"
            [text]="text(i(), 'A')"
            [accent]="true"
            anchor="middle"
          />
          <svg:g schCurrent [x]="21" [y]="4" name="I" />
          <svg:g schJunction [x]="17" [y]="4" />
          <svg:g schJunction [x]="17" [y]="13" />
          <svg:g schGround [x]="17" [y]="13" />
          <svg:g
            schLabel
            [x]="30.6"
            [y]="15"
            [text]="verdictText()"
            [accent]="lost()"
            anchor="end"
          />
        </sch-canvas>

        <app-curve
          class="curve"
          [w]="31"
          [h]="12"
          [xMin]="0"
          [xMax]="span()"
          [yMax]="yMax"
          [points]="points()"
          [xTicks]="xTicks()"
          [yTicks]="yTicks"
          xTitle="t"
          yTitle="V"
          [level]="level()"
          [markers]="markers()"
          [label]="curveLabel()"
        />
      </div>

      <div panelControls>
        <app-control
          [label]="t().widget.capacitance"
          unit="F"
          [min]="cMin"
          [max]="cMax"
          [log]="true"
          [e24]="true"
          [(value)]="c"
        />
        <app-control
          [label]="t().widget.loadCurrent"
          unit="A"
          [min]="iMin"
          [max]="iMax"
          [log]="true"
          [(value)]="i"
        />
        <fieldset class="pix-segment">
          <legend>{{ t().widget.resetThreshold }}</legend>
          @for (option of thresholds; track option) {
            <label class="pix-key" [class.pix-key--on]="threshold() === option">
              <input
                type="radio"
                [name]="thresholdName"
                [value]="option"
                [checked]="threshold() === option"
                (change)="threshold.set(option)"
              />
              {{ text(option, 'V') }}
            </label>
          }
        </fieldset>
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
  `,
})
export class CapHoldupWidget {
  readonly props = input<Record<string, string>>({});

  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;

  protected readonly thresholdName = `cap-holdup-threshold-${nextId++}`;

  protected readonly heading = HEADING;
  protected readonly cMin = C_MIN;
  protected readonly cMax = C_MAX;
  protected readonly iMin = I_MIN;
  protected readonly iMax = I_MAX;
  protected readonly yMax = Y_MAX;
  protected readonly thresholds = THRESHOLDS;
  protected readonly yTicks: readonly CurveTick[] = [
    { at: 0, label: '0' },
    { at: SUPPLY, label: String(SUPPLY) },
  ];

  // Seeded from the directive, clamped to the controls' ranges, then owned by
  // the reader.
  protected readonly c = linkedSignal(() =>
    snapToE24(clamp(parseValue(this.props()['c'], 470e-6), C_MIN, C_MAX)),
  );
  protected readonly i = linkedSignal(() =>
    Number(clamp(parseValue(this.props()['i'], 5.2e-3), I_MIN, I_MAX).toPrecision(3)),
  );
  protected readonly threshold = linkedSignal<Threshold>(() =>
    parseThreshold(parseValue(this.props()['bod'], 2.7)),
  );

  private readonly result = computed(() =>
    solveHoldup({ c: this.c(), i: this.i(), threshold: this.threshold() }),
  );
  private readonly tone = computed(() => holdupTone(this.result().time));

  protected readonly polarised = computed(() => this.c() >= POLARISED_FROM);
  protected readonly flow = computed(() => holdupFlow(this.i()));

  /* Text. */

  protected readonly supplyText = computed(() => this.text(SUPPLY, 'V'));
  private readonly thresholdText = computed(() => this.text(this.threshold(), 'V'));
  private readonly timeText = computed(() => this.text(this.result().time, 's'));

  protected readonly lost = computed(() => this.tone() === 'danger');
  /** Under the chip: saved or lost, in words, where the reader is looking. */
  protected readonly verdictText = computed(() => {
    const w = this.t().widget;
    return fill(this.lost() ? w.bytesLost : w.bytesSaved, { n: String(SAVE_BYTES) });
  });

  protected readonly readouts = computed<ReadoutRow[]>(() => {
    const w = this.t().widget;
    const res = this.result();
    return [
      {
        label: w.holdupTime,
        value: this.timeText(),
        note: fill(w.fromSupplyTo, {
          supply: unbroken(this.supplyText()),
          threshold: unbroken(this.thresholdText()),
        }),
        tone: 'accent',
      },
      {
        label: w.voltageFallsAt,
        value: this.text(res.rate, 'V/s'),
        note: 'I / C',
        tone: 'plain',
      },
      {
        label: w.chargeUsed,
        value: this.text(res.used, 'C'),
        note: fill(w.shareOfTotal, {
          share: this.percent(res.share),
          total: unbroken(this.text(res.stored, 'C')),
        }),
        tone: 'plain',
      },
      {
        label: w.timeToSave,
        value: this.text(SAVE_TIME, 's'),
        note:
          this.tone() === 'warn'
            ? fill(w.lowPartFails, { tol: this.percent(TOLERANCE) })
            : this.verdictText(),
        tone: this.tone(),
      },
    ];
  });

  /** The drawing's text equivalent: the spoken plate, the circuit, the verdict. */
  protected readonly summary = computed(() => {
    const w = this.t().widget;
    const values = {
      supply: this.supplyText(),
      c: this.text(this.c(), 'F'),
      i: this.text(this.i(), 'A'),
      threshold: this.thresholdText(),
      t: this.timeText(),
      n: String(SAVE_BYTES),
      need: this.text(SAVE_TIME, 's'),
      tol: this.percent(TOLERANCE),
    };
    const verdict = {
      signal: w.holdupSavedSpoken,
      warn: w.holdupMarginSpoken,
      danger: w.holdupLostSpoken,
    }[this.tone()];
    return `${w.holdupSpoken}. ${fill(w.holdupCircuitSpoken, values)} ${fill(verdict, values)}`;
  });

  /* The plot (brief §4). */

  protected readonly span = computed(() => plotSpan(this.result().time));
  /** Ends at the threshold: after the reset the chip's current is unknown. */
  protected readonly points = computed<[number, number][]>(() => [
    [0, SUPPLY],
    [this.result().time, this.threshold()],
  ]);
  protected readonly xTicks = computed<CurveTick[]>(() =>
    [0, this.span() / 2, this.span()].map((at) => ({ at, label: this.text(at, 's') })),
  );
  protected readonly level = computed<CurveLevel>(() => ({
    at: this.threshold(),
    label: fill(this.t().widget.resetAt, { threshold: this.thresholdText() }),
  }));
  protected readonly markers = computed<CurveMarker[]>(() => [
    { x: this.result().time, y: this.threshold(), shape: 'filled', guide: true },
  ]);
  protected readonly curveLabel = computed(() =>
    fill(this.t().widget.holdupCurveSpoken, {
      supply: this.supplyText(),
      threshold: this.thresholdText(),
      t: this.timeText(),
    }),
  );

  /* Formatting. */

  protected text(value: number, unit: string): string {
    return formatSI(value, unit, this.i18n.lang());
  }

  private percent(fraction: number): string {
    return formatPercent(fraction, this.i18n.lang(), 0);
  }
}
