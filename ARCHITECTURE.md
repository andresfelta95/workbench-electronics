# Architecture

How this codebase is put together, what every dependency is for, and what
happens between a Markdown file on disk and a lesson in someone's browser.

Companion to `README.md`, which covers day-to-day workflow. This document is the
reference.

---

## 1. The shape of the thing

**There is no runtime backend.** That is the single most important fact about
this project, and everything else follows from it.

The site is compiled to static HTML at build time — every route, in both
languages, written to its own `index.html`. At runtime nginx serves files off a
disk and nothing else happens on a server. No Node process, no database, no API,
no session store.

That is a deliberate trade. What it costs: no personalisation, no user accounts,
no server-side search. What it buys:

- **Speed.** A route is a file. First byte is a disk read.
- **Indexability.** Search engines get complete HTML with the lesson text and
  the instrument's initial state already rendered, not an empty shell.
- **Operational silence.** Nothing to crash at 3am, nothing to patch, nothing
  to back up. The container is 128 MB of nginx serving about 2 MB of output.
- **Cost.** It runs in the noise of an existing home server.

So when this document says "backend", it means the **build-time backend**: a
Node pipeline and a prerender pass that together do the work a server would
otherwise do on every request. Section 5 covers it in detail.

---

## 2. Dependency inventory

Nine runtime dependencies, eight build dependencies. Every one is load-bearing —
the scaffold's `express`, `@types/express` and `@angular/forms` were removed
once the project committed to static output, because nothing imported them.

### Runtime

| Package | Version | What it does here |
|---|---|---|
| `@angular/core` | 22.1.5 | The framework. Used in **zoneless** mode: no `zone.js`, change detection driven entirely by signals. |
| `@angular/common` | 22.1.5 | `DOCUMENT`, `isPlatformBrowser`, `Intl`-adjacent pipes. Small surface here. |
| `@angular/compiler` | 22.1.5 | Template compilation. Ahead-of-time at build; present at runtime for dev tooling. |
| `@angular/platform-browser` | 22.1.5 | Bootstrapping, `Title` and `Meta` services (used by `Seo`), hydration with event replay. |
| `@angular/router` | 22.1.5 | Routing, route params bound to component inputs, the guard and the resolver. |
| `@angular/ssr` | 22.1.7 | `RenderMode.Prerender`, `getPrerenderParams`, `provideServerRendering`. Build-time only in practice. |
| `@angular/platform-server` | 22.1.5 | The renderer `@angular/ssr` drives during prerendering. Never ships to the browser. |
| `rxjs` | 7.8.2 | Exactly one import: `filter` over `router.events` in `RouteState`. Everything else is signals. |
| `tslib` | 2.3.x | TypeScript helper runtime. |

### Build

| Package | Version | What it does here |
|---|---|---|
| `@angular/build` | 22.1.7 | The esbuild-based application builder. Bundling, code splitting, prerendering. |
| `@angular/cli` | 22.1.7 | `ng build`, `ng serve`, schematics. |
| `@angular/compiler-cli` | 22.1.5 | AOT template compiler. |
| `typescript` | 6.0.3 | Strict mode, with Angular's strict template checking on top. |
| `marked` | 16.4.2 | Markdown → HTML inside the content pipeline. Never ships to the browser. |
| `gray-matter` | 4.0.3 | YAML front matter parsing in the content pipeline. Node-only. |
| `@types/node` | 20.x | Types for the pipeline script. |
| `prettier` | 3.8.x | Formatting. |
| `vitest` | 4.x | Unit-test runner behind `ng test` (`@angular/build:unit-test`). Specs only, never shipped. |
| `jsdom` | 27.x | The DOM the unit tests run in, so `pnpm test:ci` needs no browser. |

**Nothing else.** No component library, no CSS framework, no state management
library, no chart library, no icon package, no analytics, no font package. The
design system is ~300 lines of global CSS custom properties and prose styles,
plus a ~390-line pixel-art skin scoped to the instruments
(`src/styles/_pixel.scss`, see `docs/DESIGN-PIXEL-ART.md`); the instruments draw
themselves with SVG and arithmetic. The only external network request the site
makes is to Google Fonts.

### Toolchain

- **Node 22** — pinned in `.nvmrc` and `engines`. Angular 22 requires
  `>=22.22.3`; the host server's default is Node 20, so the project pins its own.
- **pnpm 9.15.0** — pinned in `packageManager`. Unpinned, corepack pulls pnpm 11,
  which demands Node 22 and breaks builds on any image that has less.

---

## 3. Directory map

```
electronics/
├── content/                    ← lesson source, the thing you actually edit
│   ├── en/00-fundamentals/
│   │   ├── _module.md          ← module title, slug, summary
│   │   ├── 01-ohms-law.md
│   │   ├── 02-series-and-parallel.md
│   │   ├── 03-voltage-divider.md
│   │   ├── 04-kirchhoff.md
│   │   ├── 05-multimeter.md
│   │   ├── 06-power-and-heat.md
│   │   └── 07-real-sources.md
│   ├── es/00-fundamentals/     ← same ids, translated slugs and prose
│   ├── en/01-passives/
│   │   ├── _module.md
│   │   └── 01-real-resistors.md
│   ├── es/01-passives/         ← likewise; modules 02–11 hold only _module.md so far
│   ├── bibliography.yaml       ← every source, keyed by id; lessons cite ids
│   └── LICENSE                 ← CC BY-SA 4.0, content only
│
├── tools/
│   ├── build-content.mjs       ← the content compiler (748 lines)
│   ├── lesson-html.mjs         ← its pure text steps: Markdown, anchors, lesson links, reading time
│   ├── widget-props.mjs        ← each widget's registered type and known props, read from src
│   ├── check-glyphs.mjs        ← build gate: instrument text vs the pixel font stack
│   ├── glyph-coverage.json     ← committed coverage table check-glyphs reads
│   ├── glyph-coverage-gen.mjs  ← regenerates glyph-coverage.json
│   ├── contrast-table.mjs      ← regenerates / checks the DESIGN-PIXEL-ART contrast table
│   └── axe-check.mjs           ← axe over every prerendered route (needs AXE_TOOLS_DIR)
│
├── docs/                       ← roadmap, review, bibliography, pixel-art design notes
│   └── briefs/                 ← one instrument brief per widget type (ROADMAP §3 step 2)
│
├── src/
│   ├── index.html              ← shell: fonts, theme switch script
│   ├── main.ts                 ← browser bootstrap
│   ├── main.server.ts          ← prerender bootstrap
│   ├── styles.scss             ← design tokens + prose typography (global)
│   ├── styles/_pixel.scss      ← instrument skin, scoped to .pix
│   │
│   └── app/
│       ├── app.ts/.html/.scss  ← shell: masthead, language switch, theme, footer
│       ├── app.routes.ts       ← route table, one branch per language
│       ├── app.routes.server.ts← prerender parameters, derived from content
│       ├── app.config.ts       ← providers
│       ├── app.config.server.ts
│       │
│       ├── core/               ← services and pure logic (895 lines, plus 628 lines of specs)
│       ├── i18n/ui.ts          ← every UI string, both languages (1017 lines)
│       ├── lesson/             ← the Markdown → components renderer (753 lines, plus 338 lines of specs)
│       ├── pages/              ← the five routed views (1136 lines)
│       ├── schematic/          ← SVG symbol library (724 lines, plus a 928-line spec)
│       ├── ui/                 ← panel, control, readout, curve, histogram primitives (1457 lines, plus 746 lines of specs)
│       │   ├── curve.ts        ← app-curve: static XY plot (00-07), with curve.spec.ts
│       │   └── histogram.ts    ← app-histogram: static histogram (01-01), with histogram.spec.ts
│       ├── widgets/            ← the instruments and figures (5701 lines, plus 2541 lines of specs)
│       │   ├── cap-holdup/     ← 01-02's instrument; arithmetic in cap-holdup-math.ts + spec
│       │   ├── datasheet-figure/ ← 01-05's figure, a made-up datasheet; numbers in datasheet-figure-math.ts, one spec
│       │   ├── inductor-derating/ ← 01-04's instrument; data table in inductor-derating-math.ts + spec
│       │   ├── mlcc-derating/  ← 01-03's instrument; data table in mlcc-derating-math.ts + spec
│       │   ├── thevenin/       ← 00-07's instrument; arithmetic in thevenin-math.ts + spec
│       │   └── tolerance-spread/ ← 01-01's instrument; arithmetic in tolerance-spread-math.ts + spec
│       └── content-generated/  ← BUILD OUTPUT, git-ignored
│
├── .github/workflows/build.yml ← CI: build, unit tests + contrast, axe (§5.5)
├── Dockerfile                  ← two stages: node builder, nginx runtime
├── nginx.conf                  ← routing, caching, headers
├── LICENSE                     ← MIT, code only
└── ARCHITECTURE.md             ← this file
```

Roughly 12,900 lines of source, plus ~44,900 words of lesson prose so far
(8,500 and ~28,000 before 01-01).

---

## 4. Frontend in detail

### 4.1 Change detection: zoneless signals

The application runs without `zone.js`. Nothing monkey-patches `setTimeout` or
`addEventListener` to guess when state changed; instead every piece of state is
a signal, and Angular re-renders exactly the views that read a signal that
changed.

This is why the instruments are cheap. Dragging a slider in the divider updates
one `signal`, which invalidates four `computed` values, which update six text
nodes and two SVG attributes. Nothing else in the page is even considered.

The pattern used throughout:

```ts
// Seeded from the lesson's directive, then owned by the reader.
protected readonly r1 = linkedSignal(() => parseValue(this.props()['r1'], 10000));

// Derived, never stored.
private readonly r2Effective = computed(() =>
  this.loaded() ? parallel(this.r2(), this.rLoad()) : this.r2(),
);
protected readonly vout = computed(() => {
  const r2 = this.r2Effective();
  return (this.vin() * r2) / (this.r1() + r2);
});
```

`linkedSignal` is doing real work there. The widget's initial values come from
the lesson author's `::widget{r1="10k"}` directive, but the reader must be able
to override them. A plain `signal` cannot be initialised from an input (inputs
do not exist at field-initialiser time); a `computed` cannot be written to.
`linkedSignal` is both: it derives from `props()`, and it accepts writes that
persist until the source changes — and `props` never changes after creation.

### 4.2 Routing and the bilingual URL scheme

There is no `:lang` parameter. The route table generates one static branch per
language from `LANGS`:

```
/                                  → LanguageGate      (prerendered, then forwards)
/en                                → HomePage
/en/:moduleSlug                    → ModulePage
/en/:moduleSlug/:lessonSlug        → LessonPage
/es …                              (same shape)
**                                 → NotFound
```

Three mechanisms make this work:

**`withComponentInputBinding()`** binds route params *and* route data straight
to component inputs, so `LessonPage` declares `lessonSlug = input.required<string>()`
and never touches `ActivatedRoute`.

**`paramsInheritanceStrategy: 'always'`** lets the child routes see the `lang`
their parent declared in route `data`.

**The `setLang` guard** runs before the component is constructed. This matters
more than it looks: `I18n` has to hold the right language *before the first
render*, or the prerendered Spanish page would be serialised with English
strings baked into it. A guard is the earliest hook that can guarantee it.

**Language-neutral ids.** Module and lesson directories are English and never
translated (`00-fundamentals/01-ohms-law`); only the `slug:` in the front matter
differs per language. `Content.translatePath()` maps a location to its
counterpart by walking ids, which is why the language switcher lands on the same
lesson instead of dumping the reader on the home page.

### 4.3 The lesson rendering path

A lesson JSON is an ordered array of typed blocks. `LessonBody` switches on the
tag:

| Block | Rendered as |
|---|---|
| `html` | `<div class="prose" [innerHTML]>` — Angular sanitises it. A block that opens a section also carries its `heading`, rendered as a real `<h2 [id]>`, because the sanitiser strips `id` |
| `callout` | A styled `<div role="note">` with a tone: note, warning, key, safety (not `<aside>`, which axe rejects inside `<main>`) |
| `widget` | A `<figure>` captioned "Interactive" and the instrument's name ("Figure" for the types in `FIGURES`), holding `WidgetHost`, which resolves and instantiates the component |

After the body, a lesson with `references:` gets a "Sources and further
reading" block ("Fuentes y lecturas recomendadas" in Spanish), built from the
entries the compiler resolved out of `content/bibliography.yaml`. On ES pages an
entry with a Spanish edition adds an "En español: …" line. It is a native
`<details>` with the heading and the count in its summary, closed by default;
the list is in the static HTML, and following the heading's anchor opens it,
Back and Forward included. Any other way into a lesson finds it closed.

**On this page.** `LessonToc` lists the body's `##` headings (`Lesson.headings`)
plus Sources. The page renders it twice and CSS shows one: from 1100 px a sticky
rail beside the 780 px instrument column, which marks the current section with
`aria-current`; below that a closed `<details>` under the header.

**Anchors.** With `<base href="/">` a bare `href="#id"` leaves the page, so
every in-page link, the skip link included, is a `routerLink` with a
`fragment`, whose href carries the page's path and works without JavaScript.
`--anchor-offset` in `styles.scss` keeps targets clear of the masthead: CSS uses
it as `scroll-margin-top`, and `App` passes it to the `ViewportScroller`, which
ignores scroll margins.

**Links in prose** are plain HTML from the compiler. `LessonBody` handles clicks
on links to the site's own pages and hands them to the router, leaving files,
`download` links and modified or middle clicks to the browser.

`WidgetHost` is the interesting one:

```ts
void this.pendingTasks.run(async () => {
  this.create(await loadWidget(type), props);
});
```

`PendingTasks.run()` is not optional. Without it, prerendering serialises the
page before the dynamic import resolves and the instrument is simply **missing
from the static HTML** — it only appears after hydration, which means search
engines and no-JS readers never see it. Registering the load as a pending task
makes the prerenderer wait.

In the browser the lesson's resolver loads its instruments alongside its text,
and `WidgetHost` creates one that is already loaded at once. The page then has
its full height when the router restores a scroll position on Back, or looks for
an anchor; an instrument arriving a frame later would push the text away. The
resolver waits at most 3 seconds for them (`INSTRUMENT_WAIT`), so a chunk that
never answers cannot hold back the lesson. After that `WidgetHost` waits for the
same download and draws the instrument when it comes. A chunk that fails is not
waited for: the lesson appears at once with the "failed to load" message in the
instrument's place. That message stays until the page is reloaded, because the
browser remembers a failed module (checked in Chromium).

The widget registry is a plain map of `type → () => import(...)`, so a lesson
downloads only the instruments it references. Each instrument is its own lazy
chunk of 5.0–22.8 kB (`tolerance-spread`, 15.5 kB, is inside that range).

**Figures.** A type listed in `FIGURES`, beside the registry, only shows
something: 01-05's `datasheet-figure` is an annotated datasheet of a part that
does not exist. It is registered, loaded and prerendered like an instrument, so
the page still has its full height at once. It is not called one: `LessonBody`
captions it "Figure" («Figura»), `WidgetHost` says that a figure failed to load,
and the module page and the reading time leave it out (`tools/widget-props.mjs`
reads the same list).

### 4.4 The instruments

Every widget honours one contract: `props = input<Record<string, string>>({})`.
That is the whole API surface between the content and the code, which is what
keeps the Markdown authorable.

Three shared primitives under `ui/` mean a new instrument is mostly arithmetic:

- **`Panel`** — the frame. Content-projects into four slots: `panelFigure`,
  `panelReadouts`, `panelControls`, and an optional `panelAction`. That is also
  the stacking order when narrow, so a phone shows the readings while the reader
  drags. Its
  `heading` (the nameplate) takes a string or runs of text, any of them
  accented, plus an optional `headingLabel` for the spoken form and an optional
  `headingAlt` that reserves room for the other form, so the nameplate never
  resizes (see "Nameplate formulas: the loaded divider" in
  `docs/DESIGN-PIXEL-ART.md`).
- **`Control`** — a labelled slider **paired with a text box**. The text box is
  not decoration: it is how a keyboard user operates the instrument, and how a
  reader reproduces the lesson's worked example exactly. On Enter or blur it
  always shows the formatted current value, so `5.2m` becomes `5.2 mA` and text
  that is not a number reverts. It handles logarithmic
  travel (right for resistance across five decades, wrong for a supply voltage)
  and optional snapping to the E24 series so only buyable values appear.
- **`Readout`** — one measured value with a label, optional note, and a semantic
  tone that colours it when a number crosses into trouble. A note that changes
  with the state can pass its other form as `noteAlt`: the window keeps room for
  both, so the panel never changes height (01-04).

Two smaller ones serve instruments that need a graph:

- **`Curve`** (`app-curve`, `ui/curve.ts`, added in 00-07) — a static XY plot:
  one series, log or linear x, linear y from 0, tick labels, axis titles and
  markers (hollow or filled, with an optional dashed guide to the x axis), and
  an optional `level` `{ at, label }`: a dashed horizontal line such as a
  threshold, labelled under its right end (01-02), or over it with
  `above: true` (01-03), and optional vertical `limits`
  `{ at, label, side, reached }`, such as a rated current: dashed until the
  present value reaches them, then solid and hot (01-04). It
  renders one `<svg role="img">` whose spoken `label` carries the headline
  numbers; nothing on it is interactive, so a widget drives it from an
  `app-control`. It is not ROADMAP A2's `app-trace` (cursors, scope and Bode
  traces), which may later absorb it.
- **`Histogram`** (`app-histogram`, `ui/histogram.ts`, added in 01-01) — a
  static histogram. Inputs: `w` and `h` in grid units; `xMin` and `xMax`, a
  linear range the bins span exactly; `counts`, equal-width bins low to high;
  `yMax`, the count at the plot top (larger counts are clamped; ≤ 0 or not
  finite draws no bars); `xTicks` (the same `CurveTick` shape as `app-curve`);
  `xTitle`; an optional `band` `{ lo, hi, label }`, two dashed full-height
  rules with the label centred above them, ends clamped to the range; and the
  spoken `label`. There is no y axis: the counts belong in the `label`, which
  is the `aria-label` of a `role="img"` SVG with no live region, and an empty
  `label` makes the plot decorative (`aria-hidden`). Margins are fixed, so a
  given `w × h` always has the same plot area. Any positive count draws a bar
  at least one unit tall, so a lone build is never rounded away. Drawing
  order: the axis first (its 2-unit stroke straddles the baseline and would
  hide a 1-unit bar), then the bars, then the band, so a bar straddling an
  end cannot hide its rule; ticks and the title last. It is a sibling of
  `app-curve`, not an extension of it, importing only `CurveTick`
  (`docs/briefs/tolerance-spread.md` D-13): bars and a band are a different
  data model, and A2 may absorb `app-curve` without them.

`core/interpolate.ts` reads a value off a maker's published curve, with
straight lines between the points and no answer (NaN) outside them;
`mlcc-derating` and `inductor-derating` share it.

`core/format.ts` holds the shared arithmetic: engineering notation with SI
prefixes (`formatSI`), locale-correct decimal separators (`4.5 V` / `4,5 V`),
log↔linear slider mapping, E24 snapping, and `parallel()`.

### 4.5 The schematic library

Circuits are components, not images. Symbols are **attribute selectors on
`svg:g`** so the markup stays valid SVG:

```html
<sch-canvas [w]="31" [h]="16">
  <svg:g schWire d="M40 30 H140" [flow]="current()" />
  <svg:g schResistor [x]="14" [y]="3" [vertical]="true"
         name="R1" [value]="text(r1())" [highlight]="step() === 2" />
  <svg:g schGround [x]="14" [y]="13" />
</sch-canvas>
```

Everything sits on a 10-unit grid. Symbols share an abstract base class giving
them `x`, `y`, `dim` and `highlight`. The library (`SCHEMATIC`) holds the
canvas and the resistor, inductor, potentiometer, capacitor, source, battery,
meter, box, ground, terminal, junction, current arrow, wire and label symbols.
The meter,
`svg:g[schMeter]`, is a round body with `V`, `A` or `Ω` inside (`kind`), drawn
vertical or horizontal, and is how the multimeter lesson puts a voltmeter or
ammeter into a circuit. The battery, `svg:g[schBattery]` (00-07), is the IEC
cell symbol, vertical only, + at the top: `kind="cell"` draws one long thin
plate over one short thick plate, `kind="battery"` two such pairs joined by a
dashed link. The box, `svg:g[schBox]` (00-07), is a dashed enclosure of `w` by
`h` units with an optional `name`, drawn first so the parts sit on top: what is
inside it is one thing seen from its terminals (a battery's model, or a divider
and its Thévenin equivalent).

The inductor, `svg:g[schInductor]` (01-01), has the resistor's footprint
(horizontal 5 units, vertical 4) and a coil of four humps drawn as stepped
arches of whole-unit runs, not circles; `kind="cored"` adds two straight core
lines alongside the coil. It is three stroked paths, lead, coil and core, and
**a highlight thickens the leads only**, to 4: at stroke 4 the coil's 2-unit
details close up into a toothed bar and the two core lines, 4 units apart,
merge, so a scoped rule keeps the coil and core at 2. The potentiometer,
`svg:g[schPot]` (01-01), sits on the vertical resistor's body (the two share
one path constant), vertical only: `kind="pot"` adds the wiper from a third
pin at (30, 20) with a pixel arrowhead, `kind="variable"` the IEC oblique
arrow through the body, the library's one diagonal. Both, and the battery,
draw inside a `g.art` layer that dims as one at the same 0.55 (`ART_STYLES`),
because their parts overlap (a lead over the coil, the wiper's square cap over
the arrowhead, the battery's bottom lead cap over its last plate) and dimming
each part alone would leave darker seams.
`schematic.spec.ts` renders the meter with `dim` and `highlight`, and covers
the battery, the box, the inductor (both kinds, both orientations) and the
potentiometer (both kinds).

> **Trap worth knowing.** That abstract base class **must** carry an
> `@Directive()` decorator. Without it Angular silently ignores every inherited
> input and the build fails with a misleading *"Can't bind to 'x' since it isn't
> a known property of `:svg:g`"*. This cost a build cycle to find.

What components buy over images: a drawing can highlight one part (`highlight`)
or dim the rest (`dim`); current animates along wires via a moving
`stroke-dasharray` at a speed proportional to the actual current; values update
live; and everything inherits `currentColor`, so one drawing works in both
themes with nothing exported twice.

### 4.6 Theming

Three states, not two. An explicit choice stamps `data-theme` on the root; the
default "system" setting stamps nothing and leaves only `prefers-color-scheme`.
`styles.scss` defines the full light palette on bare `:root`, redefines the
tokens under `@media (prefers-color-scheme: dark)` guarded by
`:root:not([data-theme="light"])`, and redefines them again under
`:root[data-theme="dark"]`. Components only ever read tokens.

A small inline script in `index.html` is the whole switch. It applies the stored
choice **before first paint**, so a dark-theme reader never sees a white flash,
and one listener on the document answers the button, so a click works at once,
also before the app starts or when it never does (§4.9). Angular draws the
button without a handler of its own, so event replay has no click to repeat. The
button holds both icons and `app.scss` shows one, by the conditions the palettes
use. Every `localStorage` access is wrapped in `try/catch` — private browsing
throws.

### 4.7 SEO

Handled by `core/seo.ts` on every navigation: title, description, Open Graph
tags, `canonical`, and — the one that matters here — `hreflang` alternates for
both languages plus `x-default`. The same lesson exists at two URLs; without the
alternates the two languages compete with each other in search results.

Because all of this runs during prerendering, the tags are in the static HTML,
not injected after hydration.

### 4.8 Bundle

| | Raw | Gzipped |
|---|---|---|
| `main.js` | 353 kB | **98 kB** |
| `styles.css` | 10.4 kB | 2.6 kB |
| Per-lesson chunk | 8.6–35.0 kB | 2.8–10.4 kB |
| Per-instrument chunk | 5.0–22.8 kB | 2.0–6.7 kB |

Gzipped figures are the build's "estimated transfer size" (2026-10-02, from
`pnpm build --verbose`, which lists every lazy chunk; per-lesson row updated
2026-10-21, when the lessons gained `references:`; per-lesson and
per-instrument rows updated 2026-10-28, with 00-05 and `meter-loading`, and
the per-lesson row again on 2026-10-28, with 00-06; `power-dissipation` is
6.3 kB / 2.6 kB, inside the per-instrument range; both rows updated
2026-10-30, with 00-07: its lesson chunks are 29.6 / 8.9 kB (EN) and
33.4 / 10.2 kB (ES), and `thevenin`, which bundles `app-curve`, is
22.8 / 6.7 kB; on 2026-11-04, with 01-01, its lesson chunks are
24.1 / 7.9 kB (EN) and 27.7 / 9.0 kB (ES) and `tolerance-spread`, which
bundles `app-histogram`, is 15.5 / 5.3 kB, all inside the ranges above; the
`main.js` row was re-measured the same day). The table was measured again on
2026-12-29, after headings, lesson links and "On this page", and its `main.js`
row on 2026-12-30, with the handling of failed downloads (§4.9) and again with
01-05; `datasheet-figure` is 8.6 / 3.2 kB. The other figures in this paragraph are history.

The initial bundle is Angular itself. Lessons and instruments are code-split and
fetched on demand.

### 4.9 When a script file does not download

Pages and lesson texts are lazy chunks with hashed names, and every deploy
replaces them. A tab opened before a deploy therefore asks for files that are
gone, and any download can fail on a bad connection. The router then gives up on
the navigation. `handleFailedNavigation` (`core/failed-navigation.ts`, passed to
`withNavigationErrorHandler`) decides what the reader gets:

| Navigation that failed | What happens |
|---|---|
| The first one of a page load | The prerendered page stays, with its address, title and language, and `LoadFailed` (`core/load-failed.ts`) says at the bottom of the window that part of it did not load, with a button to reload |
| A link | A normal full page load of the address, query and anchor included. HTML is `no-cache` (§5.3), so this brings the new version |
| Back or Forward | A reload: the browser is already at the address, so the history stays as it was |

- **No loop is possible, and nothing is stored to prevent one.** Only a later
  navigation loads a page, and the page it loads starts again at its first one,
  which never does. The first navigation never reloads the page: its HTML is
  fresh already, so the reader decides when to try again.
- **One exception on a first load.** A reader who follows an in-page link before
  the app has started makes the router count that as a second navigation. If the
  page's chunk is missing too, the page is then loaded again by itself, once.
  The new load is at the anchor, starts at its own first navigation, and shows
  the message.
- **The first page is kept because the app has not started.**
  `withEnabledBlockingInitialNavigation()` (`core/app-router.ts`) holds the app back until the first
  page's chunks are here. Without it Angular starts at once, and when the
  navigation fails it removes the prerendered page and sets the address to `/`.
  After a failure the router is switched off, so every link is a plain link, and
  a `popstate` listener reloads when Back or Forward leads to another page. In
  development Angular logs NG05001, "a contradiction" with hydration; it is only
  a warning.
- **Before the app starts the page is plain HTML.** That lasts until those chunks
  arrive (instruments are waited for at most 3 s). The theme button does not need
  the app (§4.6). A header link clicked in that time is a full page load. Angular
  also replays an early click once the page is stable, which a late instrument
  delays: after an early click on an in-page link, the page can scroll back to
  its target then.
- **The handler throws the error again.** That sends it to the console, and
  stops the router from putting the previous address back, which on Back would
  overwrite a history entry.
- **It does not ask what kind of error it was.** Browsers word a failed download
  differently, and a file cut short is a syntax error. A real bug in a resolver
  takes the same path and also reaches the console.
- **In the prerenderer it does nothing**, so a page that cannot be produced still
  fails the build.
- If `main.js` itself, or a file it needs, is missing, nothing runs: the static
  page stays, without a message. A failed instrument alone is `WidgetHost`'s
  business (§4.3).

---

## 5. Backend in detail

Three things stand in for a server. Two run at build time; one runs in
production and does nothing but serve files.

### 5.1 The content compiler — `tools/build-content.mjs`

A 737-line Node script, the only genuinely custom "backend" in the project. It
runs before every build. Its pure text steps live in `tools/lesson-html.mjs`,
which the unit tests import.

**Input:** `content/{lang}/{moduleId}/{lessonId}.md`

**What it does:**

1. Reads front matter with `gray-matter`, validating that required fields exist
   and failing loudly with the file path when one is missing.
2. Scans each lesson **line by line** — not with a global regex — so it can
   track fence state and never interpret a directive inside a fenced code block.
3. Splits the prose into ordered blocks, converting `::widget{...}` directives
   and `:::note … :::` callouts into typed structures and running everything
   else through `marked`. Each widget is checked against
   `tools/widget-props.mjs` (§5.5): an unregistered type, an unknown prop, a
   non-numeric value for a numeric prop, or a duplicate or unparsable
   attribute fails the build, as does a malformed `::widget` line outside a
   fence (`<file>:<line>: malformed ::widget directive`) or inside a callout.
   Along the way it:
   - marks a paragraph that is exactly one code span as `<p class="formula">`.
     CSS styles only that class; `:only-child` cannot do the job, because it
     ignores text and so matches any sentence with one inline code;
   - cuts the prose at `##` headings and gives each a unique id made from its
     text (`¿Cuánta potencia puede dar?` → `cuanta-potencia-puede-dar`);
   - links "lesson 00-03" / "lección 00-03" to that lesson in the same
     language, with its title in `title`, when it is published. Only the first
     mention in each `##` section is linked, and never a lesson's own number.
     Code, headings and existing links are left alone. A reference without its
     module ("lesson 03") fails the build with its file and line;
   - gives `[text](#heading)` the page's own path, and fails if the page has no
     such heading.
   It also numbers each lesson (`00-03`, module then file name) and computes its
   `minutes`: EN words / 180 + 2 per instrument (a figure is not one), for both languages. A
   `minutes:` in front matter fails the build.
4. **Cross-checks the languages.** If `en` and `es` disagree about which modules
   or lessons exist, the build fails. A half-translated lesson cannot ship, and
   the language switcher can never point at a page that does not exist.
5. **Resolves references.** It loads `content/bibliography.yaml` (one entry per
   source, keyed by id; unknown keys or a missing `title` fail; `modules` and
   `comment` are bookkeeping and never rendered; an optional `titleStyle`,
   `italic` or `quoted`, overrides the section's default title style; a
   `null` `titleStyle` or `modules` counts as absent, and `modules` items must
   be non-empty strings), checks
   that `section: es` and `lang: es` go together (each requires the other)
   and that every `es:` link points
   at an entry with `lang: es` (an entry that is itself `lang: es` may not
   carry `es:`), and resolves each lesson's
   `references:` (an id or `{ id, note }`) into the lesson data. It fails on an
   unknown or duplicate id, a malformed item, or EN and ES citing different
   ids. `docs/BIBLIOGRAPHY.md` is still hand-written and must be kept in step
   with the YAML.
6. Emits three things into `src/app/content-generated/`:
   - `lessons/{lang}.{moduleId}.{lessonId}.ts` — one TypeScript module per
     lesson, exporting a typed `Lesson`.
   - `loaders.ts` — a `route key → dynamic import` map.
   - `curriculum.ts` — the metadata index (no lesson bodies).
7. Writes `public/sitemap.xml`.

**Why TypeScript modules and not JSON served over HTTP.** The obvious design is
JSON in `public/` fetched with `HttpClient`. It was rejected because HTTP during
prerendering has no origin to resolve a relative URL against, which forces an
interceptor, a base-URL provider, and two code paths that can drift. Emitting TS
means the bundler code-splits each lesson into its own chunk and the *same* code
path works identically in Node during prerender and in the browser. There is no
fetch to fail, and lessons work offline once cached.

### 5.2 The prerender pass

`app.routes.server.ts` declares every route as `RenderMode.Prerender` and feeds
the parameterised ones from the generated curriculum:

```ts
{
  path: `${lang}/:moduleSlug/:lessonSlug`,
  renderMode: RenderMode.Prerender,
  getPrerenderParams: async () =>
    CURRICULUM[lang].modules.flatMap((module) =>
      module.lessons.map((lesson) => ({
        moduleSlug: module.slug,
        lessonSlug: lesson.slug,
      })),
    ),
}
```

Adding a lesson to `content/` is therefore all it takes to get a new static
page — the route list is derived, never hand-maintained. The current build
produces **49 prerendered routes** (47 before 01-04, which
adds its EN and ES pages).

`lessonResolver` matters here. Loading the lesson in a resolver rather than
inside the component makes the router *wait* for the content chunk, which is what
guarantees the prerendered HTML contains the whole lesson instead of an empty
shell. Together with `PendingTasks` in `WidgetHost`, it is what puts both the
prose and the instruments into the static output.

`angular.json` sets `"outputMode": "static"`, so the build emits only a browser
directory. The scaffold's `src/server.ts` Express entry point was deleted.

### 5.3 Serving — nginx

`nginx.conf`, about 50 lines. Three decisions in it are non-obvious, and each
one was a bug first:

**No bare `$uri/` in `try_files`.** With it, nginx issues a 301 trailing-slash
redirect for every route, turning each canonical URL into an extra hop.

```nginx
try_files $uri $uri/index.html =404;
```

**HTML must send `Cache-Control: no-cache`, and it cannot be matched on a
`.html` suffix.** The requested URI is `/en`, not `/en/index.html`, so a
`location ~* \.html$` block never fires. Without the header, a returning visitor
uses cached HTML that references content-hashed bundles which no longer exist
after a deploy, and gets a blank page. Assets, being hash-named, get
`immutable` for a year.

**`add_header` does not merge with the parent block.** Any location that sets
one header discards *all* of the server-level ones. Every location therefore
restates the full set, with a comment saying why.

Plus `error_page 404 /index.html`, which returns a real 404 status with the app
shell as the body, so the router renders the site's own "open circuit" page
rather than nginx's default. It also answers for a missing script file, and the
reply then carries the `no-cache` of `location /`, not the year of `immutable`
that found files get. The CDN in front may replace that header: on 2026-12-30
Cloudflare sent such a 404 with `max-age=14400`. If a rollback brings the same
file name back, a browser that got the 404 can keep it for up to 4 hours. This is
a setting of the Cloudflare zone (Browser Cache TTL), not of this repo.

### 5.4 Packaging and delivery

**Dockerfile**, two stages:

1. `node:22-alpine` — installs pnpm 9.15.0 explicitly (not via corepack, which
   would pull a version needing a newer Node), `pnpm install --frozen-lockfile`,
   `pnpm build`.
2. `nginx:alpine` — copies in `nginx.conf` and the prerendered output. The final
   image carries no Node, no `node_modules`, no source.

**Deployment** follows the server's existing pattern: compose file in
`~/docker/compose/electronics.yml`, joined to the external `server-net` network,
**no host port published**, 128 MB memory cap. Cloudflare Tunnel reaches it at
`http://electronics:80` and terminates TLS at the edge.

```
Browser → Cloudflare edge (TLS, Always Use HTTPS)
        → cloudflared (outbound tunnel, no inbound ports open)
        → electronics:80 (nginx)
        → static files
```

The home server never exposes an inbound port. There is no origin certificate to
manage and no firewall rule to get wrong.

### 5.5 Quality gates

Sixty-nine lessons cannot be checked by eye, so the checks are scripts (README,
"Quality gates", has the commands).

- **Widget props**, in `build-content.mjs`, before `ng build`.
  `tools/widget-props.mjs` reads the registered types and their component
  files from `WIDGETS` in `widget-registry.ts` with the TypeScript compiler
  API. `WidgetHost` passes every directive attribute in one `props` map, so a
  widget's known props are the keys it reads as `this.props()['key']`, and a
  key read through `parseValue` is numeric. Any other way of reading
  `props()` fails the build loudly rather than passing everything. A widget that
  never reads `props`, such as a figure, accepts no attributes.
- **Glyphs**, `tools/check-glyphs.mjs`, also before `ng build`. It scans the
  `widget.*` strings in `ui.ts`, the widget, `ui` and schematic templates
  (parsed with `@angular/compiler`), formatter output in both locales and the
  text-valued widget attributes in content, against the committed
  `tools/glyph-coverage.json` (regenerated by `tools/glyph-coverage-gen.mjs`,
  which needs network). A character passes if VT323 draws it; a Greek
  letter also passes if JetBrains Mono has it; ∥ and arrows also pass if
  Iosevka Charon Mono has them. `×` and the subscripts U+2080–209C always
  fail in visible text. Spoken-only text is exempt: `ui.ts` keys ending in
  `Spoken` or `Label` (or documented as spoken in `UiStrings`), `aria-*`
  bindings, and the inputs listed in `SPOKEN_INPUTS` in `check-glyphs.mjs`
  (`app-panel` `headingLabel`, `sch-canvas` `label`, `app-curve` `label`,
  `app-histogram` `label`). It also
  fails if `--pix-font` no longer lists the families in the coverage file's
  order. The Dockerfile runs `pnpm build`, so an image cannot be built past
  either check.
- **Unit tests**: `ng test` (Vitest in jsdom) runs `core/format.spec.ts`,
  `core/interpolate.spec.ts` (reading a curve given as points),
  one `*-math.spec.ts` per widget (Ohm's law, series/parallel, divider,
  Kirchhoff, meter loading, power dissipation, Thévenin, tolerance spread,
  capacitor hold-up, MLCC derating, inductor derating),
  `widgets/datasheet-figure/datasheet-figure.spec.ts` (its numbers, what the
  table reads in both languages, and that its graph is the MLCC instrument's),
  `core/load-alongside.spec.ts` (how long a lesson waits for its instruments),
  `core/failed-navigation.spec.ts` (what a failed navigation turns into, and
  what that relies on in the router), `core/app-router.spec.ts` (a real app, with
  the router features `app.config.ts` uses, starts only once its first page is
  here and never after that page failed), `core/theme-switch.spec.ts` (the inline
  script of `index.html`),
  `ui/control.spec.ts` (what the text box shows after a commit),
  `ui/curve.spec.ts` and `ui/histogram.spec.ts` (the `app-curve` and
  `app-histogram` plots) and `schematic/schematic.spec.ts` (the meter,
  battery, box, inductor, potentiometer and capacitor symbols), and
  `lesson/lesson-body.spec.ts` (which prose links the router takes, and which
  widgets are captioned as figures),
  `lesson/lesson-sources.spec.ts` (when the sources list is open) and
  `lesson/lesson-html.spec.ts` (the compiler's text steps, plus a check that
  `styles.scss` displays no code as a block except a marked formula), 455
  tests. `pnpm test:ci` runs them once and needs no `pnpm content` first, so a
  spec must not import `Content` or anything else that reaches
  `content-generated/`; that is why the wait in `lessonResolver` is a function
  of its own.
- **Contrast**: `tools/contrast-table.mjs` reads both palettes (and the
  `prefers-contrast: more` overrides) from `_pixel.scss`, computes WCAG 2.x
  ratios for a fixed pair list and regenerates the table in
  `docs/DESIGN-PIXEL-ART.md`; `--check` fails if that table is stale or a pair
  is under its minimum.
- **axe**: `tools/axe-check.mjs` over every prerendered route in four theme
  states (§4.6), exit 1 on any violation.

**CI** (`.github/workflows/build.yml`, every pull request and every push to
`main`, read-only token) runs three jobs: `build` (`pnpm build`, uploading
`dist/electronics`), `checks` (`pnpm check:contrast`, `pnpm test:ci`) in
parallel, and `axe`, which downloads the `build` output rather than building
again. Playwright and `@axe-core/playwright` are installed with pinned
versions into the runner's temp folder, never into the repo's dependencies,
and the Chromium download is cached per Playwright version.

---

## 6. Adding to it

Two extension points, both deliberately narrow.

**A lesson** is two Markdown files — one per language, same directory, same
filename — with `slug`, `title` and `summary` in the front matter,
plus `references:` ids from `content/bibliography.yaml` (the same ids in both
languages). Run `pnpm content`. Routing, navigation, prev/next, sitemap and
prerendering all follow from that. See `README.md`.

**An instrument** is a standalone component taking `props`, registered in
`lesson/widget-registry.ts` as a dynamic import and named for readers in both
languages under `instruments` in `i18n/ui.ts` (a missing name is a type error).
Reuse `Panel`, `Control` and
`Readout`, draw with the `schematic/` symbols, and format numbers through
`core/format.ts`. Read each directive attribute as `this.props()['key']` and
wrap numeric ones in `parseValue`: that is how the build learns which props a
widget accepts (§5.5). It is built from a written brief,
`docs/briefs/<widget-type>.md` (ROADMAP §3 step 2). Before building one, follow
the "Adopting the skin in a new widget" checklist in `docs/DESIGN-PIXEL-ART.md`.

**A figure**, for a lesson that needs a drawing with nothing to operate, is built
and registered the same way, and its type is also added to `FIGURES` in the
registry. It declares `props` like every widget and need not read it.

Two rules that are not negotiable, because they are the point of the project:

- **Every control must be operable from a keyboard.** `Control` pairs its slider
  with a real text input for exactly this reason. An instrument that only
  responds to dragging excludes readers and is unusable on a phone.
- **Every instrument must answer one question:** what specific idea does the
  reader take away from moving this, that they would not take from a sentence?
  If there is no clear answer, the instrument does not belong.
