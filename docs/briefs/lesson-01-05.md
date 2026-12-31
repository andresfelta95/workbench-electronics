# Brief: lesson 01-05, Reading a passive's datasheet (no instrument)

ROADMAP §3 step 2 output for the module's last lesson. It has no instrument: it
has one annotated drawing of a made-up datasheet. The figure agent (step 4) and
the content agents (steps 5–7) build from this. Every decision in §8 is
**Recommended, awaiting maintainer**.

Sources are bibliography ids: `samsung-cl21b475ko`, `tdk-c2012x7r1h475`,
`coilcraft-mss1048` (added 2026-12-29), `fortunato-5527` and `yageo-rc-l`
(existing).

## 1. The one question

**The datasheet says 4.7 µF. Under what conditions is that true, and is it a
promise?**

- **Situation.** You are choosing the capacitor from 01-03. A real sheet for a
  4.7 µF, 16 V, X7R, 0805 part is 39 pages long. Page 1 says 4.7 µF. The
  condition it was measured under is on page 2. That it changes with DC voltage
  is on page 16, with an example curve for a different part
  (`samsung-cl21b475ko`).
- **Misconception corrected.** "The number on the first page is what I will get."
- **Takeaway.** Every number on a datasheet belongs to a condition and to a
  column (minimum, typical or maximum). Read those two before the number.
- **The method, three questions.** 1. What was held fixed when they measured
  this? 2. Is it a minimum, a typical or a maximum? 3. My circuit is different:
  is there a graph?

Why no control: the skill is finding things on a page. A control would move the
reader's eye away from the page.

## 2. The figure: `datasheet-figure`

Our own drawing of a part that does not exist. No maker's page, layout, logo or
wording is reproduced. `::widget{type="datasheet-figure"}`, no props to set.

### What is drawn

One `app-panel`, heading `EXAMPLE DATASHEET` with the accent run `NOT A REAL
PART`. ES `HOJA DE DATOS DE EJEMPLO`, `PIEZA INVENTADA`. Inside, top to bottom,
in the `panelFigure` slot:

1. **Title lines.** `EXAMPLE-475` and "Ceramic chip capacitor, 4.7 µF, 16 V,
   X7R, size 0805". ES «Condensador cerámico de chip, 4,7 µF, 16 V, X7R, tamaño
   0805».
2. **A real `<table>`** with a caption ("Electrical characteristics" /
   «Características eléctricas») and four columns: Parameter, Min, Typ, Max. ES
   Parámetro, Mín, Típ, Máx. The condition is a second, muted line inside the
   row header cell, so the table fits 375 px without scrolling.

| Row | Condition line | Min | Typ | Max | Mark |
|---|---|---|---|---|---|
| Capacitance / Capacitancia | 25 °C, 1 kHz, 1 Vrms, 0 V DC | 4.23 µF | 4.7 µF | 5.17 µF | **A** on the condition, **B** on the column heads |
| Rated voltage / Tensión nominal | −55 °C to +125 °C | — | — | 16 V | **C** |
| Change with temperature / Cambio con la temperatura | −55 °C to +125 °C, 0 V DC | −15 % | — | +15 % | none |

3. **Notes.** "1. Typical values are for reference. They are not guaranteed."
   "2. Capacitance falls with DC voltage. See Figure 1." with mark **D** on
   note 2. ES «1. Los valores típicos son de referencia. No están
   garantizados.» «2. La capacitancia baja con la tensión continua. Ver la
   figura 1.»
4. **Figure 1**, "Typical capacitance against DC voltage" / «Capacitancia típica
   según la tensión continua», with mark **E** on the title: `app-curve w=31
   h=13`, exactly 01-03's plot for `0805` (same data constant, imported from
   `mlcc-derating-math.ts`, same axes and ticks), no filled marker, hollow
   marker at (0, 4.7).

Below, in `panelReadouts`' place, a **key**: an ordered list of the five marks.

| Mark | Key text EN | Key text ES |
|---|---|---|
| A | The condition: true at 0 V DC, not in your circuit | La condición: vale con 0 V de continua, no en tu circuito |
| B | Which promise: min and max are limits, typ is not | Qué promete: mín y máx son límites; típ, no |
| C | A limit to stay under, not a promise about capacitance | Un límite que no debes pasar, no una promesa sobre la capacitancia |
| D | The small print that points to the graph | La letra chica que lleva al gráfico |
| E | The graph: read it at your own voltage | El gráfico: léelo con tu propia tensión |

### How it is built

- HTML text and a table, not SVG text, so it wraps, scales and is read in order
  by a screen reader. Only Figure 1 is an SVG (`app-curve`, which needs its
  `label`: "Typical capacitance of the example part: 4.7 µF at 0 V, 1.53 µF at
  12 V, 1.1 µF at 16 V").
- **Marks are letters in a 2 px square box**, ink on screen, never colour alone.
  Letters avoid confusion with notes 1 and 2. In the table they are visible
  text with the hidden word "mark" before them.
- Numbers go through `core/format.ts`, so ES shows `4,23 µF` and `−15 %` in its
  own form. Empty cells show `—` with the hidden text "not given".
- No `×`, no circled digits, no subscripts: the glyph check covers this type.
- No focus stops, no animation, no live region.

### What the library is missing

- **A label for figures.** `lesson-body.ts` captions every `::widget` with
  "Interactive" and the type name. That is false here. It needs a second label,
  "Figure" / «Figura», chosen by a small list of non-interactive types beside
  `WIDGETS` (D-2).
- Raw SVG or images in Markdown do not work as a shortcut: `lesson-body.ts`
  renders Markdown through a plain `[innerHTML]` binding, which Angular
  sanitises, and no lesson uses an image today.
- Like every widget, the component must declare a `props` input, because
  `widget-host.ts` always sets it.

## 3. Where the figure's numbers come from

| Number | Origin |
|---|---|
| 4.7 µF ±10 %, 16 V, X7R, 0805; 25 °C, 1 kHz, 1 Vrms | A common real combination, the same as `samsung-cl21b475ko` pp. 1–2 |
| 4.23 and 5.17 µF | Computed: 4.7 µF ± 10 % |
| ±15 %, −55 °C to +125 °C | What X7R means (`fortunato-5527` Table 1) |
| Figure 1 | `fortunato-5527`, through 01-03's data |
| "0 V DC" written in the condition | Ours. The Samsung sheet does not write it; the lesson says so |

The lesson states once, above the figure, that the part is invented and its
curve is 01-03's.

## 4. Worked examples (computed by script)

**W-1, columns.** 4.7 µF ± 10 % is 4.23 µF to 5.17 µF, at 0 V DC. Any part in
that range is a good part.

**W-2, the condition is not yours.** At 12 V, Figure 1 gives 1.53 µF, 33 % of
4.7 µF. A part that starts at the bottom of its tolerance has about 33 % of
4.23 µF, so **about 1.4 µF** (1.38 µF, assuming it loses the same share; say
"assuming"). Figure 1 is typical, so this is an estimate, not a limit.

**W-3, the same method on an inductor** (`coilcraft-mss1048`, MSS1048-103ML).

| The sheet says | Its condition | So |
|---|---|---|
| 10 µH ±20 % | 100 kHz, 0.1 Vrms, **0 A DC** (note 2) | 8 µH to 12 µH with no current |
| Isat 4.32 A | current that causes a **30 %** drop, at 25 °C (note 4) | 5.6 µH to 8.4 µH left at that current |
| Irms 4.79 A | **40 °C** rise from 25 °C (note 5) | about 65 °C, and the maker calls it "for reference only" |

**W-4, the same method on a resistor** (`yageo-rc-l`). RC0603 is a 1/10 W part
**at 70 °C** ambient. 00-06's derating says what happens above that.

**W-5, a graph is typical.** TDK prints under its graphs that they are reference
data and do not guarantee the product's characteristics
(`tdk-c2012x7r1h475` p. 2).

**Practice, three questions with answers in the text.** All from the figure.
1. Can you use this part on 24 V? No: 16 V is a maximum (mark C).
2. What is the least capacitance it promises on 12 V? It promises none; the only
   figure is typical (marks B and E).
3. On 5 V, about how much is left? 3.43 µF, 73 % (Figure 1; the reader can check
   it on 01-03's instrument).

## 5. Safety

No bench step and no hazard. **No `:::safety` callout.** The rated voltage is
presented as a limit to stay under, never as a target; no advice to exceed it
"a little". The invented part number is `EXAMPLE-475` because realistic ones collide: a
`WB0805` series exists.

## 6. Lesson outline (body at most 2,200 words, about 10 minutes)

Id `01-passives/05-reading-datasheets`. Terms are defined in the order shown.

1. **Thirty-nine pages for one capacitor** (about 150 words). The situation.
   Term: datasheet (full definition; 00-03 has one line).
2. **One page, five things to find** (about 150). The invented-part sentence.
   **Figure here, inside the first 450 words.**
3. **First question: what was held fixed?** (about 250). Mark A. Terms: test
   condition; `1 kHz, 1 Vrms` in one line (a small test signal; module 02
   explains the units). Real sheets often leave "0 V DC" out: the Samsung one
   gives temperature, frequency and test signal, and its DC effect 14 pages
   later.
4. **Second question: which column?** (about 250). Marks B and C, W-1. Terms:
   minimum, typical, maximum, rating (a limit; 00-06's power rating is one).
   `:::key`: minimum and maximum are limits the maker commits to; typical is
   not.
5. **Third question: is there a graph?** (about 250). Marks D and E, W-2, W-5.
   Reading a graph in steps: find your value on the x axis, go up, go across,
   check both units and whether an axis is logarithmic.
6. **The same three questions on an inductor and a resistor** (about 350). W-3,
   W-4.
7. **What to look for in each passive** (about 200, one table).

| Part | Number on page 1 | Look for | Lesson |
|---|---|---|---|
| Resistor | resistance, tolerance, power | the temperature the power rating holds at; tempco | 00-06, 01-01 |
| Ceramic capacitor | capacitance, voltage, X7R | the DC bias curve | 01-03 |
| Electrolytic | capacitance, voltage | polarity, tolerance | 01-02 |
| Inductor | inductance | Isat with its percentage, Irms with its temperature rise | 01-04 |

8. **Practice** (about 200). The three questions, then their answers.
   `:::note`: get the sheet from the maker and check its date; a shop's copy may
   be old.
9. **Next** (about 50). Module 02: signals that change with time.

**References** (same ids EN and ES, note text):

| Id | Note |
|---|---|
| `samsung-cl21b475ko` | A real 4.7 µF, 16 V, X7R, 0805 sheet: measured at 25 °C, 1 kHz, 1.0 ± 0.2 Vrms (p. 2); the DC voltage effect on p. 16. |
| `tdk-c2012x7r1h475` | Its graphs are reference data and do not guarantee the product's characteristics (p. 2). |
| `coilcraft-mss1048` | The conditions behind 10 µH, Isat and Irms, notes 2, 4 and 5 (p. 1). |
| `yageo-rc-l` | RC0603: 1/10 W at 70 °C. |
| `fortunato-5527` | X7R is a temperature code; the example sheet's Figure 1 uses this article's 0805 curve. |

## 7. Checks for the figure

EN and ES text equal in content; 375, 900 and 1280 px; the four theme states;
axe; the table read in order with a screen reader (caption, column heads, row
head with its condition); the glyph check; Figure 1's values equal to
`mlcc-derating`'s for 0 V, 12 V and 16 V through the shared constant.

## 8. Decisions (all **Recommended, awaiting maintainer**)

| # | Decision | Recommendation and reason |
|---|---|---|
| D-1 | An invented part, drawn by us | Yes. No copyright question, one page instead of 39, and it can carry the exact five things the lesson teaches. |
| D-2 | Build it as a registered `datasheet-figure` and add a "Figure" caption | Yes. It is the only route the content pipeline has, and "Interactive" would be untrue. One small change in `lesson-body.ts` and `ui.ts`. |
| D-3 | Count | The module stays at 4 instruments and 1 lesson without one. A figure is not an instrument. |
| D-4 | Figure 1 reuses 01-03's 0805 curve | Yes. The reader has just met it, and no new data is needed. |
| D-5 | A capacitor in the figure, inductor and resistor in prose | Yes. One figure; the other two show that the method carries over. |
| D-6 | Build order | After `mlcc-derating`, because it imports that data. |
| D-7 | No safety callout | No bench step and nothing hazardous suggested. |

## 9. Build deviations

Recorded by the figure agent on 2026-12-30. Everything else in §2, §3 and §7 was
built as written.

| Item | Brief | Built | Why |
|---|---|---|---|
| Place of the key | Under the sheet, in the readouts' place | In the controls' place: beside the sheet on a wide panel, under it on a phone | There are no controls, so that column would be empty, and beside the sheet a mark and its line are in view together |
| Title of the key | None | "The five marks" / «Las cinco marcas» | The key stands apart from the sheet and needs a name |
| Mark B | On the column heads | On a head "Value" / «Valor» that spans Min, Typ and Max | One mark for three columns. A screen reader hears it as the group's name |
| Mark boxes | Ink on screen, in a 2 px box | A filled box in the accent colour, one pixel unit of border | Among the table's lines an outlined letter was hard to find |
| Marks A, C, D, E | Place not given | Before the text they are about | They line up near the left edge |
| Figure 1 | `h=13` | `h=14`, with the dashed "nominal 4.7 µF" line | That is what 01-03's plot became when it was built. Size, axes and ticks are now one constant, `PLOT` in `mlcc-derating-math.ts` |
| Percentages in EN | `−15 %` | `−15%` | `core/format.ts` writes them so in every instrument. ES has `−15 %` |
| Values on phones of about 320 px | On one line | The unit goes under the number | The table fits without scrolling |
| Failed download | Not mentioned | "This figure failed to load." / «Esta figura no se pudo cargar.» | The usual message calls it an instrument |
| Reading time and module page | Not mentioned | The figure adds no minutes and has no label on the module page | It is not an instrument (D-3) |
