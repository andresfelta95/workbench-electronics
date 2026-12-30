# Brief: `mlcc-derating` (lesson 01-03, The ceramic capacitor that loses most of its value)

ROADMAP §3 step 2 output. The instrument agent (step 4) and the content agents
(steps 5–7) build from this. Every decision in §9 is **Recommended, awaiting
maintainer**. This instrument is **smaller than ROADMAP §4 proposes**: package
size only, no dielectric control (D-2).

Sources are bibliography ids: `fortunato-5527` (existing), `murata-dc-bias-faq`,
`wurth-anp062`, `kemet-c1003-c0g`, `tdk-cga4j1-1e475`, `tdk-cga5l3-1h475`
(added 2026-12-29).

## 1. The one question and its consequence

**I put a 4.7 µF ceramic capacitor on a 12 V supply. How much of the 4.7 µF do I
still have, and does the size of the part matter?**

- **Situation.** Fortunato's own: a timing circuit runs at the wrong speed. The
  resistors measure right. The 4.7 µF, 16 V, X7R capacitor, taken off the board
  and measured, is right too. Back in the circuit, with 12 V across it, it is
  worth about 1.5 µF.
- **Misconception corrected.** "It says 4.7 µF, X7R and 16 V, so at 12 V it is a
  4.7 µF capacitor." The 16 V says it survives. X7R says how far it moves with
  temperature. Neither says what 12 V does to it.
- **Consequence the reader sees.** 0805 at 12 V: 1.53 µF, 33 %. Same value,
  same X7R, one size up: 3.43 µF, 73 %. Next size: 4.16 µF, 89 %.
- **Takeaway.** A ceramic capacitor's value falls as the DC voltage across it
  rises, a small part loses far more than a big one, and only that part's own
  curve tells you how much.

### Not in this instrument

X5R (D-2), other values or voltage ratings, temperature, tolerance, ageing,
makers (a prose table, W-4), hold-up time (01-02's `cap-holdup`).

## 2. The data

One figure and one table, both in `fortunato-5527`. He extracted them from
Murata's selection tool in 2012 and Maxim published them. We cite his article,
not the tool, whose terms do not allow reuse (BIBLIOGRAPHY §8).

Capacitance in µF of a 4.7 µF X7R part:

| DC volts | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 16 |
|---|---|---|---|---|---|---|---|---|
| 0805 | 4.70 | 4.56 | 3.84 | 3.02 | 2.32 | 1.86 | **1.53** | 1.10 |
| 1206 | 4.70 | 4.68 | 4.55 | 4.35 | 4.07 | 3.78 | **3.43** | 2.75 |
| 1210 | 4.70 | 4.70 | 4.66 | 4.59 | 4.48 | 4.34 | **4.16** | 3.79 |

- **Bold: printed** in his Table 2. **0 V: the nominal value**, not a reading.
- **The other 18 were read from his Fig. 1**, a 612 × 307 pixel image: 47 px per
  µF, 18.4 px per volt. For each voltage, the centre of the coloured line was
  measured against the 0 and 5 µF grid lines. At 2 V and 4 V other lines hide
  the 1206 curve, so those two points come from his Fig. 2. The 1210 point at
  2 V is from Fig. 1, where the X7R 1210 and 1812 lines lie on top of each
  other. Fig. 2's 1210 line is the X5R part and must not be used.
- **Uncertainty: ±0.03 µF.** Check: the same method at 12 V gives 1.54, 3.44 and
  4.17 against the printed 1.53, 3.43 and 4.16.
- **Between points: straight lines.** Against readings at the odd voltages and
  14 V, the largest error is 0.06 µF, except 0805 at 1 V, where the straight
  line gives 4.63 and the figure shows 4.74 (a small rise the instrument
  leaves out).
- The curves are typical, for one maker's parts, in 2012.
- He joined several voltage ratings into each curve: 10 V and 16 V parts for
  0805; 10, 16 and 25 V for 1206; a 25 V part for 1210. Inside one size they
  overlap, which he remarks on. So the instrument shows no rating.

## 3. Props, controls, constants

`::widget{type="mlcc-derating" size="0805" v="12"}`

| Prop | Kind | Default | Parse |
|---|---|---|---|
| `size` | text | `0805` | `0805`, `1206`, `1210`; anything else → `0805` |
| `v` | number | `12` | `parseValue`, then clamp to 0 – 16 |

Only two controls:

| Control | Kind | Label EN / ES |
|---|---|---|
| Size | `pix-segment`, 3 radio keys | **Size** / **Tamaño**; keys `0805`, `1206`, `1210` |
| DC voltage | `app-control`, linear, unit V, 0 – 16 | **DC voltage** / **Tensión continua** |

16 V is where the 0805 curve ends, and it is inside the 24 V ceiling. Changing
the size keeps the voltage. No live region: the controls announce themselves.

## 4. What the reader sees

**Nameplate** (`app-panel` heading): plain `4.7 µF X7R`, no formula, because
there is none to show. ES `4,7 µF X7R`. Spoken: "Capacitance of a 4.7 microfarad
X7R ceramic capacitor against DC voltage".

### Schematic (`sch-canvas w=31 h=11`)

| Element | Place (grid units; paths in SVG units) |
|---|---|
| `schSource`, value = the voltage | (7, 2), pins (70, 20) and (70, 65) |
| `schCapacitor`, `name="C"`, `value="4.7 µF"` | (20, 3), pins (200, 30) and (200, 66) |
| Wires, flow 0 | `M70 20 H200 V30`, `M70 65 V80 H200 V66` |
| `schJunction`, `schGround` | both at (13, 8) |
| `schLabel`, the size | (21.6, 7.2), under the capacitor's value |

No flow animation: a charged capacitor on a steady voltage carries no current
(leakage aside). At 0 V the source stays drawn and reads `0 V`. If 01-02 adds a
`plus` input to `schCapacitor`, leave it off: ceramics have no polarity.

### Plot (`app-curve w=31 h=13`, under the drawing)

- x linear 0 – 16, ticks `0 4 8 12 16`, `xTitle="V"`. y 0 – 5, ticks labelled
  `0 2 4`, `yTitle="µF"`. Pass y in µF; the left margin fits one or two
  characters, so no `formatSI` on this axis. Check at 375 px that `µF` and `4`
  do not touch; if they do, drop the label on 4.
- Series: the eight points of the chosen size, drawn as they are.
- Markers: hollow at (0, 4.7), no label; filled at the present voltage, `guide` on.
- The y axis never rescales, so changing size visibly lifts the curve.
- Spoken label: EN "Capacitance against DC voltage for a {size} part. It starts
  at 4.7 µF with no voltage, is {c} at {v} and ends at {c16} at 16 V." ES same.

### Readouts (2)

| # | Label EN / ES | Value | Note EN / ES | Tone |
|---|---|---|---|---|
| 1 | **Capacitance left** / **Capacitancia que queda** | `formatSI(c, 'F')` | **at {v}** / **a {v}** | accent |
| 2 | **Of the nominal 4.7 µF** / **Del nominal de 4,7 µF** | `formatPercent(c / 4.7, lang, 0)` | below | below |

Readout 2: share under 50 %: tone `warn`, note **less than half** / **menos de la
mitad**. Otherwise `plain`, note **typical** / **típico**. Whole percent: the
reading error is about half a point. Round C to 0.01 µF **before** formatting,
so 0.735 µF never appears as `735 nF`.

**Missing primitives or symbols: none.** `app-curve` draws one series, so the
sizes are switched, not overlaid (D-4).

## 5. Pure functions

`mlcc-derating-math.ts`: the table above as a constant with the source in a
comment; `capacitanceAt(size, v)` (linear interpolation, rounded to 0.01 µF);
`shareTone(c)`; `parseSize`. No formula is used or implied: the prose must not
fit one. Spec: every table value, W-1 to W-3, 0 V and 16 V ends, a bad `size`,
and the 50 % edge (0805: 7.92 V is plain, 7.93 V is warn).

## 6. Worked examples (computed by script with `core/format.ts`)

**W-1, start state.** 0805, 12 V: **1.53 µF, 33 %**, warn. ES `1,53 µF`, `33 %`.

**W-2, change only the size** (12 V): 1206 **3.43 µF, 73 %**; 1210 **4.16 µF,
89 %**. ES `3,43 µF`, `4,16 µF`.

**W-3, change only the voltage.**

| DC volts | 0805 | 1206 | 1210 |
|---|---|---|---|
| 0 | 4.7 µF, 100 % | 4.7 µF, 100 % | 4.7 µF, 100 % |
| 3.3 | 4.09 µF, 87 % | 4.6 µF, 98 % | 4.67 µF, 99 % |
| 5 | 3.43 µF, 73 % | 4.45 µF, 95 % | 4.63 µF, 99 % |
| 9 | 2.09 µF, 44 % | 3.93 µF, 84 % | 4.41 µF, 94 % |
| 16 | 1.1 µF, 23 % | 2.75 µF, 59 % | 3.79 µF, 81 % |

The 0805 part drops below half at 7.93 V. 1206 and 1210 never do.

**W-4, another maker's parts (prose table, not in the instrument).** All 4.7 µF,
X7R, at 12 V:

| Part | Rated | Keeps at 12 V | Source |
|---|---|---|---|
| 0805 in the instrument | 16 V | 33 % | `fortunato-5527` Table 2 |
| TDK 0805 | 25 V | about 57 % (2.67 µF) | `tdk-cga4j1-1e475` |
| 1206 in the instrument | up to 25 V | 73 % | `fortunato-5527` Table 2 |
| TDK 1206 | 50 V | about 79 % (3.71 µF) | `tdk-cga5l3-1h475` |

The TDK figures come from TDK's own graphs, which mark each measured point: the
points at 10 V and 12.5 V were read from the PDF's vector drawing (−34.6 % and
−45.3 % for 0805; −15.2 % and −22.4 % for 1206, ±1 point) and joined with a
straight line. **What the prose may say:** same value, same code, same size,
different part, different loss; bigger still wins. **It must not say** that the
higher rating is the reason: maker, year and rating all differ, and Fortunato
found that rating often made no difference inside one size.

**W-5, what it does to a circuit.** 01-02's hold-up time is `C · ΔV / I`, so a
third of the capacitance gives about a third of the time. The prose says
"about", because C climbs back as the voltage falls.

**W-6, the ways out (prose).** A bigger package (W-2). A smaller value in the
same package: 1.0 µF X7R 0805 keeps about 85 % at 12 V (`fortunato-5527`, text
under Fig. 2). For small values, C0G: no change with voltage, but only up to
0.47 µF in KEMET's range (`kemet-c1003-c0g`). For large values, an electrolytic
(01-02).

## 7. Safety

Nothing hazardous: no bench step, at most 16 V, no polarity. **No `:::safety`
callout** (D-6). The prose must not suggest exceeding a rated voltage, reading a
reduced capacitance as "safe to overload", or desoldering parts to try this.

## 8. Lesson outline (body at most 2,200 words, about 12 minutes)

Id `01-passives/03-mlcc-dc-bias`. Terms are defined in the order shown.

1. **The part that measures right** (about 150 words). The situation in §1.
   Terms: ceramic capacitor (MLCC, multilayer ceramic capacitor: many thin
   layers stacked in one chip), DC bias (the steady voltage across a part while
   it works).
2. **What 12 V does to it** (about 250). **Instrument here, inside the first 450
   words.** W-1, then slide to 0 V: that is what a meter sees on the bench.
   Term: package size code (0805 is 0.08 by 0.05 inch).
3. **A bigger body keeps more** (about 250). W-2, W-3. Why: a smaller part needs
   thinner layers for the same value, so the same volts push harder on each one.
   Mark this as the plain-words version of his "had to compromise on the
   materials", not as a figure.
4. **Why it happens** (about 200). The dielectric of these parts is barium
   titanate. Its charges can shift, which is what makes a small part hold so
   much; a steady voltage holds them in place, and fewer are left to move.
   Terms: class 1 and class 2 ceramic. C0G is class 1 and does not do this.
5. **What X7R promises** (about 250). X: down to −55 °C. 7: up to +125 °C. R:
   within ±15 % over that range. Nothing about voltage. Same for the rated
   voltage: a limit (01-02). `:::key`: a ceramic capacitor's code tells you about
   temperature; only its DC bias curve tells you about voltage.
6. **Another maker, another curve** (about 200). W-4. Term: typical curve.
   `:::warning`: the instrument is one maker's parts in 2012. Look up yours.
7. **What to do about it** (about 300). W-6, W-5. Steps: find your steady
   voltage, find the part's curve, read the value there, then choose.
8. **Next** (about 50). Inductors do the same with current (01-04).

**References** (same ids EN and ES, note text):

| Id | Note |
|---|---|
| `fortunato-5527` | The timing-circuit story; 4.7 µF X7R at 12 V keeps 1.53, 3.43 and 4.16 µF in 0805, 1206 and 1210 (Table 2); the rest of each curve, read from Figure 1 to about ±0.03 µF; X7R says nothing about voltage. |
| `murata-dc-bias-faq` | Why it happens: barium titanate holds its polarisation under a DC voltage; C0G does not. |
| `wurth-anp062` | Class 1 and class 2 ceramics; X7R is ±15 % from −55 °C to +125 °C, and different mixtures can meet it. |
| `kemet-c1003-c0g` | C0G: no capacitance change with applied rated DC voltage; values up to 0.47 µF. |
| `tdk-cga4j1-1e475` | A 4.7 µF, 25 V, X7R, 0805 part: about −43 % at 12 V, read from the graph. |
| `tdk-cga5l3-1h475` | A 4.7 µF, 50 V, X7R, 1206 part: about −21 % at 12 V, read from the graph. |

No Spanish source for DC bias was looked for beyond the course's existing books.

## 9. Decisions (all **Recommended, awaiting maintainer**)

| # | Decision | Recommendation and reason |
|---|---|---|
| D-1 | Data source | `fortunato-5527`, 21 values as facts, credited in the lesson. It is a published article with printed anchors, but its figures came from Murata's tool. Fallback if you object: three TDK sheets for one 50 V family, which needs a 1210 reading and has no printed anchors. |
| D-2 | Drop the dielectric control | Size only. "X5R is worse" is one sample, by its author's own words, and a key for it would teach a rule nobody states. X5R stays out of the instrument; C0G is one sentence. |
| D-3 | Straight lines between read points | Error at most 0.06 µF above 2 V, and the plot shows what was read. A smooth curve would look like data we do not have. |
| D-4 | Switch sizes, no overlay | `app-curve` draws one series, and the fixed y axis makes the change visible. |
| D-5 | `warn` under 50 % | A course convention, not a standard. The note says "less than half", which is a fact. |
| D-6 | No safety callout | No bench step, 16 V at most. |
| D-7 | Say "nominal", never "printed", for 4.7 µF | 01-01 defines nominal as the printed value, for resistors. Here it is the value it is sold as; the prose adds that in one line. |
| D-8 | Update ROADMAP §4's row for 03 | "capacitance vs DC bias by package", without "and dielectric". Not edited here. |

## 10. Build deviations

Recorded by the instrument agent on 2026-12-30. Everything else in §3 to §6 was
built as written.

| Item | Brief | Built | Why |
|---|---|---|---|
| Nominal value in the plot | Hollow marker only, no label | Also a dashed line at 4.7 µF, "nominal 4.7 µF" | The gap between the line and the curve shows the loss at a glance, and a bigger part visibly closes it. `app-curve`'s `level` gained `above: true`, because the curve hangs under this line |
| Plot height | y to 5 µF, `h=13` | y to 6 µF, `h=14` | At 5 the marker at 4.7 touched the `µF` title. The title and the 4 no longer come close, so the 4 keeps its label |
| Readout 2 label | "Of the nominal 4.7 µF" / «Del nominal de 4,7 µF» | "Of the nominal value" / «Del nominal» | Readout labels are set in capitals, and a capital µ is drawn as M: "4.7 MF". The nameplate and the plot say 4.7 µF. The short ES form keeps the panel within 2 px of the same height when the note changes at 375 px |
| Size keys | kit padding | 4u side padding instead of 6u | The three sizes stay in one row, smallest to largest, in the narrow controls column |
| Percent just under half | not specified | From 7.93 V to 7.98 V the 0805 reads "50%" with "less than half" | 2.34 µF is 49.8 %, so both are true after rounding to a whole percent |
