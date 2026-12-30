import { Component, computed, Directive, input } from '@angular/core';

/**
 * Schematic primitives.
 *
 * Circuits are drawn as components on a 10-unit grid rather than as images, so
 * the prose can highlight a part, values can update live, and the whole thing
 * inherits `currentColor` — which means one drawing works in both themes.
 *
 * Symbols are attribute selectors on `svg:g` so they stay valid SVG.
 *
 * Pixel skin: the canvas renders with `crispEdges`, strokes are whole units
 * with square caps and mitred joins, junctions and terminals are squares, and
 * current flow moves in discrete steps. Colours come from the `--pix-*` tokens
 * when the canvas sits inside a panel, and fall back to the prose tokens when
 * it does not.
 */

export const GRID = 10;

@Component({
  selector: 'sch-canvas',
  template: `
    <svg
      [attr.viewBox]="viewBox()"
      [attr.aria-label]="label()"
      [attr.role]="label() ? 'img' : 'presentation'"
      preserveAspectRatio="xMidYMid meet"
    >
      <ng-content />
    </svg>
  `,
  styles: `
    :host {
      display: block;
      color: var(--pix-screen-ink, var(--ink));
    }
    svg {
      width: 100%;
      height: auto;
      overflow: visible;
      shape-rendering: crispEdges;
    }
  `,
})
export class SchCanvas {
  /** Width and height in grid units. */
  readonly w = input.required<number>();
  readonly h = input.required<number>();
  readonly label = input<string>('');

  protected readonly viewBox = computed(() => `0 0 ${this.w() * GRID} ${this.h() * GRID}`);
}

/** Shared placement + emphasis behaviour for every symbol. */
@Directive()
abstract class SchSymbol {
  readonly x = input(0);
  readonly y = input(0);
  readonly dim = input(false);
  readonly highlight = input(false);

  readonly transform = computed(() => `translate(${this.x() * GRID} ${this.y() * GRID})`);
  readonly klass = computed(() =>
    ['sch', this.dim() ? 'sch--dim' : '', this.highlight() ? 'sch--hot' : '']
      .filter(Boolean)
      .join(' '),
  );
}

const SYMBOL_STYLES = `
  :host {
    display: contents;
  }
  .stroke,
  .fill {
    transition: opacity 160ms steps(2, end);
  }
  /* Dimming fades the drawing, never the text: dimmed strokes keep at least
     3:1 on the screen, and dimmed labels switch to the muted ink (at least
     6.5:1) instead of going transparent. */
  .sch--dim .stroke,
  .sch--dim .fill {
    opacity: 0.55;
  }
  .sch--dim .label,
  .sch--dim .accent {
    fill: var(--pix-screen-muted, var(--muted));
  }
  @media (prefers-reduced-motion: reduce) {
    .stroke,
    .fill {
      transition: none;
    }
  }
  .stroke {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: square;
    stroke-linejoin: miter;
  }
  .fill {
    fill: currentColor;
  }
  .sch--hot {
    color: var(--pix-hot, var(--copper));
  }
  /* 4, not 3: an even width on whole-unit coordinates keeps both edges on
     unit boundaries, so crispEdges cannot round it to 2 or 4 unpredictably. */
  .sch--hot .stroke {
    stroke-width: 4;
  }
  .label,
  .value {
    font-family: var(--pix-font, var(--mono));
    font-size: var(--pix-sch-text, 10px);
  }
  .label {
    fill: currentColor;
  }
  .value {
    fill: var(--pix-screen-muted, var(--muted));
  }
  .sch--hot .value {
    fill: currentColor;
  }
`;

/**
 * For symbols whose drawing is several overlapping elements (a square cap over
 * a filled column, a lead over a coil): wrap the drawing in `g.art` and it dims
 * as one layer at the same 0.55, so overlaps do not composite into darker seams.
 */
const ART_STYLES = `
  .art {
    transition: opacity 160ms steps(2, end);
  }
  .sch--dim .art {
    opacity: 0.55;
  }
  .sch--dim .art .stroke,
  .sch--dim .art .fill {
    opacity: 1;
  }
  @media (prefers-reduced-motion: reduce) {
    .art {
      transition: none;
    }
  }
`;

/** The vertical resistor's leads and body, shared with schPot so the two never drift. */
const RESISTOR_V = 'M0 0 v10 M-9 10 h18 v20 h-18 z M0 30 v10';

/**
 * IEC box resistor. Horizontal: 5 grid units long, pins at (0, 0) and (50, 0),
 * a 30 × 18 body from x = 10 to 40. Vertical: 4 grid units long, pins at (0, 0)
 * and (0, 40), an 18 × 20 body from y = 10 to 30. Each lead ends on the grid
 * line where the body's edge starts, so lead and body always meet.
 */
@Component({
  selector: 'svg:g[schResistor]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:path class="stroke" [attr.d]="path()" />
      @if (vertical()) {
        <svg:text class="label" x="14" y="17">{{ name() }}</svg:text>
        <svg:text class="value" x="14" y="29">{{ value() }}</svg:text>
      } @else {
        <svg:text class="label" x="25" y="-14" text-anchor="middle">{{ name() }}</svg:text>
        <svg:text class="value" x="25" y="26" text-anchor="middle">{{ value() }}</svg:text>
      }
    </svg:g>
  `,
  styles: SYMBOL_STYLES,
})
export class SchResistor extends SchSymbol {
  readonly name = input('R');
  readonly value = input('');
  readonly vertical = input(false);

  protected readonly path = computed(() =>
    this.vertical() ? RESISTOR_V : 'M0 0 h10 M10 -9 h30 v18 h-30 z M40 0 h10',
  );
}

export type SchInductorKind = 'air' | 'cored';

/** Hump starts along the coil: four humps, 8 units each, from 9 (or 4) on. */
const HUMPS_H = [9, 17, 25, 33];
const HUMPS_V = [4, 12, 20, 28];

/**
 * IEC inductor (A1 module 01): a coil of four humps, drawn as stepped arches
 * of whole-unit runs rather than circles. Same footprint as `schResistor`:
 * horizontal 5 grid units, pins at (0, 0) and (50, 0), humps above the axis;
 * vertical 4 units, pins at (0, 0) and (0, 40), humps to the right.
 *
 * Each hump is 8 units wide and 6 tall: a 4-unit stub off the axis, a 2-unit
 * step, a 4-unit crown, and back down to the axis at its end, so where two
 * humps meet the cusp reads as a short stub, the pixel form of touching humps.
 *
 * `cored` adds two straight 32-unit lines alongside the coil (the IEC mark
 * for a magnetic core) and moves the name past them. Nothing hangs below (or
 * left of) the axis except the value, horizontally.
 *
 * Three stroked paths: `lead` (pin to coil, butt caps so a thick lead ends
 * flush inside the coil's first stub), `coil` and `core`. A highlight
 * thickens only the leads to 4 (the non-colour cue); the coil and core keep
 * 2. At 4 the coil's 2-unit details close up and it reads as a toothed bar,
 * and the core's two lines, 4 apart, merge into one; no hump geometry inside
 * the 50 × 0 / 0 × 40 footprint stays open at 4. The drawing dims as one
 * layer (`ART_STYLES`), so the lead–coil overlaps leave no seam.
 */
@Component({
  selector: 'svg:g[schInductor]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:g class="art">
        <svg:path class="stroke lead" [attr.d]="leads()" />
        <svg:path class="stroke coil" [attr.d]="coil()" />
        @if (kind() === 'cored') {
          <svg:path class="stroke core" [attr.d]="core()" />
        }
      </svg:g>
      @if (vertical()) {
        <svg:text class="label" [attr.x]="textX()" y="17">{{ name() }}</svg:text>
        <svg:text class="value" [attr.x]="textX()" y="29">{{ value() }}</svg:text>
      } @else {
        <svg:text class="label" x="25" [attr.y]="nameY()" text-anchor="middle">
          {{ name() }}
        </svg:text>
        <svg:text class="value" x="25" y="16" text-anchor="middle">{{ value() }}</svg:text>
      }
    </svg:g>
  `,
  styles: `
    ${SYMBOL_STYLES}
    ${ART_STYLES}
    .stroke.lead {
      stroke-linecap: butt;
    }
    .sch--hot .stroke.coil,
    .sch--hot .stroke.core {
      stroke-width: 2;
    }
  `,
})
export class SchInductor extends SchSymbol {
  readonly kind = input<SchInductorKind>('air');
  readonly vertical = input(false);
  readonly name = input('L');
  readonly value = input('');

  protected readonly leads = computed(() =>
    this.vertical() ? 'M0 0 V4 M0 36 V40' : 'M0 0 H9 M41 0 H50',
  );

  protected readonly coil = computed(() =>
    this.vertical()
      ? 'M0 4 ' + HUMPS_V.map((y) => `H4 V${y + 2} H6 V${y + 6} H4 V${y + 8} H0`).join(' ')
      : 'M9 0 ' + HUMPS_H.map((x) => `V-4 H${x + 2} V-6 H${x + 6} V-4 H${x + 8} V0`).join(' '),
  );

  protected readonly core = computed(() =>
    this.vertical() ? 'M10 4 V36 M14 4 V36' : 'M9 -10 H41 M9 -14 H41',
  );

  protected readonly cored = computed(() => this.kind() === 'cored');
  /** Vertical text x: beside the coil, or beside the core lines. */
  protected readonly textX = computed(() => (this.cored() ? 20 : 12));
  /** Horizontal name baseline: above the coil, or above the core lines. */
  protected readonly nameY = computed(() => (this.cored() ? -20 : -12));
}

export type SchPotKind = 'pot' | 'variable';

/**
 * Potentiometer or variable resistor (A1 module 01) on the vertical resistor's
 * body: pins at (0, 0) and (0, 40). Vertical only for now: a horizontal pot's
 * wiper pin would land at x = 25, off the grid, so that form waits for the
 * first lesson that needs it.
 *
 * `pot` (three terminals) adds the wiper: a wire from the third pin at
 * (30, 20) to x = 16 and a pixel arrowhead of three filled 2-unit columns
 * pointing left, its tip on the body's right edge. The name and value go on
 * the left, out of the wiper's way.
 *
 * `variable` (two terminals) draws the IEC oblique arrow through the body,
 * (−12, 32) to (12, 8), the one diagonal in the library (crispEdges steps it
 * like a pixel line), with a filled pixel chevron at its head. Text right.
 *
 * Filled parts keep their size when a highlight thickens the strokes to 4.
 * The drawing dims as one layer (`ART_STYLES`): the wiper's square cap
 * overlaps the arrowhead's last column, which would otherwise dim to a seam.
 */
@Component({
  selector: 'svg:g[schPot]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:g class="art">
        <svg:path class="stroke" [attr.d]="path()" />
        @if (kind() === 'pot') {
          <svg:rect class="fill" x="10" y="19" width="2" height="2" />
          <svg:rect class="fill" x="12" y="17" width="2" height="6" />
          <svg:rect class="fill" x="14" y="15" width="2" height="10" />
        } @else {
          <svg:path class="fill" d="M6 6 H14 V14 H12 V8 H6 Z" />
        }
      </svg:g>
      @if (kind() === 'pot') {
        <svg:text class="label" x="-14" y="17" text-anchor="end">{{ name() }}</svg:text>
        <svg:text class="value" x="-14" y="29" text-anchor="end">{{ value() }}</svg:text>
      } @else {
        <svg:text class="label" x="16" y="17">{{ name() }}</svg:text>
        <svg:text class="value" x="16" y="29">{{ value() }}</svg:text>
      }
    </svg:g>
  `,
  styles: `
    ${SYMBOL_STYLES}
    ${ART_STYLES}
  `,
})
export class SchPot extends SchSymbol {
  readonly kind = input<SchPotKind>('pot');
  readonly name = input('R');
  readonly value = input('');

  protected readonly path = computed(
    () => `${RESISTOR_V} ${this.kind() === 'pot' ? 'M16 20 H30' : 'M-12 32 L12 8'}`,
  );
}

/**
 * Capacitor: two plates, drawn vertically with pins top and bottom. `plus`
 * marks the top plate as the + side of a polarised part (an electrolytic),
 * beside the top lead as on `schSource`. Off by default: ceramic and film
 * parts have no polarity.
 */
@Component({
  selector: 'svg:g[schCapacitor]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:path class="stroke" d="M0 0 v14 M-11 14 h22 M-11 22 h22 M0 22 v14" />
      @if (plus()) {
        <svg:text class="label" x="-8" y="10" text-anchor="end">+</svg:text>
      }
      <svg:text class="label" x="16" y="16">{{ name() }}</svg:text>
      <svg:text class="value" x="16" y="28">{{ value() }}</svg:text>
    </svg:g>
  `,
  styles: SYMBOL_STYLES,
})
export class SchCapacitor extends SchSymbol {
  readonly name = input('C');
  readonly value = input('');
  readonly plus = input(false);
}

/** DC source: long plate positive, short plate negative, pins top and bottom. */
@Component({
  selector: 'svg:g[schSource]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:path
        class="stroke"
        d="M0 0 v12 M-12 12 h24 M-6 19 h12 M-12 26 h24 M-6 33 h12 M0 33 v12"
      />
      <svg:text class="label" x="-18" y="8" text-anchor="end">+</svg:text>
      <svg:text class="value" x="18" y="26">{{ value() }}</svg:text>
    </svg:g>
  `,
  styles: SYMBOL_STYLES,
})
export class SchSource extends SchSymbol {
  readonly value = input('');
}

export type SchBatteryKind = 'cell' | 'battery';

/**
 * IEC cell or battery: a long thin plate (+) over a short thick plate (−).
 * Vertical only: 4 grid units long like the vertical resistor and meter, pins
 * at (0, 0) and (0, 40), so both land on the grid (unlike schSource's 45).
 * The long plate and the top pin are always the + side.
 *
 * `cell` is one plate pair. `battery` (several cells in one case, such as a
 * 9 V) is two pairs joined by a dotted link, the IEC way of drawing a battery
 * of cells. The short plates are 12 × 4 filled rects, so they stay 4 thick
 * when a highlight thickens the stroked parts from 2 to 4.
 *
 * The drawing dims as one layer (`ART_STYLES`): the bottom lead's square cap
 * reaches 1 unit (2 when highlighted) into the last short plate, which would
 * otherwise dim to a seam.
 */
@Component({
  selector: 'svg:g[schBattery]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:g class="art">
        @if (kind() === 'battery') {
          <svg:path class="stroke" d="M0 0 V6 M-12 6 H12 M-12 26 H12 M0 34 V40" />
          <svg:rect class="fill" x="-6" y="10" width="12" height="4" />
          <svg:rect class="fill" x="-1" y="16" width="2" height="2" />
          <svg:rect class="fill" x="-1" y="20" width="2" height="2" />
          <svg:rect class="fill" x="-6" y="30" width="12" height="4" />
        } @else {
          <svg:path class="stroke" d="M0 0 V16 M-12 16 H12 M0 26 V40" />
          <svg:rect class="fill" x="-6" y="22" width="12" height="4" />
        }
      </svg:g>
      @if (plus()) {
        <svg:text class="label" x="-18" y="8" text-anchor="end">+</svg:text>
      }
      @if (name()) {
        <svg:text class="label" x="16" y="17">{{ name() }}</svg:text>
      }
      @if (value()) {
        <svg:text class="value" x="16" y="29">{{ value() }}</svg:text>
      }
    </svg:g>
  `,
  styles: `
    ${SYMBOL_STYLES}
    ${ART_STYLES}
  `,
})
export class SchBattery extends SchSymbol {
  readonly kind = input<SchBatteryKind>('cell');
  readonly name = input('');
  readonly value = input('');
  readonly plus = input(true);
}

/**
 * Dashed enclosure: what is inside this outline is one thing seen from its
 * terminals (a real battery around its model, a divider around its Thévenin
 * equivalent). `w` and `h` are grid units; the outline's corner is at the
 * symbol's (x, y). Draw it first in the canvas so the parts sit on top.
 *
 * The dash array is an attribute (so a spec can read it) and the caps are
 * butt: the square caps of the other strokes would lengthen each 6-unit dash
 * by 2 and close the 4-unit gaps.
 */
@Component({
  selector: 'svg:g[schBox]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:path class="stroke box" [attr.d]="path()" stroke-dasharray="6 4" />
      @if (name()) {
        <svg:text class="label" x="4" y="-4">{{ name() }}</svg:text>
      }
    </svg:g>
  `,
  styles: `
    ${SYMBOL_STYLES}
    .stroke.box {
      stroke-linecap: butt;
    }
  `,
})
export class SchBox extends SchSymbol {
  readonly w = input.required<number>();
  readonly h = input.required<number>();
  readonly name = input('');

  protected readonly path = computed(() => `M0 0 H${this.w() * GRID} V${this.h() * GRID} H0 Z`);
}

export type SchMeterKind = 'V' | 'A' | 'Ω';

/**
 * Meter: a round body with V, A or Ω inside. Vertical (the default): 4 grid
 * units long like the vertical resistor, pins at (0, 0) and (0, 40), body
 * centred on (0, 20). Horizontal: 5 units long, pins at (0, 0) and (50, 0),
 * body from x = 13 to 37. `plus` marks the first pin (top or left) as the
 * meter's + terminal.
 *
 * The body is a 24 × 24 staircase of whole-unit steps rather than a `<circle>`,
 * so it stays crisp and still reads as round at label size.
 *
 * The letter is drawn text in the pixel font (Ω falls back to JetBrains Mono),
 * so it takes the hot colour and the dimmed muted ink like any other label.
 * Its baseline sits 4 units below the body's centre, which centres VT323's
 * 8-unit capitals at 14 units of text (1 unit high at the phone size, 16).
 * The fallback Ω is taller (11–12 units), so it sits 2 units lower.
 */
@Component({
  selector: 'svg:g[schMeter]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:path class="stroke" [attr.d]="path()" />
      @if (vertical()) {
        <svg:text class="label" x="0" [attr.y]="20 + baseline()" text-anchor="middle">
          {{ kind() }}
        </svg:text>
        @if (plus()) {
          <svg:text class="label" x="-8" y="6" text-anchor="end">+</svg:text>
        }
        <svg:text class="label" x="16" y="17">{{ name() }}</svg:text>
        <svg:text class="value" x="16" y="29">{{ value() }}</svg:text>
      } @else {
        <svg:text class="label" x="25" [attr.y]="baseline()" text-anchor="middle">
          {{ kind() }}
        </svg:text>
        @if (plus()) {
          <svg:text class="label" x="6" y="-6" text-anchor="middle">+</svg:text>
        }
        <svg:text class="label" x="25" y="-16" text-anchor="middle">{{ name() }}</svg:text>
        <svg:text class="value" x="25" y="28" text-anchor="middle">{{ value() }}</svg:text>
      }
    </svg:g>
  `,
  styles: SYMBOL_STYLES,
})
export class SchMeter extends SchSymbol {
  readonly kind = input<SchMeterKind>('V');
  readonly vertical = input(true);
  readonly name = input('');
  readonly value = input('');
  readonly plus = input(false);

  /** The letter's baseline below the body's centre. */
  protected readonly baseline = computed(() => (this.kind() === 'Ω' ? 6 : 4));

  protected readonly path = computed(() =>
    this.vertical()
      ? 'M0 0 v8 M0 32 v8 ' +
        'M-4 8 H4 V10 H8 V12 H10 V16 H12 V24 H10 V28 H8 V30 H4 V32 ' +
        'H-4 V30 H-8 V28 H-10 V24 H-12 V16 H-10 V12 H-8 V10 H-4 Z'
      : 'M0 0 H13 M37 0 H50 ' +
        'M21 -12 H29 V-10 H33 V-8 H35 V-4 H37 V4 H35 V8 H33 V10 H29 V12 ' +
        'H21 V10 H17 V8 H15 V4 H13 V-4 H15 V-8 H17 V-10 H21 Z',
  );
}

@Component({
  selector: 'svg:g[schGround]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:path class="stroke" d="M0 0 v8 M-11 8 h22 M-7 14 h14 M-3 20 h6" />
    </svg:g>
  `,
  styles: SYMBOL_STYLES,
})
export class SchGround extends SchSymbol {}

/** Open terminal: a labelled node you would clip a probe to. Drawn as a hollow square pad. */
@Component({
  selector: 'svg:g[schTerminal]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:rect class="stroke" x="-4" y="-4" width="8" height="8" />
      <svg:text
        class="label"
        [attr.x]="right() ? 10 : -10"
        [attr.text-anchor]="right() ? 'start' : 'end'"
        y="4"
      >
        {{ name() }}
      </svg:text>
    </svg:g>
  `,
  styles: SYMBOL_STYLES,
})
export class SchTerminal extends SchSymbol {
  readonly name = input('');
  readonly right = input(false);
}

/** Solid dot (a square pixel block) marking a real electrical junction, as opposed to a crossing. */
@Component({
  selector: 'svg:g[schJunction]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:rect class="fill" x="-3" y="-3" width="6" height="6" />
    </svg:g>
  `,
  styles: SYMBOL_STYLES,
})
export class SchJunction extends SchSymbol {}

export type SchDirection = 'right' | 'down' | 'left' | 'up';

const ROTATION: Record<SchDirection, number> = { right: 0, down: 90, left: 180, up: 270 };

/**
 * Current arrow: a pixel arrowhead sat on a wire, pointing the way
 * conventional current actually flows, with its name beside it. Place it on
 * the wire at (x, y); a widget flips `dir` with the sign of the current, so
 * the drawing never claims a direction the numbers contradict.
 *
 * The head is a 12 × 12 staircase of 2-unit columns, so it stays crisp at any
 * of the four quarter turns. `off` (no current) drops the head and keeps the
 * name, because a branch with no current has no direction to show.
 */
@Component({
  selector: 'svg:g[schCurrent]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      @if (!off()) {
        <svg:path
          class="fill"
          [attr.transform]="'rotate(' + rotation() + ')'"
          d="M-6 -6h2v12h-2z M-4 -5h2v10h-2z M-2 -4h2v8h-2z M0 -3h2v6h-2z M2 -2h2v4h-2z M4 -1h2v2h-2z"
        />
      }
      @if (vertical()) {
        <svg:text class="label" x="10" y="5">{{ name() }}</svg:text>
      } @else {
        <svg:text class="label" x="0" y="-12" text-anchor="middle">{{ name() }}</svg:text>
      }
    </svg:g>
  `,
  styles: SYMBOL_STYLES,
})
export class SchCurrent extends SchSymbol {
  readonly dir = input<SchDirection>('right');
  readonly name = input('I');
  readonly off = input(false);

  protected readonly rotation = computed(() => ROTATION[this.dir()]);
  /** A vertical wire takes its label to the right; a horizontal one, above. */
  protected readonly vertical = computed(() => this.dir() === 'up' || this.dir() === 'down');
}

/**
 * A wire. `d` is an ordinary SVG path in grid units multiplied by GRID by the
 * caller, and `flow` animates a dashed overlay along it at a speed proportional
 * to the current — the cheapest way to make a current path legible.
 *
 * The dashes are square blocks (4 on, 10 off, butt caps) that jump 4 units per
 * step instead of gliding: steps(7) over a 28-unit cycle, i.e. two dash periods,
 * so the loop is seamless.
 */
@Component({
  selector: 'svg:g[schWire]',
  template: `
    <svg:g [attr.class]="klass()">
      <svg:path class="stroke" [attr.d]="d()" />
      @if (flow() > 0) {
        <svg:path class="flow" [attr.d]="d()" [style.animation-duration.s]="duration()" />
      }
    </svg:g>
  `,
  styles: `
    ${SYMBOL_STYLES}
    .flow {
      fill: none;
      stroke: var(--pix-flow, var(--copper));
      stroke-width: 4;
      stroke-linecap: butt;
      stroke-linejoin: miter;
      stroke-dasharray: 4 10;
      animation-name: sch-flow;
      animation-timing-function: steps(7, end);
      animation-iteration-count: infinite;
    }
    @keyframes sch-flow {
      to {
        stroke-dashoffset: -28;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .flow {
        animation: none;
      }
    }
  `,
})
export class SchWire extends SchSymbol {
  readonly d = input.required<string>();
  /** Normalised 0..1 current; 0 hides the animation entirely. */
  readonly flow = input(0);

  protected readonly duration = computed(() => {
    const normalised = Math.min(1, Math.max(0, this.flow()));
    return normalised <= 0 ? 0 : 2.4 - normalised * 2;
  });
}

@Component({
  selector: 'svg:g[schLabel]',
  template: `
    <svg:g [attr.transform]="transform()" [attr.class]="klass()">
      <svg:text [attr.class]="accent() ? 'accent' : 'label'" [attr.text-anchor]="anchor()">
        {{ text() }}
      </svg:text>
    </svg:g>
  `,
  styles: `
    ${SYMBOL_STYLES}
    .accent {
      font-family: var(--pix-font, var(--mono));
      font-size: var(--pix-sch-text, 10px);
      fill: var(--pix-hot, var(--copper));
    }
  `,
})
export class SchLabel extends SchSymbol {
  readonly text = input('');
  readonly accent = input(false);
  readonly anchor = input<'start' | 'middle' | 'end'>('start');
}

export const SCHEMATIC = [
  SchCanvas,
  SchResistor,
  SchInductor,
  SchPot,
  SchCapacitor,
  SchSource,
  SchBattery,
  SchBox,
  SchMeter,
  SchGround,
  SchTerminal,
  SchJunction,
  SchCurrent,
  SchWire,
  SchLabel,
] as const;
