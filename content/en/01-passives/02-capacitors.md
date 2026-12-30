---
slug: capacitors
title: "Capacitors: Holding a Voltage After the Power Goes"
summary: What capacitance means, how long a capacitor keeps a chip running after the supply is lost, and how to choose between ceramic, film and electrolytic parts.
references:
  - id: microchip-atmega328p
    note: "ATmega328P at 8 MHz and 5 V: 5.2 mA typical, 9 mA maximum (Table 29-8); brown-out levels 2.7 V (between 2.5 and 2.9 V) and 4.3 V (Table 29-12); EEPROM write 3.3 ms (Table 8-2); current falls with supply voltage (Fig. 35-5)."
  - id: kuphaldt-liec
    note: "Vol. I ch. 13: a capacitor's current is proportional to how fast its voltage changes; ceramic and film parts have no polarity, electrolytics do."
  - id: openstax-fisica-u2-es
    note: "In Spanish. §8.1: C = Q/V, and one farad is one coulomb per volt."
  - id: chemicon-kmq
    note: "KMQ series: ±20 %, 22 to 22 000 µF, 6.3 to 450 V; can sizes and ratings; the longer lead is +. For 470 µF, 25 V: tan δ at most 0.16 at 120 Hz, which gives an ESR of at most 0.45 Ω, and leakage at most 0.03 · C · V, about 0.35 mA, after 1 minute at 25 V."
  - id: chemicon-al-technote
    note: "Reverse voltage and over-voltage make heat and gas and can open the vent (§5-6); electrolytics level off at a higher impedance than film parts (Fig. 15)."
  - id: chemicon-al-precautions
    note: "Never apply reverse voltage; discharge through about 1 kΩ (p. 2); vented gas is over 100 °C, flush eyes with water, wash skin with soap and water (p. 4)."
  - id: tdk-al-general
    note: "How an electrolytic is built, why it is polarised, and ESR (§1, §3.5)."
  - id: kemet-goldmax-x7r
    note: "X7R ceramic with legs: 100 pF to 10 µF, 25 to 250 V, no polarity; at most ±15 % change from −55 °C to 125 °C; capacitance also changes with voltage. Code in pF: two digits, then the number of zeros; K ±10 %, M ±20 %."
  - id: wima-mks2
    note: "Polyester film: 0.01 to 4.7 µF, 63 to 630 V; 4.7 µF, 63 V is 11 × 18 × 7.2 mm."
  - id: kingbright-wp7113id
    note: "A red LED takes about 2 V: 1.9 V typical, 2.3 V maximum at 10 mA (bench step)."
---

You build a data logger that runs from a 5 V supply and notes the temperature
of a room. Somebody pulls the plug. The logger still has 16 bytes to save. A
**byte** is a small piece of data, enough for one whole number from 0 to 255.

It saves them in its **EEPROM**, a memory that keeps its contents without
power. The ATmega328P, the microcontroller on an Arduino Uno, typically takes
3.3 ms to write one byte there. Sixteen bytes take `16 · 3.3 ms = 52.8 ms`.

The chip stops well before its supply reaches 0 V. Its **brown-out detector**
watches the supply voltage. Below a threshold, set to 2.7 V here, it holds the
chip in **reset**: the program stops, and it starts again from the beginning
when the voltage is back. A capacitor can keep the supply above 2.7 V for those
52.8 ms.

## What a capacitor stores

A **capacitor** is two metal **plates** with a thin layer between them that
does not let current through, the **dielectric**. Connect it to a supply and
charge collects on the plates, + on one and − on the other. Its
**capacitance**, C, is how much charge it holds for each volt across it:

`Q = C · V`

Q is the charge in coulombs. C is in **farads** (F): one farad holds one
coulomb per volt. That is a lot, so parts are marked in smaller units:
microfarads (µF), nanofarads (nF) and picofarads (pF). **Nano-** is a
thousandth of micro-, and **pico-** a thousandth of nano-. So 100 nF is 0.1 µF.

A 470 µF capacitor at 5 V holds `470 µF · 5 V = 2.35 mC`.

## How long it keeps a load running

You might picture a capacitor as a small battery that gives 5 V until it is
empty. Its voltage follows its charge, so it starts to fall as soon as the load
takes some.

A load that draws a current I for a time t takes away a charge `I · t`. The
voltage falls by that charge divided by C. If you can afford to lose ΔV volts,
the capacitor lasts:

`t = C · ΔV / I`

This is the **hold-up time**: how long the capacitor keeps the load running
after the supply is lost. In the instrument, the load is the ATmega328P. It
draws 5.2 mA, its typical current at 5 V and 8 MHz (eight million clock ticks a
second). This current and the 2.7 V threshold are for the chip on its own at
8 MHz, not for an Arduino Uno board, which runs faster.

::widget{type="cap-holdup" c="470u" i="5.2m" bod="2.7"}

## Reading the instrument

The supply is gone, and the capacitor feeds the chip, drawn as the box `MCU`
(short for microcontroller). The voltage can fall from 5 V to 2.7 V, so ΔV is
2.3 V:

`470 µF · 2.3 V / 5.2 mA = 208 ms`

The plot under the drawing shows the voltage falling from 5 V in a straight
line. It stops at the dashed line, the reset threshold.

The Hold-up time readout shows the same 208 ms. The "Voltage falls at" readout
shows 11.1 V/s, which is I / C. Charge used is 1.08 mC, 46 % of the 2.35 mC the
capacitor held. The rest is still in it when the chip resets. Time to save is
the 52.8 ms the chip needs, and its note says the 16 bytes are saved.

Now change one thing at a time:

1. Type `100n` in Capacitance. Hold-up time drops to 44.2 µs, and the 16 bytes
   are lost.
2. Type `100u`. It is a thousand times larger and gives 44.2 ms. That is still
   too short, and the bytes are lost.
3. Type `120u`. 53.1 ms is just enough, but the note warns that a −20 % part
   fails. Capacitors have a tolerance, as resistors do (lesson 01-01), and
   ±20 % is usual for this kind. A 120 µF part that is 20 % low lasts only
   42.5 ms.
4. Type `150u`. Hold-up time is 66.3 ms, and a part 20 % low still gives
   53.1 ms. The bytes are saved.
5. Type `1000u`. The instrument shows it as 1 mF, the same value. Hold-up time
   is 442 ms.
6. Type `470u` again and choose `4.3 V` in Reset threshold. The voltage falls
   as fast as before, 11.1 V/s, but it has only 0.7 V to lose. Hold-up time is
   63.3 ms, with 14 % of the charge used, and a −20 % part fails.
7. Go back to `2.7 V` and type `20m` in Load current, as if the chip also fed
   a sensor and a few LEDs. Hold-up time is 54 ms, and a −20 % part fails.

The instrument keeps the current constant all the way down. The real chip
draws less as its supply falls, so it lasts somewhat longer than shown.

:::key
Hold-up time is `C · ΔV / I`. It depends on how much voltage you can lose
before the load stops working, not on the full supply voltage.
:::

## Three kinds of capacitor

The first two kinds are named after their dielectric. The ranges below are one
maker's series of each kind:

- **Ceramic** (KEMET's X7R parts with legs): 100 pF to 10 µF, 25 V to 250 V.
  They are small and work either way round. Pick one for small values, up to a
  few microfarads. X7R is a code for the ceramic: its capacitance changes by at
  most ±15 % between −55 °C and 125 °C.
- **Film**, a thin plastic sheet (WIMA MKS 2): 10 nF to 4.7 µF, 63 V to 630 V.
  They also work either way round. Pick one when you want a few microfarads
  without a + and a − side, and have the space.
- **Aluminium electrolytic** (Chemi-Con KMQ): 22 µF to 22 000 µF, 6.3 V to
  450 V. The dielectric is a very thin layer of oxide on aluminium foil, and a
  conducting liquid, the **electrolyte**, touches its other side. They only
  work one way round. Pick one when you need a lot of capacitance, as the
  logger does.

The size difference is large. A 470 µF, 25 V electrolytic is a can 10 mm wide
and 12.5 mm tall. A 4.7 µF, 63 V film part measures 11 × 18 × 7.2 mm: almost
one and a half times the volume, for a hundredth of the capacitance.

Electrolytics have the value printed in full. Small ceramic parts often
carry a three-digit code in picofarads: two digits, then the number of
zeros. So `104` is 10 and four zeros, 100 000 pF, which is 100 nF. A letter
after it gives the tolerance: K is ±10 % and M is ±20 %.

## Voltage rating and polarity

The **rated voltage** printed on a capacitor is a limit: the highest voltage
the maker allows across it. It is not a voltage the part supplies. A 25 V
capacitor on a 5 V supply charges to 5 V.

A higher rating takes up space. In that same 10 × 12.5 mm can, the series
offers 1000 µF at 16 V, 470 µF at 25 V, 330 µF at 35 V or 220 µF at 50 V.

This course chooses a rating well above the highest voltage the part can see:
16 V or 25 V on a 5 V supply, and 25 V with a 9 V battery. That margin is a
convention, not a datasheet figure.

:::safety Electrolytic capacitors go one way round
An electrolytic has polarity: one side must always be the positive one. On a
new part the longer leg is +, and the can marks the − side with a stripe.
Connected backwards, or above its rated voltage, it heats up and makes gas, and
its safety vent can open. The gas is hotter than 100 °C. Check the
polarity and the rating before you connect power, and keep your face away from
the part. If it gets warm, disconnect the supply. If the gas or the liquid
reaches your eyes, flush them with water at once and get medical help. Wash it
off your skin with soap and water.
:::

## What a real capacitor adds

A real capacitor behaves like an ideal one in series with a small resistor.
That resistance is its **ESR**, equivalent series resistance. It works like the
internal resistance of a battery (lesson 00-07): the more current you take, the
more voltage it costs you.

For the 470 µF, 25 V part, the datasheet limits work out to less than half an
ohm. At 5.2 mA that costs about 2 mV, too little to matter here. ESR matters
when the current is large or changes fast, as in the power supplies of
lesson 05-04. Lesson 02-05 puts numbers on it.

A little current also leaks through the dielectric, the **leakage current**.
For this part it is at most about 0.35 mA at the full 25 V, small next to the
chip's 5.2 mA.

## Choosing the part for the logger

The instrument uses typical figures. To be sure of the design, put everything
at its bad end, as you did with the divider in lesson 01-01. The instrument has
no key for this threshold, so do it by hand:

- The capacitor is 20 % low: 470 µF becomes 376 µF.
- The chip draws its maximum, 9 mA.
- The brown-out detector acts at 2.9 V, the highest its datasheet allows for
  the 2.7 V setting. If the supply was at 5 V when it was lost, ΔV is 2.1 V.

`376 µF · 2.1 V / 9 mA = 87.7 ms`

That is still more than 52.8 ms, so 470 µF works. You can also start from the
time you need:

`9 mA · 52.8 ms / 2.1 V = 226 µF`

The part must still have 226 µF when it is 20 % low, so its marked value must
be at least `226 / 0.8 = 283 µF`. The next value up in the E12 list is 330 µF.
The 3.3 ms per byte is a typical figure, so the extra time from 470 µF is
useful.

A finished logger needs two more things. The chip has to notice that the
supply is gone, which is a job for a comparator (module 04). And the rest of
the board must not drain the capacitor: a diode, a part that lets current
through one way only, prevents that (module 03).

## Try it: an LED that fades

:::safety A capacitor stays charged after the power goes
Unplugging a circuit does not empty its capacitors. Before you touch or change
the circuit, disconnect the supply. Then hold a 1 kΩ resistor across the
capacitor's legs for ten seconds, and check with your meter that it reads close
to 0 V. Never short the legs
with a wire: the current is very large for a moment. Never open mains power
supplies, camera flashes or microwave ovens. Their capacitors can hold a
dangerous voltage long after they are unplugged.
:::

You need a 9 V battery with a clip, a 470 µF, 25 V electrolytic, a red LED, a
100 Ω resistor and two 1 kΩ resistors, one of them for discharging.

1. With the battery unclipped, connect its + wire to the 100 Ω resistor, and
   the other end of that resistor to the capacitor's + leg. The battery's −
   wire goes to the capacitor's − leg.
2. Across the capacitor, connect a 1 kΩ resistor in series with the LED. The
   LED's longer leg goes towards the + side.
3. Check the capacitor's polarity, then clip on the battery. The LED lights.
   The 100 Ω resistor keeps the first rush of current into the empty capacitor
   under `9 V / 100 Ω = 90 mA`.
4. Unclip the battery. The LED fades over about half a second or more instead
   of going out at once.

The LED takes about 2 V, so `7 V / 1100 Ω = 6.36 mA` flows while the battery is
connected, and the capacitor sits at 8.36 V. When you unclip the battery, that
voltage starts to fall at `6.36 mA / 470 µF = 13.5 V/s`. The fall slows down as
the current drops. When the LED goes dark, there are still about 2 V on the
capacitor, so discharge it before you take the circuit apart.

:::note What comes next
Lesson 01-03 shows a ceramic capacitor that loses most of its
capacitance when you put a voltage across it.
:::
