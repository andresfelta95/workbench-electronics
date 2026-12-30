import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { I18n } from '../../core/i18n';
import { formatPercent, formatSI, parseValue } from '../../core/format';
import { SCHEMATIC } from '../../schematic/schematic';
import { Control } from '../../ui/control';
import {
  Curve,
  type CurveLevel,
  type CurveLimit,
  type CurveMarker,
  type CurveTick,
} from '../../ui/curve';
import { Panel, type PanelHeadingPart } from '../../ui/panel';
import { Readout, type ReadoutTone } from '../../ui/readout';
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
  SATURATION_DROP,
} from './inductor-derating-math';

// Same scheme as Control's ids: a module counter gives every instance its own
// radio group name.
let nextId = 0;

/** Fixed, so the two cores can be compared. The headroom over 10 µH holds the
 *  names of the two limits and keeps the `µH` title clear of the 10. */
const Y_MAX = 13;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Fills `{name}` placeholders in a ui.ts sentence. */
function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/** Keeps a value and its unit on one line in a wrapping note. */
function unbroken(value: string): string {
  return value.replace(/ /g, '\u00a0');
}

interface ReadoutRow {
  label: string;
  value: string;
  note: string;
  /** The note's other form, whose room the readout keeps. */
  noteAlt: string;
  tone: ReadoutTone;
}

/**
 * A 10 µH inductor carrying a steady current. Which gives out first, its
 * inductance or its temperature? The plot shows the inductance falling as the
 * current rises, past two upright lines: Isat, where 30 % is gone, and Irms,
 * where the wire has warmed the part by 40 °C. The core decides which line
 * comes first.
 */
@Component({
  selector: 'app-inductor-derating',
  imports: [...SCHEMATIC, Panel, Control, Readout, Curve],
  template: `
    <app-panel [heading]="heading()" [headingLabel]="t().widget.inductorSpoken">
      <div panelFigure class="figure">
        <!-- One branch, cut out of a bigger circuit: hence the open ends. -->
        <sch-canvas [w]="31" [h]="7" [label]="summary()">
          <svg:g schWire d="M40 40 H130" [flow]="flow()" />
          <svg:g schWire d="M180 40 H270" [flow]="flow()" />
          <svg:g schTerminal [x]="4" [y]="4" />
          <svg:g schTerminal [x]="27" [y]="4" />
          <svg:g schCurrent [x]="8.5" [y]="4" name="I" [off]="i() === 0" />
          <svg:g
            schInductor
            [x]="13"
            [y]="4"
            kind="cored"
            name="L"
            [value]="nominalText()"
            [highlight]="reached().saturated || reached().hot"
          />
          <svg:g
            schLabel
            [x]="8.5"
            [y]="5.8"
            [text]="currentText()"
            [accent]="true"
            anchor="middle"
          />
        </sch-canvas>

        <app-curve
          class="curve"
          [w]="31"
          [h]="14"
          [xMin]="0"
          [xMax]="iMax"
          [yMax]="yMax"
          [points]="points()"
          [xTicks]="xTicks"
          [yTicks]="yTicks"
          xTitle="A"
          yTitle="µH"
          [level]="nominalLevel"
          [limits]="limitLines()"
          [markers]="markers()"
          [label]="curveLabel()"
        />
      </div>

      <div panelControls>
        <fieldset class="pix-segment">
          <legend>{{ t().widget.core }}</legend>
          @for (option of cores; track option) {
            <label class="pix-key" [class.pix-key--on]="core() === option">
              <input
                type="radio"
                [name]="coreName"
                [value]="option"
                [checked]="core() === option"
                (change)="core.set(option)"
              />
              {{ option === 'ferrite' ? t().widget.ferrite : t().widget.composite }}
            </label>
          }
        </fieldset>
        <app-control [label]="t().widget.dcCurrent" unit="A" [min]="0" [max]="iMax" [(value)]="i" />
      </div>

      <div panelReadouts>
        @for (row of readouts(); track $index) {
          <app-readout
            [label]="row.label"
            [value]="row.value"
            [note]="row.note"
            [noteAlt]="row.noteAlt"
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
      margin-top: calc(2 * var(--px));
    }
  `,
})
export class InductorDeratingWidget {
  readonly props = input<Record<string, string>>({});

  private readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;

  protected readonly coreName = `inductor-derating-core-${nextId++}`;

  protected readonly cores = CORES;
  protected readonly iMax = I_MAX;
  protected readonly yMax = Y_MAX;
  protected readonly xTicks: readonly CurveTick[] = [0, 2, 4, 6, 8].map((at) => ({
    at,
    label: String(at),
  }));
  protected readonly yTicks: readonly CurveTick[] = [0, 5, 10].map((at) => ({
    at,
    label: String(at),
  }));
  /** What the part is sold as; the tick beside it already says 10. */
  protected readonly nominalLevel: CurveLevel = { at: NOMINAL, label: '' };

  // Seeded from the directive, clamped to the control's range, then owned by
  // the reader.
  protected readonly core = linkedSignal<Core>(() => parseCore(this.props()['core']));
  protected readonly i = linkedSignal(() => clamp(parseValue(this.props()['i'], 2), 0, I_MAX));

  private readonly part = computed(() => PARTS[this.core()]);
  /** Inductance left, µH; NaN past the maker's curve. */
  private readonly l = computed(() => inductanceAt(this.core(), this.i()));
  private readonly pastCurve = computed(() => Number.isNaN(this.l()));
  protected readonly reached = computed(() => limits(this.core(), this.i()));
  protected readonly flow = computed(() => this.i() / I_MAX);

  /* Text. */

  protected readonly heading = computed<PanelHeadingPart[]>(() => [
    { text: `${this.t().widget.heatSymbol} = ` },
    { text: 'I² · DCR', accent: true },
  ]);

  protected readonly nominalText = computed(() => this.microhenries(NOMINAL));
  protected readonly currentText = computed(() => this.amps(this.i()));
  private readonly leftText = computed(() => this.microhenries(this.l()));
  private readonly shareText = computed(() => this.percent(this.l() / NOMINAL));
  private readonly heatText = computed(() =>
    formatSI(heat(this.core(), this.i()), 'W', this.i18n.lang()),
  );
  private readonly isatText = computed(() => this.amps(this.part().isat));
  private readonly irmsText = computed(() => this.amps(this.part().irms));

  protected readonly readouts = computed<ReadoutRow[]>(() => {
    const w = this.t().widget;
    const { saturated, hot } = this.reached();
    const past = this.pastCurve();
    const share = fill(w.shareOf, { p: this.shareText(), total: unbroken(this.nominalText()) });
    const dcr = unbroken(formatSI(this.part().dcr, 'Ω', this.i18n.lang()));
    // The words change with the tone, so the glyph is not the only cue.
    const limitNotes = (note: string, on: boolean) => {
      const reached = fill(w.limitReached, { note });
      return on ? { note: reached, noteAlt: note } : { note, noteAlt: reached };
    };
    return [
      {
        label: w.inductance,
        value: this.leftText(),
        note: past ? w.pastMakersCurve : share,
        noteAlt: past ? share : w.pastMakersCurve,
        tone: past ? 'plain' : 'accent',
      },
      {
        label: w.heatInWire,
        value: this.heatText(),
        note: fill(w.dcrUpTo, { dcr }),
        noteAlt: '',
        tone: 'plain',
      },
      {
        label: w.saturationLimit,
        value: this.isatText(),
        ...limitNotes(fill(w.lessInductance, { p: this.percent(SATURATION_DROP) }), saturated),
        tone: saturated ? 'warn' : 'plain',
      },
      {
        label: w.heatingLimit,
        value: this.irmsText(),
        ...limitNotes(w.fortyHotter, hot),
        tone: hot ? 'warn' : 'plain',
      },
    ];
  });

  private readonly coreSpoken = computed(() => {
    const w = this.t().widget;
    return this.core() === 'ferrite' ? w.coreFerriteSpoken : w.coreCompositeSpoken;
  });

  /** The drawing's text equivalent. */
  protected readonly summary = computed(() => {
    const w = this.t().widget;
    const { saturated, hot } = this.reached();
    const verdict = saturated
      ? hot
        ? w.inductorBothSpoken
        : w.inductorSaturatedSpoken
      : hot
        ? w.inductorHotSpoken
        : w.inductorUnderSpoken;
    const left = this.pastCurve() ? w.inductorPastCurveSpoken : w.inductorLeftSpoken;
    return fill(`${w.inductorCircuitSpoken} ${left} ${verdict}`, {
      core: this.coreSpoken(),
      nominal: this.nominalText(),
      i: this.currentText(),
      heat: this.heatText(),
      l: this.leftText(),
      share: this.shareText(),
      end: this.amps(curveEnd(this.core())),
      isat: this.isatText(),
      irms: this.irmsText(),
    });
  });

  /* The plot (brief §4): the maker's points, joined by straight lines. */

  protected readonly points = computed(() => plotPoints(this.core()));
  /** Both limits as upright lines, so the first one the current meets is the
   *  first one the eye meets. Their names point away from each other. */
  protected readonly limitLines = computed<CurveLimit[]>(() => {
    const { isat, irms } = this.part();
    const { saturated, hot } = this.reached();
    return [
      { at: isat, label: 'Isat', side: isat < irms ? 'left' : 'right', reached: saturated },
      { at: irms, label: 'Irms', side: irms < isat ? 'left' : 'right', reached: hot },
    ];
  });
  /** app-curve skips the second marker past the maker's curve (y is NaN). */
  protected readonly markers = computed<CurveMarker[]>(() => [
    { x: this.part().isat, y: NOMINAL * (1 - SATURATION_DROP), shape: 'hollow' },
    { x: this.i(), y: this.l(), shape: 'filled', guide: true },
  ]);
  protected readonly curveLabel = computed(() => {
    const w = this.t().widget;
    return fill(this.pastCurve() ? w.inductorCurvePastSpoken : w.inductorCurveSpoken, {
      core: this.coreSpoken(),
      nominal: this.nominalText(),
      l: this.leftText(),
      i: this.currentText(),
      end: this.amps(curveEnd(this.core())),
      isat: this.isatText(),
      irms: this.irmsText(),
    });
  });

  /* Formatting. */

  private amps(value: number): string {
    return formatSI(value, 'A', this.i18n.lang());
  }

  private microhenries(value: number): string {
    return formatSI(value * 1e-6, 'H', this.i18n.lang());
  }

  private percent(fraction: number): string {
    return formatPercent(fraction, this.i18n.lang(), 0);
  }
}
