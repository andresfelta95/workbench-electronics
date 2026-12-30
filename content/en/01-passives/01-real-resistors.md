---
slug: real-resistors
title: "Real Resistors: Tolerance, Standard Values and Temperature"
summary: Why a resistor is never exactly its printed value, how the standard values were chosen, how far off a divider made of real parts can be, and how far off it usually is.
references:
  - id: tt-tn004
    note: "Colour code, \"reference IEC60062\": tolerance gold 5 % (J), brown 1 % (F), red 2 % (G), silver 10 % (K); multipliers from black × 1 upward; the tolerance band is wider than, or further from, the other bands; five bands for three-digit values (p. 1). On chip resistors \"Tolerance is not marked\" (p. 2)."
  - id: hyperphysics-es
    note: "In Spanish. Page \"Resistencias de Carbón\": in the four-band code the fourth band is the tolerance, gold 5 % and silver 10 %; printed codes use R for the decimal point and a tolerance letter (1 % F, 2 % G, 5 % J, 10 % K), e.g. 8R2K = 8.2 Ω ±10 %."
  - id: openstax-fisica-u2-es
    note: "In Spanish. Section 9.3: the fourth colour band is the tolerance; R = R0(1 + αΔT), with α the temperature coefficient."
  - id: iec-60063-2015
    note: "The standard that defines the E lists. Cited for that fact only; the values and pairings below come from makers."
  - id: vishay-std-ohmic-values
    note: "One decade of the E12, E24, E48 and E96 lists (pp. 1–2). It pairs ±2 % with E48, where vishay-decade-table pairs it with E24: the pairing is a convention."
  - id: vishay-decade-table
    note: "E12 for ±10 %, E24 for ±2 % and ±5 %, E96 for ±1 %; neighbouring values related by about the 12th, 24th or 96th root of 10 (p. 335)."
  - id: yageo-cfr
    note: "Carbon film. Endurance, 1000 h at rated power and 70 °C: ±3.0 % + 0.05 Ω (p. 4)."
  - id: stackpole-cf
    note: "Carbon film: temperature coefficient 0 to −500 ppm/°C from 10 kΩ to 99 kΩ (p. 1)."
  - id: yageo-mfr
    note: "Metal film: tolerances ±0.5 % to ±5 % (p. 1); 5-band colour code for ±0.5 % and ±1 % (p. 15)."
  - id: vishay-mbx-sma
    note: "Metal film: temperature coefficient ±50 ppm/K (p. 1); 1 % parts sold in E24 and E96 values (note 1, p. 3); a laser cuts a helical groove in the resistive layer to reach the target value (p. 7)."
  - id: yageo-rc-l
    note: "Thick-film chip RC0603: temperature coefficient ±100 ppm/°C from 10 Ω to 10 MΩ (Table 2, p. 5); \"the resistor is laser trimmed to the rated resistance value\" (p. 4)."
  - id: vishay-tnpw-e3
    note: "Thin-film chip: temperature coefficient down to ±10 ppm/K in the best grade (p. 1); laser trimmed (p. 5)."
  - id: ti-snva112
    note: "Vendors \"may be reluctant to release this data\" about how values are spread, so the note assumes a Gaussian spread (§6). Fig. 6, a measured histogram of 1 % 0805 chip resistors: one peak, every bar within about ±0.8 %, read from the plot (p. 5)."
  - id: knudtsen-2022
    note: "Monte Carlo analysis against worst-case analysis: \"worst-case limits are statistically improbable\". One run uses a Gaussian spread whose standard deviation is a third of the tolerance (Appendix B), as the instrument's Bell does."
  - id: johnson-2010
    note: "An anecdote, not a measurement: in 1983 the author found none of 300 carbon-composition resistors rated 10 % within ±1 %, and his mentor said the best parts had been sold as 5 %. No values or histogram are given."
  - id: fluke-80v-manual
    note: "Never place the probes across a circuit or part with the leads in the current jacks (p. 24); there the meter acts like a short circuit (p. 13). 440 mA fuse on the mA jack (p. 43)."
---

You build lesson 00-03's voltage divider from a 9 V battery and two 10 kΩ
resistors from your kit. The formula says the output is
`9 V · 10 kΩ / 20 kΩ = 4.5 V`. Your meter shows about 4.37 V. Is the circuit
wrong?

It is not. Lesson 00-05 said a resistor will rarely read its printed value.
This lesson shows how far off one resistor may be, and then a divider made of
two. Many people expect a divider built from 5 % resistors to be about 5 %
off. It can be off by more than that, and it is usually off by much less.

## Tolerance: how far off one resistor may be

The value printed on a resistor is its **nominal value**: the value the maker
aims for. Its **tolerance** is how far the real value may be from the nominal
value, as a percentage of it. The resistors in a beginner's kit are often 5 %
parts, also written ±5 %.

A 10 kΩ, ±5 % resistor is somewhere from 9.5 kΩ to 10.5 kΩ. Any value inside
that band is a good part.

## The worst case for a divider

The **worst case** is the output you get when every part sits at the end of
its band that pushes the output furthest, all at once. The divider's output is
lowest when R1 is as high as it can be and R2 as low, and highest the other
way round:

- R1 = 10.5 kΩ, R2 = 9.5 kΩ: `9 V · 9.5 / 20 = 4.275 V`
- R1 = 9.5 kΩ, R2 = 10.5 kΩ: `9 V · 10.5 / 20 = 4.725 V`

The total is still 20 kΩ in both cases, so the output moves by the same 5 %
as R2. Two equal resistors always give this: the worst case equals the parts'
tolerance.

::widget{type="tolerance-spread" vin="9" r1="10k" r2="10k"}

## How the ratio changes the worst case

The instrument draws the same divider and takes the supply as exactly 9 V.
Worst case reads ±5 %, from 4.275 V to 4.725 V. The two dashed lines on the
plot under the drawing mark the same two voltages. The bars between them are
for the next section.

Now change the ratio of the two resistors:

1. Type `1k` in R2. The output is 818.2 mV, a small slice of 9 V, and Worst
   case reads ±9.5 % (746.7 mV to 895.7 mV).
2. Type `12` in Vin and `2.7k` in R2. This is lesson 00-03's divider for
   reading a 12 V battery with a microcontroller. The output is 2.551 V, and
   Worst case reads ±8.1 % (2.356 V to 2.758 V). The resistors alone could put
   the battery reading about 8 % off.
3. Press `1%`. Worst case reads ±1.6 %.
4. Go back to the start: press `5%`, then type `9` in Vin and `10k` in R2.

In step 1 the worst case is almost twice the parts' tolerance. With R2 that
small, R1 alone sets the current. A high R1 means less current, and a low R2
gives less voltage for that current, so the two errors add.

## What usually happens

To see what usually happens, you could build a thousand dividers and
measure each one. A **Monte Carlo simulation** does that on a computer: it
builds the circuit many times, picks each part's value at random inside its
band, and collects the results.

The instrument builds the divider 1000 times; each one is a build. The plot
under the drawing is a **histogram** of the outputs: a bar chart in which each
bar counts how many of the 1000 outputs landed in one narrow range of
voltages.

To pick values at random, the computer needs a rule for how they are spread
inside the band. Makers may not want to publish it, so the instrument offers
two shapes. Both are assumptions:

- **Bell** is a **bell curve**, also called a normal or Gaussian distribution:
  most parts near the nominal value, fewer further out. The instrument sets it
  so that about two parts in three lie within a third of the tolerance of the
  nominal value, and none lie outside the band.
- **Flat** is a **flat spread**: every value in the band is equally likely.
  This is the cautious case.

Texas Instruments assumes a bell in its note on this calculation. The
histogram it shows of real 1 % surface-mount resistors has a single peak.
Neither shape is a measurement of 5 % parts.

The instrument starts on Bell and `5%`. The bars make one hump centred on
4.5 V, well inside the dashed lines. 95% of builds reads ±2.5 %: 95 of every
100 builds landed between 4.388 V and 4.605 V. Furthest of 1000 reads +3.7 %
(4.668 V), so even the furthest build did not reach the worst case. Your
4.37 V is about 2.9 % low: just outside that range, and well inside the worst
case.

Now change one thing at a time:

1. Press `1%`. The same 1000 builds, each error a fifth as large, shrink into
   a narrow spike. Worst case reads ±1 %, 95% of builds ±0.5 %, and the
   furthest build is +0.7 % (4.534 V).
2. Press `5%` again, then Flat. The dashed lines do not move, but the hump
   spreads out. 95% of builds reads ±3.9 %, and the furthest build, 4.719 V,
   is 4.9 % off, close to the edge.
3. Press Bell, then New batch four times. Each press builds a new batch: a
   set of 1000 dividers. In batches 1 to 5, 95% of builds stays between ±2.3 %
   and ±2.5 %. The furthest build is from 3.4 % to 4.3 % off, and none reaches
   5 %.

You may read that the best parts are picked out and sold as more precise ones,
which leaves a gap in the middle of the band. One such story, from 1983, is
about carbon composition, an older kind of resistor than your kit's carbon
film. We found no measurement that shows this gap in modern film resistors.
Some makers set each one by **laser trimming**: a laser cuts a groove in the
film until the part reaches its target value. The instrument leaves the gap
out.

:::key
A circuit built from parts with tolerances can reach its worst case, so check
that the design still works there. Most builds land far inside it: for this
divider, with the bell assumption, 95 of every 100 are within about half the
worst case.
:::

## How tolerance is marked

Most beginner kits hold carbon-film resistors (lesson 00-06) marked with
colour bands. The **colour code** says which colour stands for which digit. A
four-band resistor carries two digits, then a multiplier (how many zeros to
add), then the tolerance. A 10 kΩ, 5 % part reads brown (1), black (0),
orange (three zeros), gold. The tolerance band is wider than the others or
sits a little apart from them, so you know which end to read from. The usual
tolerance colours are:

- gold: 5 %
- red: 2 %
- brown: 1 %
- silver: 10 %

Parts of 1 % usually carry five bands: three digits, the multiplier and the
tolerance. Many are **metal-film resistors**, with a thin layer of metal where
carbon film has carbon.

When a value is printed in characters, a **tolerance letter** gives the
tolerance: J is 5 %, G is 2 %, F is 1 % and K is 10 %. The letter R marks the
decimal point, so `8R2K` is 8.2 Ω, 10 %.

A **chip resistor** is a surface-mount resistor (lesson 00-01): a tiny block
with no legs, like most of the resistors in a phone. Its tolerance is not
marked on it. You find it in the datasheet, as a letter in the part number.

:::safety Measuring resistors safely
To measure resistance, the meter pushes its own small current through the
part. In a powered circuit, the circuit's voltage adds to the meter's and the
reading is wrong. With the red lead in the mA or A jack, the meter is almost
a plain wire between its probes (lesson 00-05). Touch them across the 9 V
battery and that is a short circuit: it blows the meter's fuse and heats the
battery and the leads. Disconnect the battery and lift one end of the
resistor out of the circuit before you measure it. Keep the leads in the COM
and V/Ω jacks. Never connect anything straight across the battery's two
terminals, which sit side by side on a 9 V battery (lesson 00-07).
:::

Now set your meter to ohms and measure a few of your 10 kΩ, 5 % resistors.
Each should read between 9.5 kΩ and 10.5 kΩ, and they will rarely all read the
same. Your meter adds a small error of its own; its manual says how much.

## Standard values: why 10, 11, 12, 13

Resistors are sold in standard lists of values, set by the standard IEC 60063.
Lesson 00-02's E12 list has 12 values per factor of ten. The **E24 list** has
24: 10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51,
56, 62, 68, 75, 82 and 91. The **E96 list** has 96 values with three digits
each: 100, 102, 105 and so on. Each list repeats in every factor of ten, so
E24 gives 1.1 kΩ, 11 kΩ and 110 kΩ.

Each value is about 10 % above the one before it in E24, 21 % in E12 and 2.4 %
in E96. That spacing fits the tolerances. A 10 kΩ, 5 % part covers 9.5 kΩ to
10.5 kΩ, and the next E24 value, 11 kΩ, covers 10.45 kΩ to 11.55 kΩ. Some
neighbours leave a small gap: 13 kΩ reaches up to 13.65 kΩ and 15 kΩ down to
14.25 kΩ.

The usual pairing is E12 for 10 % parts, E24 for 5 % and 2 %, and E96 for
1 %. It is a convention: you can buy 1 % parts in E24 values too. The instrument
moves any value you type in R1 or R2 to an E24 value, so you could buy every
divider it shows.

## Temperature and age

A resistor's value also moves with temperature. Its **temperature
coefficient**, or **tempco**, says by how much, in ppm/K: parts per million of
its value for each kelvin of temperature change. A kelvin is the same step as
a degree Celsius, so datasheets also write ppm/°C, and 100 ppm/K is 0.01 % per
degree. In the formula `R = R₀ · (1 + α · ΔT)`, R₀ is the starting value, ΔT the
change in temperature and α the tempco.

Take a 10 kΩ resistor that warms from 25 °C to 75 °C, as it might inside a
closed box with a warm part in it (lesson 00-06). By the datasheet limits:

- **Carbon film** (Stackpole), 0 to −500 ppm/K: down to −2.5 %, or 9.75 kΩ.
- **Thick film** (Yageo RC0603), used in most chip resistors, ±100 ppm/K:
  ±0.5 %.
- **Metal film** (Vishay), ±50 ppm/K: ±0.25 %.
- **Thin film** (the best grade of Vishay's TNPW), a much thinner layer used
  in precision chips, ±10 ppm/K: ±0.05 %.

In a divider, only the difference between the two drifts matters. If both
resistors change by the same fraction, 4.5 V stays 4.5 V. But carbon film's
range allows one part to stay at 10 kΩ while the other drops 2.5 %. With R2
down, `9 V · 9.75 / 19.75 = 4.443 V`, 1.27 % low. The instrument leaves
temperature out.

Resistors also drift with age. **Load life** is the drift after long use at
the rating: makers run parts at their rated power for 1000 hours, about six
weeks, and state the most the value may change. At 70 °C, Yageo allows
±3.0 % + 0.05 Ω for its carbon film. So a 10 kΩ part run at its rating can end
up at 10.3 kΩ: a drift of more than half its 5 % tolerance.

:::note What comes next
Capacitors come next, in lesson 01-02. They have tolerances and drift too, and
some drift much further: lesson 01-03 shows a ceramic capacitor that loses most
of its value.
:::
