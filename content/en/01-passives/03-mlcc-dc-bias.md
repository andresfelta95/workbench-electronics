---
slug: ceramic-capacitors-and-voltage
title: "Ceramic Capacitors: Losing Capacitance to Voltage"
summary: Why a 4.7 µF ceramic capacitor can have 1.5 µF left on a 12 V supply, why a bigger part keeps more, and how to find out what yours will do.
references:
  - id: fortunato-5527
    note: "The timing-circuit story. 4.7 µF X7R at 12 V keeps 1.53, 3.43 and 4.16 µF in 0805, 1206 and 1210 (Table 2). The rest of each curve was read from Figures 1 and 2, to about ±0.03 µF. X7R says nothing about voltage; inside one size the voltage rating often made no difference; a 1.0 µF, X7R, 0805 part keeps about 85 % at 12 V. Typical figures for one maker's parts, 2012."
  - id: murata-dc-bias-faq
    note: "Why it happens: class 2 ceramics such as X7R are mainly barium titanate, and a DC voltage holds its polarisation in place. It is common to these parts from any maker. C0G parts do not do it."
  - id: wurth-anp062
    note: "Class 1 and class 2 ceramics, and which of them depend on voltage (Table 1, p. 1). X7R is at most ±15 % from −55 °C to +125 °C, and any ceramic that meets this may be called X7R (pp. 1–2). The code letters are in its Figure 3."
  - id: openstax-fisica-u2-es
    note: "In Spanish. §8.1, eq. 8.3: capacitance grows with the area of the plates and with less distance between them."
  - id: kemet-c1003-c0g
    note: "C0G is class 1: no capacitance change with applied rated DC voltage, and values up to 0.47 µF (pp. 1–2). Dimensions of the size codes: 0805 is 2.0 × 1.25 mm, 1206 is 3.2 × 1.6 mm, 1210 is 3.2 × 2.5 mm (p. 3)."
  - id: tdk-cga4j1-1e475
    note: "A 4.7 µF, 25 V, X7R, 0805 part: about −43 % at 12 V, typical, read from the maker's graph to about ±1 point."
  - id: tdk-cga5l3-1h475
    note: "A 4.7 µF, 50 V, X7R, 1206 part: about −21 % at 12 V, typical, read from the maker's graph to about ±1 point."
---

An engineer called Mark Fortunato had a circuit that ran at the wrong speed. It
was a **timing circuit**: it gets its delay from how long a resistor takes to
fill a capacitor. So he measured both. The resistors were right. The capacitor
was a ceramic one, sold as 4.7 µF, 16 V, X7R. He took it off the board, measured
it, and it was right too.

In the circuit, that capacitor had 12 V across it. On the meter it did not. The
maker's data gave him the answer: with 12 V across it, the part typically has
about 1.5 µF left.

## What 12 V does to a small capacitor

The ceramic capacitors in lesson 01-02 had legs. This one is a **chip
capacitor**, a tiny block soldered flat onto the board. Datasheets call it an
**MLCC**, a multilayer ceramic capacitor: many thin layers of metal and ceramic
stacked in one block.

Its **nominal value**, 4.7 µF, is the value it is sold as. Small chip capacitors
often have nothing printed on them. Its rated voltage, 16 V, is the highest
voltage the maker allows (lesson 01-02). Neither number says how much
capacitance is left at 12 V.

The steady voltage across a part while it works is called its **DC bias**. In
the instrument, a DC supply puts that voltage across a 4.7 µF, X7R capacitor.
You choose the voltage and the size of the part.

Sizes are given as a **package size code**. The package is the body of the
part, and the code is its length and width in hundredths of an inch. So `0805`
is about 0.08 by 0.05 inch, or 2 × 1.25 mm.

The values come from Fortunato's article. They are typical figures for one
maker's parts, from 2012.

::widget{type="mlcc-derating" size="0805" v="12"}

## Reading the instrument

At 12 V, the 0805 part has 1.53 µF left. That is 33 % of the nominal value, so
the note says less than half. The dashed line on the plot is the nominal 4.7 µF,
and the curve shows how far below it the part falls.

Stay on `0805` and change only the DC voltage:

1. Type `0`. Capacitance left is 4.7 µF, 100 %. This is the part on the bench,
   with no supply connected.
2. Type `3.3`, a common supply for small chips. 4.09 µF is left, 87 %.
3. Type `5`, the voltage of a USB port. 3.43 µF is left, 73 %.
4. Type `9`, the voltage of a 9 V battery. 2.09 µF is left, 44 %. The part
   drops below half at 7.93 V.
5. Type `16`. The capacitor is now at its full rated voltage. The maker allows
   that, but only 1.1 µF is left, 23 %.

The loss is not damage. Fortunato's capacitor measured right once it was off the
board.

The instrument draws straight lines between the readings. It also leaves out a
small rise that the original curve for `0805` shows near 1 V.

## A bigger body keeps more

Go back to 12 V and change only the Size:

1. Press `1206`, a part of 3.2 × 1.6 mm. 3.43 µF is left, 73 %.
2. Press `1210`, which is as long but wider, 3.2 × 2.5 mm. 4.16 µF is left,
   89 %.

All three are sold as 4.7 µF, X7R. At 12 V, the largest has about 2.7
times the capacitance of the smallest. Even at 16 V, `1206` keeps 59 % and `1210`
keeps 81 %.

Fortunato's explanation is that makers had to compromise on the materials to fit
so much capacitance into small parts.

The layers play a part too. A capacitor holds more when its plates are larger
or closer together. A small body has less room for plates, so one way to reach
4.7 µF in it is to make the ceramic layers thinner. The same 12 V then pushes
harder on each layer. This is a simple picture, and it does not tell you how
much a real part loses.

## Why a ceramic loses capacitance

The ceramic in these parts is mostly **barium titanate**. Inside its crystals,
some charges can shift a little one way or the other. That movement lets the
capacitor take in much more charge for each volt, which is how several
microfarads fit in a 2 mm block.

A steady voltage pulls those charges to one side and holds them there. The
harder it holds them, the less they can move when the voltage changes, and the
capacitance falls.

Ceramics come in two main groups:

- **Class 2** ceramics are based on barium titanate. X7R is one of them. They
  pack a lot of capacitance into a small part, and they lose some of it under a
  steady voltage, whoever makes them.
- **Class 1** ceramics do not have charges that shift this way, so their
  capacitance stays the same when you apply a voltage. The best known is
  **C0G**, also called NP0. Its drawback is size: it only comes in small values.

## What X7R promises

Each character of X7R has a meaning:

- **X**: it works down to −55 °C.
- **7**: it works up to +125 °C.
- **R**: between those two temperatures, the capacitance changes by at most
  ±15 %.

All three are about temperature. Any ceramic that passes that test can be sold
as X7R, whatever it does under a voltage. So two X7R parts can behave very
differently at 12 V.

The code is easy to misread as "never more than 15 % off". You have just seen an
X7R part lose 67 % with no change in temperature.

:::key
The code on a ceramic capacitor, such as X7R, tells you about temperature. Only
the DC bias curve of that part tells you how much capacitance is left at your
voltage.
:::

## Another maker, another curve

A **DC bias curve** is the plot you have been using: capacitance against steady
voltage. Makers such as Murata and TDK publish them for their parts. TDK sells
4.7 µF, X7R parts in the two smaller sizes too. We read these figures from its
graphs:

- **0805**: the part in the instrument keeps 33 % at 12 V. TDK's keeps about
  57 %, or 2.67 µF.
- **1206**: the part in the instrument keeps 73 %. TDK's keeps about 79 %, or
  3.71 µF.

The value, the code and the size are the same, and the loss is different. The
bigger part still keeps more in both cases.

These two TDK parts also have higher rated voltages, 25 V and 50 V. Do not
conclude that the rating is the reason, because the maker and the year are
different too. Within one size, Fortunato found that the rating often made no
difference.

:::warning
Do not take the instrument's numbers for your own capacitor. They describe one
maker's parts from 2012. Look up the curve of the part you will buy. It is
usually a **typical curve**: it shows an ordinary part, and the maker does not
promise that yours will match it.
:::

## What the loss does to a circuit

Lesson 01-02 gave the hold-up time as `t = C · ΔV / I`. Take a small board that
draws 1 mA from 12 V and can afford to lose 1 V. With the nominal value, you
would expect:

`4.7 µF · 1 V / 1 mA = 4.7 ms`

With the 0805 part from the instrument, you get about a third of that:

`1.53 µF · 1 V / 1 mA = 1.53 ms`

The real time is a little longer, because the capacitance climbs back as the
voltage falls. A timing circuit goes wrong in the same way: a smaller capacitor
fills sooner.

## How to choose the part

Say you need at least 3 µF on a 12 V supply.

1. **Find the steady voltage across the capacitor.** Here it is 12 V. Check that
   the rated voltage is well above it, as in lesson 01-02.
2. **Find the DC bias curve** of the exact part number, in its datasheet or on
   the maker's site.
3. **Read the capacitance at your voltage.** With the parts in the instrument,
   `0805` has 1.53 µF, too little. `1206` has 3.43 µF and `1210` has 4.16 µF.
4. **Leave room for the rest.** With a tolerance of ±10 % and the ±15 % of X7R,
   a rough low end is `3.43 µF · 0.9 · 0.85 = 2.62 µF` for `1206`, and
   `4.16 µF · 0.9 · 0.85 = 3.18 µF` for `1210`. So you pick `1210`.
   The margin is small, and a real part can be lower than its typical curve. If
   your circuit needs more certainty, change it so that it needs less
   capacitance, or use an electrolytic (both are below).

If the part you had in mind falls short, you have other ways out:

- **Use a bigger package.** This is what the instrument shows.
- **Ask for less capacitance in the same package.** A 1.0 µF, X7R, 0805 part
  keeps about 85 % at 12 V. In a timing circuit you can make up for the smaller
  capacitor with a larger resistor. Fortunato could make his about five times
  larger and use 1.0 µF.
- **Use C0G for small values.** It does not change with voltage, but KEMET's
  range, for example, stops at 0.47 µF.
- **Use an aluminium electrolytic for large values.** Its dielectric is an
  oxide, not barium titanate. It only works one way round, so check its
  polarity (lesson 01-02).

:::note What comes next
Lesson 01-04 is about inductors, which are coils of wire. They have a similar
problem: they lose part of their value as the current through them rises.
:::
