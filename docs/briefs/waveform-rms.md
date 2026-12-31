# Brief: `waveform-rms` (lesson 02-01, AC signals: how big is a voltage that never holds still?)

ROADMAP §3 steps 1 and 2 output. The symbol and primitive agent (step 3), the
instrument agent (step 4) and the content agents (steps 5–7) build from this.
Every decision in §11 is **Recommended, awaiting maintainer**. §9 specifies
`app-trace` (ROADMAP A2) as far as 02-01 to 02-04 need it.

Sources are bibliography ids. `sefram-7314-manual` and `keysight-5988-6916` were
added for this lesson on 2026-12-30. `fluke-80v-manual`, `fluke-11x-manual`,
`kuphaldt-liec`, `openstax-fisica-u2-es`, `samsung-cl21b475ko` and
`coilcraft-mss1048` existed.

**Scope (D-1).** ROADMAP gives 02-01 the sine, frequency and period, peak, peak
to peak, RMS, average, phase and the decibel. This brief keeps all but the last
two. **Phase moves to 02-05 and the decibel to 02-06**, the lessons that
first use them. No lesson is added. §10 has the consequences.

## 1. The one question and its consequence

**This voltage swings up to 5 V and down to -5 V, 1000 times a second. Which
steady voltage would heat a resistor as much, and does a meter show it?**

- **Situation.** The capacitor datasheet in 01-05 was tested with "1 kHz,
  1 Vrms". The lesson promised to explain both. How high does that signal go?
- **Misconception corrected.** "An AC voltage is one number, and it is how high
  the voltage goes." The usual number is the RMS value, which says how much the
  signal heats. How high it goes depends on the shape as well.
- **Consequence the reader sees.** Three signals reach the same 5 V. The square
  wave heats like 5 V DC, the sine like 3.54 V, the triangle like 2.89 V. Then
  one of two good meters reads the square wave as 5.55 V, more than the signal
  ever reaches.
- **Takeaway.** The RMS value of a changing voltage is the steady voltage that
  would heat the same resistor as much.

### Not in this instrument

Frequency as a control (D-3), a DC offset, pulses and duty cycle (06), crest
factor, phase, decibels, a cursor, animation (D-8).

## 2. Props and controls

`::widget{type="waveform-rms" shape="sine" peak="5"}`

| Prop | Kind | Default | Parse |
|---|---|---|---|
| `shape` | text | `sine` | `sine`, `square`, `triangle`; anything else → `sine` |
| `peak` | number | `5` | `parseValue`, then clamp to 1 – 5 |

| Control | Kind | Label EN / ES |
|---|---|---|
| Shape | `pix-segment`, 3 radio keys | **Shape** / **Forma**; **Sine**, **Square**, **Triangle** / **Senoidal**, **Cuadrada**, **Triangular** |
| Peak voltage | `app-control`, linear, unit V, 1 – 5 | **Peak voltage** / **Tensión de pico** |

- Constants: 1 kHz and `R` = 1 kΩ. At 5 V the resistor gets at most 25 mW, so no
  setting makes a hot part. 100 Ω would link to 00-06, but a square wave there
  gives 250 mW and 57 °C, hot enough to need a burn callout.
- The minimum is 1 V because the axes are fixed: below it both plots look flat.
- `app-control` keeps three figures. Typing `1.414` stores 1.41, so the reader
  sees 997 mV, not 1 V (W-2). The prose must say so.
- One instance in the lesson.

## 3. What the reader sees

**Nameplate:** `P = ` + accent `Vrms²` + ` / R`. Spoken EN: "average power equals
RMS voltage squared, divided by the resistance".

Three drawings under each other, all 31 units wide, 31 high in total (`cap-holdup`
has 28). Geometry and text were tried in a throwaway mock-up with VT323 at 323 px
and 440 px wide, all shapes, EN and ES, at 5 V and at 1 to 1.41 V: no two labels
touch.

### Circuit (`sch-canvas w=31 h=8`)

| Element | Place (grid units; paths in SVG units) |
|---|---|
| Wires, `flow` 0 | `M50 20 H250` and `M50 60 H250` |
| `schAcSource` (new, §8), name = the shape, value `1 kHz` | (5, 2), pins (50, 20) and (50, 60) |
| `schResistor` vertical, `R`, `1 kΩ` | (15, 2) |
| `schMeter` V, no value | (25, 2) |

No flow blocks: they show a direction, and this current has no fixed one.

### Voltage plot (`app-curve w=31 h=13`)

- x: 0 – 2.6 ms. The signal is drawn for two cycles, 0 to 2 ms. The last 0.6 ms
  stay empty, so the RMS label never sits on the trace. Bare ticks at 0, 1, 2.
- y: `yMin` -6, `yMax` 8, ticks `-5 0 5`, `yTitle="V"`. `yMin` is new (§8).
- `level`: at the RMS value, label **RMS**, `above: true`. Below the line the
  label hits the zero line at low voltages.
- `limits`: one dashed upright line at 1 ms, label **one cycle** / **un ciclo**,
  `side: 'left'`, never `reached`. No new input is needed for the period.
- Points: sine and triangle, 201 samples, so the peaks at quarter cycles are hit.
  Square: corner points only, two per half cycle, for upright edges.

### Heat plot (`app-curve w=31 h=10`)

- Same x, ticks labelled `0 1 2`, `xTitle="ms"`. Equal width and margins keep the
  two plots aligned.
- y: 0 – 36 mW, ticks `0 25`, `yTitle="mW"`. Two digits is all the left margin
  holds, the other reason for 1 kΩ.
- Points: `v² / R`. `level` at the average, label **average** / **media**,
  `above: true` (below, it hits the axis on the triangle).

**Must stay readable at 375 px:** the shape; the RMS line against the peak; the
words "RMS", "one cycle" and "average"; that the heat never goes below zero.

Both axes stay fixed, so changing the shape moves the two dashed lines and
nothing else.

### Readouts (4, in this order)

| # | Label EN / ES | Value | Note EN / ES | Tone |
|---|---|---|---|---|
| 1 | **True-RMS meter** / **Medidor True RMS** | RMS | **RMS: {p} of the peak** / **RMS: {p} del pico** | accent |
| 2 | **Averaging meter** / **Medidor de media** | §4 | sine: **right for a sine** / **correcto con la senoidal**; else **{e} too high**, **{e} too low** / **{e} de más**, **{e} de menos** | plain on the sine, else warn |
| 3 | **Average power** / **Potencia media** | `Vrms² / R` | **same as {rms} of DC** / **igual que {rms} de continua** | plain |
| 4 | **Peak to peak** / **Pico a pico** | `2 · Vp` | **+{Vp} to -{Vp}** / **de +{Vp} a -{Vp}** | plain |

- Percentages with one decimal, unsigned.
- Readout 2 passes `noteAlt`: the sine note when an error shows, and the longest
  error note when the sine shows.
- Use the formatter's hyphen for the minus sign, not U+2212.
- These strings were tried in the real panel at 375, 900 and 1280 px in both
  languages. Every label takes one line and the values line up in pairs.
- The meter readouts are what an ideal meter of each kind would show.

### Spoken text

- **Circuit:** EN "A {shape} signal of 1 kHz with a peak of {vp} is connected
  across a 1 kΩ resistor. A voltmeter is connected across the resistor. A
  true-RMS meter reads {rms}. An averaging meter reads {avg}, {verdict}."
- **Voltage plot:** EN "Voltage against time, two cycles of a {shape} wave. Each
  cycle takes 1 ms. It goes up to {vp} and down to -{vp}. The RMS value is {rms}."
- **Heat plot:** EN "Power in the resistor against time. {course} The average is
  {p}." `course`, sine and triangle: "It rises from zero to {pmax} and back twice
  in each cycle." Square: "It stays at {pmax}."
- ES says the same. No live region.

## 4. Formulas, data origin, pure functions

No measured data. Everything follows from the shapes; the meter model is the
makers' own description.

| Formula | Source |
|---|---|
| `f = 1 / T` | `kuphaldt-liec` vol. II ch. 1 |
| `Vrms = √(average of v²)` over one cycle; sine `Vp / √2` | `openstax-fisica-u2-es` §15.4 |
| The same heat as that steady voltage | `keysight-5988-6916`; `kuphaldt-liec` vol. II ch. 1 |
| `P = Vrms² / R` | the lines above with 00-06's `P = V² / R` |
| Triangle `Vp / √3`; square `Vp` | `kuphaldt-liec` vol. II ch. 1 (0.577 and 1) |
| An averaging meter shows 1.11 times the average of the voltage with its sign removed | `sefram-7314-manual` p. 28; `keysight-5988-6916` |

| Shape | RMS / peak | Average, sign removed / peak | Averaging meter / peak | Error |
|---|---|---|---|---|
| Sine | 0.7071 | 0.6366 | 0.7071 | 0 |
| Square | 1 | 1 | 1.1107 | +11.1 % |
| Triangle | 0.5774 | 0.5 | 0.5554 | -3.8 % |

The factor is `π / (2√2)` = 1.1107, not a rounded 1.11: with 1.11 the sine would
show an error. The Sefram manual prints 1.11 V, +11.0 % and 0.555 V, -3.8 % for
1 V peak. The table was checked by numerical integration over 1,000,000 points.

- `src/app/core/waveform.ts`: `sample(shape, cycles)` → -1 … 1, and
  `points(shape, cycles)`. It goes in `core/` because 02-02 draws the same shapes.
- `waveform-rms-math.ts`: `parseShape`, `solve(shape, peak)` → rms, averaging
  reading, error, average power, peak power.
- Spec: the closed forms against an average of `sample()` (1e-4), W-1 to W-3
  through the formatters, the averaging error on the sine formats as 0, a bad
  `shape`, `peak` 0 and 9.

**Assumptions the code comment states:** centred on 0 V; ideal shapes; ideal
meters inside their frequency range; 1 kHz is far too fast for the resistor's
temperature to follow, so only the average counts.

## 5. Worked examples (computed by script with `core/format.ts`)

ES shows the same figures with a decimal comma and a space before `%`.

**W-1, one height, three shapes** (peak 5 V, peak to peak 10 V).

| Shape | True-RMS meter | Averaging meter | Average power |
|---|---|---|---|
| Sine | 3.54 V, 70.7 % of the peak | 3.54 V | 12.5 mW, half of 25 mW |
| Square | 5 V, 100 % | 5.55 V, 11.1 % too high | 25 mW |
| Triangle | 2.89 V, 57.7 % | 2.78 V, 3.8 % too low | 8.33 mW, a third |

Check with 00-06's rule: 3.54 V DC on 1 kΩ gives `3.54² / 1000` = 12.5 mW.

**W-2, the promise of 01-05.** "1 kHz, 1 Vrms": one cycle takes `1 / 1000 Hz` =
1 ms. For a sine the peak is `1 V · 1.414` = 1.41 V, and 2.83 V peak to peak.
In the instrument, `1.41` with Sine shows 997 mV: the box keeps three figures.
With the inductor's "100 kHz, 0.1 Vrms": 10 µs and a 141 mV peak, by hand. The
datasheets do not name the shape, so the prose says "for a sine".

**W-3, the same 1.41 V peak, other shapes.** Square 1.41 V RMS, averaging meter
1.57 V. Triangle 814 mV, averaging meter 783 mV. So a peak alone does not give
the RMS value.

**W-4, why not the plain average.** Over one cycle the average voltage is 0 V:
it is as long above zero as below. With the sign removed a 5 V sine averages
3.18 V, and 3.18 V DC gives 10.1 mW, not 12.5 mW. Squaring first gets it right.

By hand with a 5 V sine, at eight equal steps of one cycle, v² is 0, 12.5, 25,
12.5, 0, 12.5, 25, 12.5. The average is 12.5 and its square root 3.54.

**W-5, a peak that matters (prose, by hand).** An enclosed plug-in adapter marked
"12 V AC" gives an RMS value. For a sine its peak is `12 V · 1.414` = 17 V. A
capacitor rated 16 V (01-02) is not enough across it. Module 05 uses one.

## 6. Safety

Nothing suggested exceeds 5 V. **No bench step (D-6):** the reader has no signal
source yet, and the only AC most homes offer is the one the course forbids.

That is also why one callout is needed. The lesson explains the AC setting of a
meter, and the obvious thing to try it on is a wall socket. It goes before the
paragraph that mentions the setting:

**`:::safety The AC setting is not for the wall socket`.** Wall sockets carry AC
at a voltage that can kill. The number printed for it is an RMS value, so the
peak is higher still. Do not test your meter there, whatever CAT rating it has
(00-05). This course measures AC only at low voltage, and lesson 05-04 says from
what.

**May be said:** wall voltage is AC, its usual number is an RMS value, its peak
is higher. **May not be said:** its value or peak in volts, its frequency as an
example, how to measure it, or any mains appliance as an example. Use the two
datasheet signals and the low-voltage adapter.

**Proposed row for the ROADMAP §3.1 table** (not applied here):

| Lesson | Required `:::safety` content |
|---|---|
| 02-01 ac-signals | The meter's AC setting is not for the wall socket: mains can kill, and its peak is above the number printed |

## 7. Lesson outline (body target 1,600 words; limit 2,200)

Id `02-time-and-frequency/01-ac-signals`. Working title "AC signals: peak, RMS
and what your meter shows". Terms are defined in the order shown.

1. **What does 1 Vrms mean?** (about 120 words). The situation in §1. Term:
   signal (here, a voltage that changes with time).
2. **One cycle** (270). AC (alternating current; 00-07 gave one line without the
   abbreviation), waveform, cycle, sine wave, period, frequency, hertz, kHz.
   `f = 1 / T`; 1 kHz is 1 ms, 100 kHz is 10 µs. Then peak, peak to peak.
   **Instrument at the end, inside the first 450 words**, after one sentence
   that names the two plots.
3. **Which steady voltage heats as much?** (380). A numbered walk through W-1:
   Sine, Square, Triangle at 5 V, reading only the RMS and the power. The
   resistor is too slow to follow, so its heat is the average. Terms: average
   power, **RMS value**, square wave, triangle wave. `:::key`: the takeaway. An
   AC voltage is given as RMS unless it says otherwise.
4. **Square, average, root** (200). W-4. Root mean square names the three steps
   in reverse. The 0.707 belongs to the sine only.
5. **Back to the datasheet** (170). W-2, W-5.
6. **What your meter shows** (330). **Safety callout first.** Terms: true-RMS
   meter, averaging meter (say once that makers write "average-responding").
   W-1's second column. Both kinds agree on a sine. The Fluke 87V, 00-05's
   example, is true RMS; the 83V in the same manual is calibrated for a sine.
   Look for "True RMS" on the front. Two limits: a frequency range (45 Hz to
   1 kHz for AC volts on the Fluke 115), and the AC setting leaves out any steady
   voltage.
7. **RMS for current** (80). 01-04's promise: with a changing current it is the
   RMS value that heats the wire, `P = Irms² · R`. For a steady current it is the
   current itself.
8. **Next** (50). 02-02 shows a signal's shape on a screen, which no meter
   reading can.

Cut first if long: W-5, then the 100 kHz example. Do not mention phase or
decibels, not even as a pointer.

ES: «corriente alterna (CA o AC)», «forma de onda», «ciclo», «onda senoidal» (say
once: also «sinusoidal»), «período», «frecuencia», «hercio», «pico», «pico a
pico», «valor eficaz (RMS)», «valor medio», «medidor de verdadero valor eficaz
(True RMS)». The readouts keep "True RMS" because it is printed on meters.

### References and note text (EN; the ES notes say the same)

| Id | Note |
|---|---|
| `sefram-7314-manual` | Averaging meters scale the average by 1.11, which is right for a sine only. For 1 V peak they show 1.11 V on a square wave (+11.0 %) and 0.555 V on a triangle wave (-3.8 %) (p. 28). |
| `keysight-5988-6916` | RMS is found by squaring, averaging and taking the root. A 1 V peak sine heats a resistor like 0.707 V DC. The factors 0.707 and 1.11 hold for sines only. |
| `fluke-80v-manual` | The 87 is true RMS, also on square and triangle waves with no DC offset (p. 13); AC is measured without its DC part (p. 44). The 83 is calibrated to the RMS value of a sine wave (p. 48, note 1, on current). |
| `fluke-11x-manual` | AC volts on the 115 and 117: true RMS, specified from 45 Hz to 1 kHz (Table 6, p. 16). |
| `kuphaldt-liec` | Vol. II, chapter 1: cycle, period, frequency, peak, peak to peak, average and RMS; 0.577 for a triangle. |
| `openstax-fisica-u2-es` | §15.4: the RMS value is the root of the average of the square over one period; for a sine, the peak divided by √2. |
| `samsung-cl21b475ko` | The test signal: 1 kHz, 1.0 Vrms (p. 2). |
| `coilcraft-mss1048` | The test signal: 100 kHz, 0.1 Vrms (p. 1, note 2). |

## 8. Symbols and primitives to build first (step 3)

1. **`schAcSource`** (ROADMAP A1, module 02 row). Vertical, 4 units long, pins
   (0, 0) and (0, 40), the 24 × 24 stepped body of `schMeter`, and a small sine
   inside: `M-7 20 L-5 17 L-3 16 L-1 18 L1 22 L3 24 L5 23 L7 20`. Sloping on
   purpose: a stepped one reads as a square wave. Inputs `name`, `value`, `dim`,
   `highlight`; no `+`. The sine is the general sign for an AC source and does not
   change with the shape; the name beside it does.
2. **`app-curve` gains one optional input, `yMin`** (default 0; §9.1).

SPST switch and scope probe wait for the lessons that draw them.

## 9. `app-trace` (ROADMAP A2) as far as 02-01 to 02-04 need it

### 9.1 For 02-01: extend `app-curve`, build nothing new

02-01 has one series per plot, no motion and no cursor. All it lacks is a y axis
that goes below zero. `yMin`:

- Default 0, and then output identical to today's: the existing specs pass
  unchanged.
- Below 0: `mapY` runs from `yMin` to `yMax`; a solid axis line crosses the plot
  at y = 0; ticks, `level` and clamping accept `yMin … yMax`; the x ticks and
  their labels stay on the bottom edge, clear of the trace.
- Spec: zero in the right place, a negative tick and a negative level, clamping
  at both ends, one whole-unit vertex per point, `yMin ≥ yMax` draws nothing.

02-06's Bode plot needs the same input for negative decibels.

### 9.2 For 02-02 to 02-04: a thin `app-trace` around `app-curve`

Build it in 02-02's step 3, with its first real user. `app-trace` owns time;
`app-curve` owns drawing.

| Lesson | Needs beyond §9.1 |
|---|---|
| 02-02 `scope-basics` | A 10 × 8 division grid, a trace that slides until it triggers, a mark at the trigger level |
| 02-03 `rc-transient` | Two named signals on one voltage axis (the step and the capacitor), τ (`limits`), 63 % (`level`), a cursor |
| 02-04 `rl-transient` | Current and voltage, in two stacked traces with one cursor (no second y axis); a spike narrower than one drawn column |

Inputs:

| Input | Meaning |
|---|---|
| `channels` | One or two of `{ name, at: (t: number) => number }`, seconds in, axis units out |
| `t0`, `span` | Left edge and width of the window, seconds. Sliding means the widget changes `t0` |
| `yMin`, `yMax`, `yTicks`, `yTitle` | Passed through |
| `grid` | Divisions `{ x, y }`, or none |
| `breaks` | Times that must be sampled on both sides: edges, spikes |
| `cursor` | A time, or none: a dashed guide and a marker on each channel |
| `label` | The spoken sentence |

- **Axes.** `app-trace` works out the time ticks and writes them with `formatSI`
  in the page's language: the prefix once in the title ("ms"), numbers on ticks.
- **Sampling.** A pure `traceColumns(at, t0, span, columns, breaks)` in
  `core/waveform.ts`: one column per SVG unit of plot width (about 260), eight
  samples in each, keeping the lowest and highest in the order they occur. That
  is about 2,000 evaluations, ROADMAP A2's "2k-point" case, and a path of at most
  about 520 vertices. Nothing narrower than a column is lost if it is in `breaks`.
- **`app-curve` gains** a second series and the grid.
- **Two channels** differ by line, not only by colour: the first solid, the second
  dashed, each with its name at its right end in a clear strip as in §3.

### 9.3 Static by default, motion only where it is the lesson

- 02-01, 02-03 and 02-04 are still pictures. Only 02-02 moves, because an
  untriggered trace that will not hold still is its subject.
- **No plot reads a clock.** The widget holds a whole-number `frame` signal and a
  pure function turns it into `t0`. A small ticker adds one to it, starts after the
  first browser render, and stops when the tab is hidden or the instrument is
  scrolled away. No `Date`, `performance` or timer in `app-curve`, `app-trace` or
  any `-math.ts`.
- **Prerendering** draws frame 0, the same in the server and the browser.
- **Tests** set `frame` and read the path. No fake timers.
- **Speed:** at most three jumps a second, so the three-flashes limit (WCAG 2.3.1)
  is met whatever the size.
- **Pause** is a visible key (WCAG 2.2.2), beside a **Next sweep** key that adds
  one frame.
- **Reduced motion:** the ticker never starts. Next sweep still shows, one step at
  a time, that each sweep starts at a different point.

### 9.4 Text equivalent and cursor

- One `role="img"` SVG with a `label` sentence: what is plotted, the window, the
  headline numbers. While moving it says the state ("not triggered: each sweep
  starts at a different point"), never the frame, and there is no live region.
- The cursor is an `app-control` named "Time", as in the other plots, so it has a
  keyboard, a text box and a spoken value. Values at the cursor go to
  `app-readout`. Nothing inside the SVG takes focus.

### 9.5 Pixel look

As `app-curve`: `crispEdges`, stroke 2, whole units, no circles, no glow, no fade.
Grid lines are 1 unit wide, muted, under everything, and dropped in forced
colours. The zero line is a normal axis line.

### 9.6 Why not a separate component now

- A parallel `app-trace` would repeat about 200 lines of scales, ticks, margins,
  levels, limits, markers, forced colours and their specs. Two plots stacked in one
  panel, as here, must share margins to line up.
- Building all of A2 in 02-01 would fix its inputs before anything uses them.
- `app-histogram` stays apart: bars and bins are another kind of data.

## 10. Consequences of the split for ROADMAP (proposed, not applied)

| Place | Change |
|---|---|
| Module 02 table, 01 | "AC signals: frequency, period, peak, RMS and what a meter shows"; instrument: "shape and peak → RMS, average power, peak to peak; a true-RMS and an averaging meter disagreeing on a square and a triangle wave" |
| Module 02 table, 05 | Add phase: one signal ahead of another, in degrees, next to the first case where it happens (a capacitor's current and voltage). About 200 words, plus the planned complex-numbers sidebar |
| Module 02 table, 06 | Add the decibel: 20 · log of a voltage ratio, 10 · log of a power ratio, -3 dB, always with its reference. About 250 words, before the first Bode plot |
| Paragraph under the table | "where RMS, phase and dB are used" → RMS here, phase in 02-05, dB in 02-06 |
| A2 row | A dated note: `yMin` in 02-01, `app-trace` around `app-curve` in 02-02 |
| §5, module 02 row | "First user of `app-trace`" is 02-02 |
| §3.1 table | The row in §6 |

- **Counts do not change:** module 02 keeps 7 lessons and 7 instruments, the course
  69 and 66. REVIEW M-04 stays resolved: each idea is still taught before or where
  it is first used.
- **Module 08** uses decibels and comes after 02-06.
- **Nothing before 02-05 needs phase.** 02-02 needs only "the trace starts at a
  different point".
- **Risk:** 02-06 is the starred instrument and now also introduces the decibel. If
  its outline passes 2,000 words, split it then (decibel and Bode reading, then
  filters), which would add one lesson.
- `_module.md` (EN and ES) says "Sine waves, RMS and decibels, and the
  oscilloscope". True for the module, but in the wrong order. The content agent may
  move "decibels" next to "Bode plots".
- For 02-06, NIST SP 811 §8.7 was opened on 2026-12-30: 20 lg for field
  quantities, 10 lg for power, the reference must always be stated
  (BIBLIOGRAPHY §8). Not added to the YAML, because nothing cites it yet.

## 11. Decisions (all **Recommended, awaiting maintainer**)

| # | Decision | Recommendation and reason |
|---|---|---|
| D-1 | How much 02-01 teaches | Keep sine, period, frequency, peak, peak to peak and RMS. Phase goes to 02-05, the decibel to 02-06. The lesson already defines about 17 terms, neither idea helps answer its question, and the reader would wait four or five lessons to use them. |
| D-2 | Anchor RMS in heat | Yes, with a second plot of the power. 00-06 taught `P = V² / R`, and the plot shows why the average of the square counts. |
| D-3 | No frequency control | Two controls. Frequency changes none of the four readings. The period is marked in the plot, and 02-02 has the time axis as its subject. |
| D-4 | Two meters as readouts | Yes, side by side, first row. It is the consequence a reader can meet at the bench. RMS has no third readout: a true-RMS meter shows it. |
| D-5 | 1 – 5 V and 1 kΩ | 5 V ties to USB. 25 mW warms a 1/4 W part by about 3 °C (00-06) and fits the axis. |
| D-6 | No bench step | See §6. 02-02 or 05-04 can have one. |
| D-7 | One safety callout and a new §3.1 row | Yes. The lesson explains the AC setting, and the nearest AC is a wall socket. |
| D-8 | Extend `app-curve` now, `app-trace` in 02-02 | See §9.6. Static drawing answers this question, and motion would need a pause key for no gain. |
| D-9 | "Averaging meter" for "average-responding" | Shorter, plainer, and it fits one line at 375 px. The prose gives the makers' term once. |
| D-10 | The meters' errors with one decimal | 11.1 % and 3.8 % match the maker's table (11.0 and 3.8). |

## 12. Checks for the build

- `yMin` left at 0 changes no existing plot: compare the prerendered SVG paths of
  `thevenin`, `cap-holdup`, `mlcc-derating`, `inductor-derating` and
  `datasheet-figure`, before and after.
- W-1 to W-3 typed in the browser, EN and ES.
- 375, 900 and 1280 px, both themes, keyboard only, forced colours. The readout
  values line up, and the panel keeps its height through all three shapes.
- `check-glyphs`, contrast, axe in four theme states, unit tests.
- Lesson: instrument within 450 words, body at most 2,200 in each language, the
  safety callout before the AC setting is mentioned, no mains figure anywhere.
