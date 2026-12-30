# Brief: `cap-holdup` (lesson 01-02, Capacitors: what C means, and which kind to use)

ROADMAP §3 step 2 output. The symbol and primitive agent (step 3), the
instrument agent (step 4) and the content agents (steps 5–7) build from this.
Every decision in §9 is **Recommended, awaiting maintainer**.

Sources are bibliography ids. `microchip-atmega328p`, `kuphaldt-liec` and
`openstax-fisica-u2-es` existed; `chemicon-kmq`, `chemicon-al-precautions`,
`chemicon-al-technote`, `tdk-al-general`, `kemet-goldmax-x7r` and `wima-mks2`
were added for this lesson on 2026-12-29, each read at the maker's own URL.

## 1. The one question and its consequence

**The supply disappears. How long does this capacitor keep the chip running
before its brown-out detector resets it?**

- **Situation.** A data logger wants to write its last 16 bytes when somebody
  pulls the plug. On the ATmega328P, writing takes 3.3 ms per byte, so it needs
  52.8 ms of power that no longer comes from the supply.
- **Misconception corrected.** "A capacitor is a small battery: it holds 5 V
  until it is empty." Its voltage starts to fall at once, and the chip stops at
  the threshold, not at zero. With a 2.7 V threshold it uses only 46 % of the
  stored charge.
- **Consequence the reader sees.** 470 µF gives 208 ms and the 16 bytes are
  saved. 100 nF gives 44.2 µs, and nothing is. 100 µF looks large and still
  misses (44.2 ms).
- **Takeaway.** Hold-up time is `t = C · ΔV / I`: capacitance, times the
  voltage you can afford to lose, over the current drawn.

### Constant current, not a resistive load (D-1)

The chip is modelled as drawing the same current all the way down.

1. A resistor's current falls with the voltage, so the discharge is an
   exponential, which the course teaches in 02-03. Constant current gives a
   straight line and one multiplication.
2. **The error is on the safe side.** The real chip draws less as its supply
   falls: ATmega328P Fig. 35-5 (8 MHz, 25 °C, read from the plot) goes from
   about 5.4 mA at 5 V to about 2.6 mA at 2.7 V. Using the 5 V current
   throughout understates the time:

| Model, 470 µF, 5 V to 2.7 V | Hold-up |
|---|---|
| Constant 5.2 mA (the instrument) | 208 ms |
| Resistor, 5 V / 5.2 mA = 962 Ω | 278 ms |
| Integrated along Fig. 35-5 (plot reading, rough) | about 290 ms |

The prose says this in two sentences, without the word "exponential": the real
chip takes less current as the voltage falls, so the true time is somewhat
longer. The table stays in this brief.

### Not in this instrument

Supply control (D-2), voltage rating, ESR, leakage, stored energy in joules,
recharging, ceramic loss under DC voltage (that is 01-03).

## 2. Props

`::widget{type="cap-holdup" c=470u i=5.2m bod=2.7}`

| Prop | Meaning | Default | Range |
|---|---|---|---|
| `c` | Capacitance | `470u` | 100 nF – 1000 µF, snapped to E24 |
| `i` | Load current | `5.2m` | 1 mA – 100 mA, 3 significant figures |
| `bod` | Brown-out threshold, volts | `2.7` | `2.7` or `4.3`; anything else becomes 2.7 |

All three are read with `parseValue(this.props()['…'], …)`, so they are numeric
to the build check. The supply is a constant, 5 V. One instance in the lesson.

## 3. Controls (3)

| Control | Kind | Range |
|---|---|---|
| Capacitance (ES «Capacitancia») | `app-control`, `log`, `e24`, unit F | 100 nF – 1 mF |
| Load current («Corriente de la carga») | `app-control`, `log`, unit A | 1 mA – 100 mA |
| Reset threshold («Umbral de reinicio») | `pix-segment`, 2 keys | 2.7 V, 4.3 V |

- The two thresholds are typical ATmega328P brown-out levels (Table 29-12),
  both below 5 V, so no state starts already in reset. The chip's third level,
  1.8 V, is left out (D-10).
- The current stops at 1 mA because capacitor leakage, which the model leaves
  out, starts to matter below that (W-5).
- `formatSI` writes 1000 µF as `1 mF`. Parts are printed `1000 µF`; the prose
  says once that they are the same.

## 4. What the reader sees

**Nameplate:** `t = C · ` + accent `ΔV` + ` / I`. Check `Δ` with
`tools/check-glyphs.mjs`; the fallback is `t = C · (5 V − Vr) / I`. Do not use
`Vth`, which is Thévenin's in 00-07. Spoken: "hold-up time equals capacitance
times the voltage drop, divided by the current".

### Schematic (`sch-canvas w=31 h=16`)

Only existing symbols, plus one small addition (the capacitor's `+`, D-4). The
lost supply is a **gap between two open terminals**, so no switch symbol is
needed (SPST belongs to module 02).

| Element | Place (grid units; paths in SVG units) |
|---|---|
| `schSource` 5 V, `dim` | (4, 5), pins (40, 50) and (40, 95) |
| Supply wires, `dim`, flow 0 | `M40 50 V40 H80`, `M40 95 V130 H170` |
| `schTerminal` × 2, no names | (8, 4) and (12, 4), nothing between them |
| `schLabel` "supply lost" («sin alimentación») | (10, 2.8), `anchor="middle"` |
| Dead stub, flow 0 | `M120 40 H170` |
| `schCapacitor` C, value, `plus` | (17, 7), pins (170, 70) and (170, 106) |
| Live loop, `flow` from I | `M170 70 V40 H270 V60`, `M270 110 V130 H170 V106` |
| `schBox` named `MCU` | (24, 6), w 6, h 5 |
| `schLabel` load current, accent | (27, 8.8), `anchor="middle"` |
| `schCurrent` `I`, pointing right | (21, 4) |
| `schJunction` × 2, `schGround` | (17, 4), (17, 13); ground at (17, 13) |
| `schLabel` verdict, "16 bytes: saved" or "16 bytes: lost" (accent) | (30.6, 15), `anchor="end"` |

`plus` is on from 10 µF up, where the part is usually an aluminium
electrolytic, and off below (a drawing convention of this course, D-4).

### Plot (`app-curve w=31 h=12`, under the drawing)

- x: time since the supply was lost, linear from 0. `xMax` is the smallest
  power of ten with `t ≤ 0.6 · xMax`, so the line covers 6 % to 60 % of the
  width. Within a decade the slope visibly changes; a new decade changes the
  tick labels. Ticks at 0, half and `xMax`, labelled through `formatSI`.
- y: 0 to 6.5 V, ticks labelled `0` and `5` only (`CURVE_MARGIN.left` has no
  room for "2.7 V"). `yTitle="V"`, `xTitle="t"`.
- Series: two points, (0, 5) and (t, threshold). The line **ends at the
  threshold**: after the reset the chip's current is unknown, so nothing is
  drawn there.
- Marker: filled, at (t, threshold), `guide` on, no label.
- **Threshold line:** dashed, horizontal, labelled "reset at 2.7 V"
  («reinicio a 2,7 V») at its right end, below the line. `app-curve` cannot
  draw it today: it needs the optional `level` input of D-3.

Spoken label: "Voltage across the capacitor against time. It falls in a
straight line from 5 V and reaches the {threshold} reset threshold after {t}."

### Readouts (4)

| Label EN / ES | Value | Note | Tone |
|---|---|---|---|
| Hold-up time / Tiempo de reserva | `t` | "from 5 V to {threshold}" | accent |
| Voltage falls at / La tensión baja a | `I / C`, V/s | "I / C" | plain |
| Charge used / Carga eléctrica usada | `C · ΔV` | "{share} of {C · 5 V}" | plain |
| Time to save / Tiempo para guardar | 52.8 ms, constant | by tone, below | by tone |

Tone of "Time to save" (`need` = 52.8 ms):

| Condition | Tone | Note |
|---|---|---|
| `0.8 · t ≥ need` | signal | "16 bytes: saved" |
| `need ≤ t`, `0.8 · t < need` | warn | "a −20% part fails" |
| `t < need` | danger | "16 bytes: lost" |

The 0.8 is the capacitor's tolerance, ±20 % (`chemicon-kmq`), so 01-01's idea
returns. The note carries the meaning without colour. The canvas `label` states
the circuit, all three settings, the hold-up time and that same verdict.

## 5. Formulas, sources, pure functions

| Formula | Source |
|---|---|
| `Q = C · V`; 1 F = 1 C per volt | `openstax-fisica-u2-es` §8.1, eq. 8.1 |
| `I = C · dV/dt` | `kuphaldt-liec` vol. I ch. 13, "Capacitors and calculus"; or from `Q = C · V`: lose ΔQ in Δt |
| `t = C · (5 − Vr) / I` | the line above with constant I |
| Charge used, share | `C · (5 − Vr)`, `(5 − Vr) / 5` |
| `need = 16 × 3.3 ms = 52.8 ms` | `microchip-atmega328p` Table 8-2 (typical) |

Device figures, all from `microchip-atmega328p`, DS40002061A:

- 5.2 mA typical, 9 mA maximum, active at 8 MHz and 5 V (Table 29-8, p. 312).
- Brown-out threshold for the 2.7 V setting: 2.5 / 2.7 / 2.9 V min/typ/max
  (Table 29-12, p. 314). Reset is immediate below it (§11.5, p. 58).
- 8 MHz is inside the safe area at 2.7 V, where the limit is 10 MHz (Fig. 29-1,
  p. 312). 16 MHz is not, which is why the lesson uses the 8 MHz figure. The
  limit falls to 4 MHz at 1.8 V, so 8 MHz needs about 2.4 V.

Put `solveHoldup`, `holdupTone`, `plotSpan` and `parseThreshold` in
`src/app/widgets/cap-holdup/cap-holdup-math.ts`. The controls keep C and I
positive, so there is no division by zero. Spec cases: W-1 to W-3 through the
formatters, the three tones at 100, 120 and 150 µF, `plotSpan` on both sides
of `t = 0.6 · 10^k`, and a bad `bod`.

**Assumptions the code comment states:** constant current; the supply opens (it
is not shorted) and only this chip is on the rail; ideal capacitor at its
marked value; typical figures.

## 6. Worked examples (computed by script with `core/format.ts`)

**W-1, start state.** 470 µF, 5.2 mA, 2.7 V.
`t = 470 µF · (5 V − 2.7 V) / 5.2 mA` = **208 ms**. Voltage falls at
**11.1 V/s**. Charge used **1.08 mC**, 46 % of 2.35 mC. Saved (signal).

**W-2, change only the capacitor.**

| C | Hold-up | Falls at | 16 bytes |
|---|---|---|---|
| 100 nF | 44.2 µs | 52 kV/s | lost |
| 100 µF | 44.2 ms | 52 V/s | lost |
| 120 µF | 53.1 ms | 43.3 V/s | saved, but a −20 % part fails (42.5 ms) |
| 150 µF | 66.3 ms | 34.7 V/s | saved, −20 % part too (53.1 ms) |
| 470 µF | 208 ms | 11.1 V/s | saved |
| 1000 µF (`1 mF`) | 442 ms | 5.2 V/s | saved |

Smallest value that works on paper: `52.8 ms · 5.2 mA / 2.3 V` = 119 µF.

**W-3, change only the threshold or the load** (470 µF).

| Setting | Hold-up | Charge used |
|---|---|---|
| 2.7 V | 208 ms | 1.08 mC, 46 % |
| 4.3 V | 63.3 ms (warn) | 329 µC, 14 % |
| 2.7 V, load 20 mA | 54 ms (warn) | 1.08 mC, 46 % |

**W-4, the design check (prose).** Everything at its bad end: C 20 % low
(376 µF), 9 mA, threshold 2.9 V. `376 µF · 2.1 V / 9 mA` = **87.7 ms**, still
over 52.8 ms. Working backwards, `9 mA · 52.8 ms / 2.1 V` = 226 µF, and
226 / 0.8 = 283 µF marked, so 330 µF is the next E12 value up. The instrument
cannot reproduce this (it has no 2.9 V key); the prose says it is done by hand.

**W-5, what the model leaves out (brief; one line each in prose).** From
`chemicon-kmq`, for 470 µF, 25 V: leakage at most `0.03 · C · V` = 353 µA at
the rated voltage after 1 minute, 7 % of the load. ESR from tan δ ≤ 0.16 at
120 Hz: `0.16 / (2π · 120 Hz · 470 µF)` = 0.45 Ω at most, a 2.3 mV drop at
5.2 mA. Neither changes the answer.

**W-6, size (prose).** Same series, same 10 × 12.5 mm can: 1000 µF at 16 V,
470 µF at 25 V, 330 µF at 35 V, 220 µF at 50 V. A 4.7 µF, 63 V film part is
11 × 18 × 7.2 mm: 1.43 cm³ against the can's 0.98 cm³, for a hundredth of
the 470 µF.

**W-7, bench step (prose, D-6).** 9 V battery clip, 100 Ω to the capacitor's
+, 470 µF 25 V electrolytic, then 1 kΩ and a red LED across the capacitor. The
LED takes about 2 V, 00-01's figure (`kingbright-wp7113id`: 1.9 V typical). LED current
`7 V / 1100 Ω` = 6.36 mA; the capacitor sits at 8.36 V. Unclip the battery: it
falls at 13.5 V/s at first, so the LED fades over roughly half a second or more
instead of going out at once. The 100 Ω limits the charging surge to 90 mA.

## 7. Safety

Nothing suggested exceeds 9 V or 1000 µF. Two callouts, both placed before the
bench step.

1. **`:::safety Electrolytic capacitors go one way round`.** The long lead is +
   (`chemicon-kmq` drawing); the can marks the − side (`kuphaldt-liec`).
   Reversed, or above its rated voltage, the part heats, makes gas, and its
   vent can open (`chemicon-al-technote` §5-6; `tdk-al-general` p. 5). The gas
   is over 100 °C (`chemicon-al-precautions` p. 4). Check polarity before
   connecting, keep your face away, and disconnect if it gets warm. If
   electrolyte or the gas reaches your eyes, flush them with water at once; wash
   it off skin with soap and water (`chemicon-al-precautions` p. 4).
2. **`:::safety A capacitor stays charged after the power goes`.** Discharge it
   through a 1 kΩ resistor before touching the circuit
   (`chemicon-al-precautions` p. 2), wait ten seconds, check with the meter.
   Never short it with a wire. Never open mains power supplies, camera flashes
   or microwave ovens: their capacitors can hold a dangerous voltage after
   unplugging (ROADMAP §3.1, "Never suggested"; no figure is given).

**Proposed row for the ROADMAP §3.1 table** (not applied here):

| Lesson | Required `:::safety` content |
|---|---|
| 01-02 capacitors | Electrolytic polarity and rated voltage: reversed or over-voltage parts heat, gas and vent; keep your face away. A capacitor stays charged after the power goes: discharge through a resistor, never a wire; never open mains supplies, camera flashes or microwave ovens |

## 8. Lesson outline (body at most 2,200 words)

Terms are defined in the order shown. Neither nano-, pico-, farad nor reset is
in `glossary.md` yet; capacitor has one line from 00-03.

1. **The plug is pulled** (about 120 words). The data logger and its 16 bytes.
   Terms: EEPROM (memory that keeps its contents without power), reset,
   brown-out detector.
2. **What C means** (about 200). Two plates and an insulator; charge per volt.
   Terms: capacitor (full), plate, dielectric, capacitance, farad, nano-, pico-.
   Example: 470 µF at 5 V holds 2.35 mC.
3. **How fast it empties** (about 120). Lose charge, lose voltage:
   `I = C · ΔV/Δt`, rearranged to `t = C · ΔV / I`. Terms: hold-up time.
   **Instrument here, inside the first 450 words.**
4. **Reading it** (about 300). W-1, W-2, W-3. `:::key`: the time depends on the
   voltage you can lose, not on the voltage you start with. The constant-current
   sentence.
5. **Three families** (about 400). A table: X7R ceramic (`kemet-goldmax-x7r`:
   100 pF – 10 µF, 25 – 250 V, no polarity), film (`wima-mks2`: 10 nF – 4.7 µF,
   63 – 630 V), aluminium electrolytic (`chemicon-kmq`: 22 µF – 22,000 µF,
   6.3 – 450 V, polarised). When to pick each; W-6. Codes: 104 is 10 and four
   zeros in pF, so 100 nF; K ±10 %, M ±20 %. Pointer: ceramics lose capacitance
   under voltage (01-03).
6. **Voltage rating and polarity** (about 250). Rated voltage is a limit, not
   what the part supplies. Course rule: choose a rating above the highest
   voltage the part can see, with margin (a convention). Safety callout 1.
7. **What a real one adds** (about 200). ESR as a small resistor in series with
   the capacitor; an electrolytic's is under half an ohm here and does not
   matter at 5 mA; it matters at large or fast-changing currents (05-04), and
   02-05 puts numbers on it. Leakage in one sentence.
8. **Choosing the part** (about 200). W-4. What the lesson skips: the chip must
   notice that the supply went (comparators, module 04), and the rest of the
   board must not drain the capacitor (diodes, module 03).
9. **Try it** (about 200). Safety callout 2, then W-7.
10. **Next** (about 40). `:::note` pointing to 01-03.

ES: «condensador» (glossary; `openstax-fisica-u2-es` uses it too),
«capacitancia», «faradio», «carga eléctrica» for charge and «carga» for the
load, «reinicio», «detector de caída de tensión (brown-out)».

### References and note text (EN; the ES notes say the same)

| Id | Note |
|---|---|
| `microchip-atmega328p` | "ATmega328P at 8 MHz and 5 V: 5.2 mA typical, 9 mA maximum (Table 29-8); brown-out levels 2.7 V (between 2.5 and 2.9 V) and 4.3 V (Table 29-12); EEPROM write 3.3 ms (Table 8-2); current falls with supply voltage (Fig. 35-5)." |
| `kuphaldt-liec` | "Vol. I ch. 13: a capacitor's current is proportional to how fast its voltage changes; ceramic and film parts have no polarity, electrolytics do." |
| `openstax-fisica-u2-es` | "§8.1: C = Q/V, and one farad is one coulomb per volt." |
| `chemicon-kmq` | "KMQ series: ±20 %, 22 to 22,000 µF, 6.3 to 450 V; can sizes and ratings; the longer lead is +." |
| `chemicon-al-technote` | "Reverse voltage and over-voltage make heat and gas and can open the vent (§5-6); electrolytics level off at a higher impedance than film parts (Fig. 15)." |
| `chemicon-al-precautions` | "Never apply reverse voltage; discharge through about 1 kΩ; vented gas is over 100 °C." |
| `tdk-al-general` | "How an electrolytic is built, why it is polarised, and ESR (§1, §3.5)." |
| `kemet-goldmax-x7r` | "X7R ceramic with legs: 100 pF to 10 µF, 25 to 250 V, no polarity; capacitance changes with voltage." |
| `wima-mks2` | "Polyester film: 0.01 to 4.7 µF, 63 to 630 V; 4.7 µF, 63 V is 11 × 18 × 7.2 mm." |
| `kingbright-wp7113id` | "A red LED takes about 2 V: 1.9 V typical, 2.3 V maximum at 10 mA (bench step)." |

## 9. Decisions (all: Recommended, awaiting maintainer)

| # | Decision | Reason |
|---|---|---|
| D-1 | Constant-current load | No exponential before 02-03, and the datasheet curve shows the error is on the safe side (208 ms against about 290 ms). |
| D-2 | Supply fixed at 5 V; three controls | The threshold keys already teach ΔV, and no state can start below the threshold. |
| D-3 | Add an optional `level` input (`{ at, label }`, dashed horizontal line) to `app-curve` | The threshold crossing is the event the plot shows. Without it, fall back to the marker alone. 02-03 can reuse it. |
| D-4 | Add an optional `plus` input to `schCapacitor` (default false), a `+` by the top plate as on `schSource`; on from 10 µF | Polarity is a safety topic here and no polarised symbol exists. The 10 µF line is a course convention. |
| D-5 | The task is 16 EEPROM bytes, 52.8 ms, fixed | It turns a time into saved or lost, and 100 µF fails it. The 3.3 ms is sourced; 16 bytes is our choice. |
| D-6 | Keep the LED bench step, with the 100 Ω | It shows the effect with parts from a kit. Cut it first if the lesson runs over 2,200 words. |
| D-7 | Two safety callouts | Reverse polarity and stored charge are different hazards, and §3.1 asks for one callout each. |
| D-8 | Leave out `½ · C · V²` and leakage as a control | Neither is needed for the question. |
| D-9 | E24 snapping, though capacitors are usually stocked in fewer values | `app-control` has no E6 or E12 option. |
| D-10 | Two threshold keys, no 1.8 V | At 8 MHz the chip is outside its speed limits below about 2.4 V, so a 1.8 V key would show "saved" for a state the datasheet does not cover. |

## 10. Build deviations

Recorded by the instrument agent on 2026-12-29. Everything else in §2 to §6 was
built as written.

| Item | Brief | Built | Why |
|---|---|---|---|
| Verdict in the drawing | Only in the last readout's note | Also under the chip, "16 bytes: saved" / "16 bytes: lost"; the lost form is in the accent colour | Whether the data was saved should show in the drawing too, not only in the fourth readout |
| Plot height | y to 6 V | y to 6.5 V | At 6 V the `5` tick label touched the `V` title |
| Warn note, ES | not specified | «pieza a −20 %: falla» | A longer sentence wraps to two lines at 1280 px |
| `parseThreshold` | not specified | Takes the number from `parseValue`, not the raw string | Keeps `bod` numeric to the build check |
