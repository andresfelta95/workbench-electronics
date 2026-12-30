# Brief: `inductor-derating` (lesson 01-04, Inductors: DCR and saturation current)

ROADMAP §3 step 2 output. The instrument agent (step 4) and the content agents
(steps 5–7) build from this. Every decision in §9 is **Recommended, awaiting
maintainer**. Static curve only: no time axis and no current ramp, which belong
to 02-04 and 05-02.

Sources are bibliography ids: `coilcraft-mss1048`, `coilcraft-xal60xx`,
`coilcraft-xal40xx`, `coilcraft-doc361`, `ti-ssztav7` (all added 2026-12-29),
`openstax-fisica-u2-es` §14.2 and 00-06's `cenelec-guide-29` (existing).

## 1. The one question and its consequence

**This inductor says 10 µH. As I run more current through it, which gives out
first: its inductance or its temperature?**

- **Situation.** You need 10 µH that carries 4.5 A. The parts list has two, both
  called "10 µH power inductor". The datasheets each give two currents, Isat and
  Irms, and no single "rated current".
- **Misconception corrected.** "An inductor has a current rating, and below it
  the part is what the label says." There are two limits with different causes,
  either one can come first, and inductance is already falling before both.
- **Consequence the reader sees.** At 4.5 A the ferrite part is down to 6.55 µH
  and past its saturation current, while still under its heating limit. The
  composite part has 8.5 µH and is under both. Raise it to 7.5 A and the
  composite part passes its heating limit first.
- **Takeaway.** An inductor has two current limits: one where the core runs out
  and one where the wire gets too hot. Check both, at your current.

### Not in this instrument

Time, ramps and ripple (05-02), the inductive kick (02-04), core loss,
temperature in degrees (D-4), tolerance, other values, the 10 % and 20 %
definitions as controls (prose, W-3).

## 2. The data

Two real 10 µH parts from one maker, so the definitions match.

| | Ferrite | Composite |
|---|---|---|
| Part | Coilcraft MSS1048-103ML | Coilcraft XAL6060-103ME |
| Body | 10 × 10.2 × 4.8 mm | about 6.6 × 6.4 × 6.1 mm |
| DCR, maximum at 25 °C | 23.0 mΩ | 29.82 mΩ |
| Isat, 30 % drop | 4.32 A | 7.6 A (typical) |
| Irms, 40 °C rise from 25 °C | 4.79 A | 7.0 A |

Inductance as a share of its value with no current:

| Ferrite, amps | 0 | 2 | **3.08** | **3.84** | **4.32** | 5 |
|---|---|---|---|---|---|---|
| Share | 100 % | 97 % | **90 %** | **80 %** | **70 %** | 53 % |

| Composite, amps | 0 | 2 | 4 | 6 | **7.6** | 9 |
|---|---|---|---|---|---|---|
| Share | 100 % | 95 % | 87.5 % | 77.5 % | **70 %** | 61.5 % |

- **Bold: printed** in the datasheet table (four points). Everything in the
  first table is printed too.
- **The other six were read from the maker's "L vs Current" graphs.** The PDFs
  hold them as vector drawings, so the line's coordinates were taken from the
  file and scaled by the axis frame, then divided by the line's value at zero
  current.
- **Uncertainty.** Composite: ±1 point (the graph gives 69.0 % at 7.6 A against
  the printed 70 %). Ferrite: ±4 points. That graph has log scales and sits
  below its own table: 89.7, 76.1 and 66.2 % where the table says 90, 80 and 70.
  The table wins; the 2 A and 5 A points keep the graph's value.
- **The ferrite curve ends at 5.03 A.** The instrument draws nothing past 5 A.
- **Between points: straight lines**, within 2 points of the graph everywhere
  the graph and table agree.
- L is the share times 10 µH. Both parts are ±20 %, at zero current; one line of
  prose says so.

## 3. Props, controls

`::widget{type="inductor-derating" core="ferrite" i="2"}`

| Prop | Kind | Default | Parse |
|---|---|---|---|
| `core` | text | `ferrite` | `ferrite`, `composite`; anything else → `ferrite` |
| `i` | number | `2` | `parseValue`, then clamp to 0 – 8 |

Only two controls:

| Control | Kind | Label EN / ES |
|---|---|---|
| Core | `pix-segment`, 2 radio keys | **Core** / **Núcleo**; **Ferrite** / **Ferrita**, **Composite** / **Compuesto** |
| DC current | `app-control`, linear, unit A, 0 – 8 | **DC current** / **Corriente continua** |

Changing the core keeps the current. The start state, 2 A, is inside both limits
of both parts, so the reader is the one who pushes it past.

## 4. What the reader sees

**Nameplate:** plain run `heat = `, accent `I² · DCR`. ES `calor = I² · DCR`.
`²` is U+00B2, inside VT323's range; let `tools/check-glyphs.mjs` confirm.
Spoken: "heat equals current squared times DC resistance".

### Schematic (`sch-canvas w=31 h=7`)

One branch, cut out of a bigger circuit:

| Element | Place (grid units; paths in SVG units) |
|---|---|
| `schTerminal` × 2, no names | (4, 4) and (27, 4) |
| Wires, `flow` from I | `M40 40 H130`, `M180 40 H270` |
| `schCurrent`, `name="I"`, right, `off` at 0 A | (8.5, 4) |
| `schInductor`, `kind="cored"`, `name="L"`, `value="10 µH"` | (13, 4), pins (130, 40) and (180, 40) |
| `schLabel`, the present current, accent, `anchor="middle"` | (8.5, 5.8) |

`highlight` on the inductor when either limit is reached: 01-01 built it to
thicken the leads only. The two core lines are the IEC mark for a magnetic core,
which both parts have.

### Plot (`app-curve w=31 h=13`, under the drawing)

- x linear 0 – 8, ticks `0 2 4 6 8`, `xTitle="A"`. y 0 – 12, ticks labelled
  `0 5 10`, `yTitle="µH"`. Pass y in µH. Same margin check at 375 px as
  `mlcc-derating`.
- Series: the chosen core's points. The composite's last segment is cut at 8 A:
  add the interpolated point (8, 6.76), because `app-curve` skips points outside
  its range.
- Markers: hollow at (Isat, 7 µH), label `Isat`; filled at the present current,
  `guide` on, omitted for the ferrite part above 5 A.
- Both axes stay fixed when the core changes, so the ferrite's steep end and the
  composite's gentle slope can be compared.
- Spoken label: EN "Inductance against DC current for the {core} part. It starts
  at 10 µH, is {l} at {i}, and is down 30 percent at {isat}." Above 5 A on
  ferrite, the middle clause becomes "the maker's curve ends at 5 A". ES same.

### Readouts (4)

| # | Label EN / ES | Value | Note EN / ES | Tone |
|---|---|---|---|---|
| 1 | **Inductance** / **Inductancia** | `formatSI(l, 'H')` | **{p} of 10 µH** / **{p} de 10 µH** | accent |
| 2 | **Heat in the wire** / **Calor en el hilo** | `formatSI(i² · DCR, 'W')` | **DCR up to {dcr}** / **DCR de hasta {dcr}** | plain |
| 3 | **Saturation limit, Isat** / **Límite de saturación, Isat** | 4.32 A or 7.6 A | **30% less inductance** / **30 % menos inductancia** | warn when I ≥ Isat |
| 4 | **Heating limit, Irms** / **Límite de calentamiento, Irms** | 4.79 A or 7 A | **40 °C hotter** / **40 °C más caliente** | warn when I ≥ Irms |

- When a limit is reached its note changes too, so tone is not the only cue:
  **reached: 30% less inductance**, **reached: 40 °C hotter** («alcanzado: …»).
- Ferrite above 5 A: readout 1 shows `— H`, plain, note **past the maker's
  curve** / **fuera de la curva del fabricante**. Readouts 2 to 4 go on.
- No `danger` tone: nothing here breaks at these limits by itself.

**Missing primitives or symbols: none.**

## 5. Formulas, sources, pure functions

| Formula | Source |
|---|---|
| `P = I² · R` with R = DCR | 00-06; `coilcraft-doc361` p. 1 attributes the Irms rise to I²R |
| Isat: DC current at which L has dropped a stated share from its value with no current | `coilcraft-doc361` p. 1; 30 % is common but arbitrary, `ti-ssztav7` p. 1 |
| Irms: DC current that heats the part a stated amount above 25 °C ambient, in still air | `coilcraft-doc361` p. 1; 40 °C for these parts |

`inductor-derating-math.ts`: the two parts as constants with sources in a
comment; `inductanceAt(core, i)` (linear, `NaN` past the curve);
`heat(core, i)`; `limits(core, i)`; `parseCore`. Spec: every table point, W-1 to
W-3, 0 A, ferrite at 5 A and 5.01 A, a bad `core`.

**Assumptions the code comment states:** steady DC; DCR at its 25 °C maximum (a
warm wire has more: +15 % at 65 °C, eq. 4 of `coilcraft-doc361`); no core loss.

## 6. Worked examples (computed by script with `core/format.ts`)

ES shows the same figures with a decimal comma and a space before `%`.

**W-1, the question.** Start at 2 A, then raise the current.

| Current | Ferrite | Composite |
|---|---|---|
| 2 A | 9.7 µH (97 %), 92 mW | 9.5 µH (95 %), 119 mW |
| 4 A | 7.67 µH (77 %), 368 mW | 8.75 µH (88 %), 477 mW |
| 4.5 A | 6.55 µH (66 %), 466 mW, **Isat** reached | 8.5 µH (85 %), 604 mW |
| 5 A | 5.3 µH (53 %), 575 mW, **both** reached | 8.25 µH (83 %), 745 mW |
| 7 A | — H, 1.13 W, both | 7.28 µH (73 %), 1.46 W, **Irms** reached |
| 7.5 A | — H, 1.29 W, both | 7.05 µH (70 %), 1.68 W, **Irms** reached |
| 8 A | — H, 1.47 W, both | 6.76 µH (68 %), 1.91 W, **both** reached |

The ferrite part runs out of inductance first (4.32 A against 4.79 A), the
composite part gets hot first (7 A against 7.6 A). At 2 A the ferrite part is
the better one: more inductance, less heat.

**W-2, hard and soft.** From 4 A to 5 A the ferrite part loses 2.37 µH, almost a
quarter of its value. The composite part loses 0.5 µH. Before that, at 2 A, the
composite has already lost a little more. Words: hard saturation, soft
saturation (`ti-ssztav7`).

**W-3, "Isat" depends on who defines it.** Type 3.08, 3.84 and 4.32 A with
Ferrite: 9 µH (90 %), 8 µH (80 %), 7 µH (70 %). One part, three honest Isat
values: 3.08, 3.84 or 4.32 A. Compare two parts only at the same percentage.

**W-4, what a smaller part costs (prose).** The same maker's XAL4040-103ME is
also 10 µH, about 4 mm on a side. Its DCR is up to 92.4 mΩ, four times the
ferrite part's, so 3 A makes `9 · 92.4 mΩ` = 832 mW in it against 207 mW. Its
Isat is 3 A and its Irms 3.1 A.

**W-5, how hot (prose, by hand).** Irms means 40 °C above a 25 °C room: 65 °C.
In a 50 °C case the same current gives about 90 °C (the simple sum; the maker's
eq. 3 gives 93 °C). At 65 °C bare metal, such as the terminals, burns skin in
about a second; other materials take longer (00-06, `cenelec-guide-29`).

## 7. Safety

The instrument reaches 8 A, which no bench step in the course does. The lesson
suggests **no bench step**: a hand meter cannot resolve 23 mΩ through its leads,
and a steady 5 A needs a supply the reader may not have (D-5). §3.1 makes a
callout mandatory where parts get hot enough to burn, so one is needed:

**`:::safety An inductor at its rated current can burn you`**, before the Irms
section. At Irms it runs 40 °C above the room, about 65 °C. The bare metal of its
terminals at that temperature burns skin in about a second. Switch off and let it cool before you
touch it. Do not test an inductor by feeling whether it is warm.

The prose must not suggest pulling a wire off an inductor that carries current
(the kick is 02-04, with its own callout). It may say in one line that an
inductor fights being switched off and that 02-04 covers it.

**Proposed row for the ROADMAP §3.1 table** (not applied here):

| Lesson | Required `:::safety` content |
|---|---|
| 01-04 inductors | An inductor at its rated current runs about 40 °C above the room, hot enough to burn |

## 8. Lesson outline (body at most 2,200 words, about 12 minutes)

Id `01-passives/04-inductors`. Terms are defined in the order shown.

1. **Two parts, both 10 µH** (about 130 words). The situation in §1.
2. **What an inductor does** (about 200). A coil of wire. A steady current
   passes as through a plain wire; when the current tries to change, the coil
   pushes back with a voltage. Terms: inductor, inductance, henry (a 1 H coil
   needs 1 V to change its current by 1 A every second), micro-. Example: the
   coil next to the chip in a phone charger is a claim to **avoid** unless a
   teardown is cited; use "power supplies are full of them (module 05)".
   No formula and no graph against time: 02-04 does that.
3. **More current, less inductance** (about 100). **Instrument here, inside the
   first 450 words.** W-1 up to 4.5 A.
4. **Saturation** (about 300). The core concentrates the magnetic field; past a
   point it cannot take much more, and the coil acts more and more like a coil
   with no core. Terms: core, ferrite, composite (powder pressed with a binder),
   saturation, saturation current (Isat), hard and soft. W-2.
5. **Read the percentage** (about 200). W-3. `:::key`: an Isat without its
   percentage tells you nothing; find the percentage, then compare.
6. **The other limit: heat** (about 300). **Safety callout first.** The wire has
   resistance. Terms: DCR (DC resistance), Irms (the steady current that warms
   the part by a stated amount). `P = I² · DCR` from 00-06: twice the current,
   four times the heat (92 mW at 2 A, 368 mW at 4 A). W-5.
7. **Which limit comes first** (about 250). W-1 to 7.5 A on both cores, W-4.
   Neither core is better in general.
8. **Choosing one** (about 200). Steps: the highest current the part ever sees
   against Isat; the steady current against Irms; the inductance left at your
   current, minus its 20 % tolerance; then size and DCR.
   `:::warning`: Isat falls when the part is hot (`ti-ssztav7` p. 2).
9. **Next** (about 50). 01-05: where these numbers sit on a datasheet. 01-03's
   capacitor did the same thing with voltage.

**References** (same ids EN and ES, note text):

| Id | Note |
|---|---|
| `coilcraft-mss1048` | The ferrite part, MSS1048-103ML: DCR 23.0 mΩ max, Isat 3.08, 3.84 and 4.32 A for a 10, 20 and 30 % drop, Irms 4.79 A for a 40 °C rise; 97 % at 2 A and 53 % at 5 A read from its graph. |
| `coilcraft-xal60xx` | The composite part, XAL6060-103ME: DCR 29.82 mΩ max, Isat 7.6 A for a 30 % drop, Irms 7.0 A for a 40 °C rise; the curve read from its graph to about ±1 %. |
| `coilcraft-xal40xx` | A smaller 10 µH part, XAL4040-103ME: DCR 92.4 mΩ max, Isat 3.0 A, Irms 3.1 A. |
| `coilcraft-doc361` | What Isat and Irms mean, and that either can be the lower one. |
| `ti-ssztav7` | Hard and soft saturation; the percentage is arbitrary and varies between makers; Isat falls with temperature. |
| `openstax-fisica-u2-es` | §14.2: an inductor opposes a change of current, and does nothing to a steady one. |
| `cenelec-guide-29` | Bare metal at about 65–70 °C burns skin in about a second (Figure A.2). |

## 9. Decisions (all **Recommended, awaiting maintainer**)

| # | Decision | Recommendation and reason |
|---|---|---|
| D-1 | Two real, named parts from one maker | Yes. Their tables print the anchors, one maker means one definition of Isat, and the pair shows both answers to the question. The panel says "Ferrite" and "Composite"; only the prose names parts, as examples and not as advice to buy. |
| D-2 | Mix printed points with graph readings | Printed values win where both exist, so typing 4.32 A gives exactly the datasheet's 30 %. The 4-point mismatch is stated in §2. |
| D-3 | Stop the ferrite curve at 5 A | Yes, `— H` beyond. The maker's curve ends there, and an extended line would be invented. |
| D-4 | No temperature readout | Heat in watts plus the printed 40 °C limit. Two printed rises (3.99 A for 20 °C, 4.79 A for 40 °C) do not fit one constant θ (54.6 °C/W and 75.8 °C/W with maximum DCR), so a number in between would be a guess. |
| D-5 | No bench step | See §7. The reader's meter and supply cannot show either effect safely or clearly. |
| D-6 | One safety callout and a new §3.1 row | Yes. 65 °C is above 00-06's burn thresholds. |
| D-7 | Straight lines, shared approach with `mlcc-derating` | Yes; each `-math.ts` keeps its own ten-line helper, or one goes in `core/` if both are built together. |

## 10. Build deviations

Recorded by the instrument agent on 2026-12-30. Everything else in §3 to §6 was
built as written.

| Item | Brief | Built | Why |
|---|---|---|---|
| Limits in the plot | Isat only, a hollow marker labelled `Isat` | Two upright lines, `Isat` and `Irms`, dashed until the current reaches them and solid after. The hollow marker at 7 µH stays, without a label | The plot has to show which limit comes first, and Irms was missing from it. `app-curve` gained `limits` |
| No inductance lost yet | Not marked | A dashed line at 10 µH, named by the `10` on the axis | The gap between the line and the curve is the inductance lost, as in `mlcc-derating` |
| Plot height | y to 12 µH, `h=13` | y to 13 µH, `h=14` | Room for the names of the limits, and the `µH` title stays clear of the `10` |
| Spoken plot label | Isat only | Also names the heating limit | The drawing shows it now |
| Readout notes | Change when a limit is reached | Same words; the window keeps room for the longer form | The panel changed height at each limit. `app-readout` gained `noteAlt` |
| ES limit labels | «Límite de saturación, Isat», «Límite de calentamiento, Irms» | «Isat, límite de saturación», «Irms, límite de calentamiento» | At 375 px one took two lines and the other three, so the two readings did not line up |
| ES wire | «Calor en el hilo» | «Calor en el alambre» | «Alambre» is the word the course already uses |
| Shared code (D-7) | One helper in `core/`, or one each | `core/interpolate.ts`, used by both | `mlcc-derating` gives the same result at 510,018 test inputs before and after |
