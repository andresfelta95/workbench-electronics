---
slug: reading-datasheets
title: "Reading a Datasheet: What Each Number Promises"
summary: How to find the condition behind a number on a datasheet, tell a limit from a typical value, and read the graph that fits your own circuit.
references:
  - id: samsung-cl21b475ko
    note: "A real 4.7 µF ±10 %, 16 V, X7R, 0805 sheet of 39 pages. Capacitance is measured at 25 °C, 1 kHz ±10 % and 1.0 ±0.2 Vrms, and must be within the tolerance there (p. 2). Capacitance changes with DC voltage; the example curve is for an X5R, 10 µF, 6.3 V part (p. 16)."
  - id: tdk-c2012x7r1h475
    note: "A real 4.7 µF, 50 V, X7R, 0805 part. The heading of its graphs says that they are reference data and do not guarantee the product's characteristics; several have logarithmic axes; the specifications can change without notice (p. 2)."
  - id: coilcraft-mss1048
    note: "MSS1048-103ML, p. 1: 10 µH ±20 % at 100 kHz, 0.1 Vrms and 0 A DC (note 2); DCR 23.0 mΩ max; Isat 4.32 A for a 30 % drop at 25 °C (note 4); Irms 4.79 A for a 40 °C rise from 25 °C, for reference only and not an absolute maximum rating (note 5). Typical curve of inductance against current on p. 2."
  - id: yageo-rc-l
    note: "RC0603: 1.60 mm long (p. 4), 1/10 W at 70 °C (a 1/5 W version exists), and the graph of power against ambient temperature, 100 % up to 70 °C and 0 % at 155 °C (p. 7)."
  - id: fortunato-5527
    note: "The curve in the example sheet's Figure 1 is this article's 4.7 µF, X7R, 0805 part: 1.53 µF at 12 V. X7R is a temperature code and says nothing about voltage. Many data sheets are abbreviated, so you may have to ask the maker for more."
---

You need a 4.7 µF ceramic capacitor for a 12 V circuit. You choose a real one,
made by Samsung, and open its **datasheet**: the document in which the maker
says what a part does, how that was measured and what its limits are.

It has 39 pages. Page 1 says 4.7 µF, 16 V, X7R, 0805. Page 2 says how the
capacitance is measured. Page 16 says that it changes with DC voltage, and the
curve printed there is an example from a different part.

It is easy to stop at page 1 and expect 4.7 µF in your circuit. In lesson 01-03,
a part with the same description had about a third of that left at 12 V. The
number on page 1 is true, but for the maker's test and not for your circuit.

You do not have to read all 39 pages. Ask three questions about each number you
plan to use:

1. What was held fixed when they measured it?
2. Is it a minimum, a typical value or a maximum?
3. My circuit is different. Is there a graph?

## One page, five things to find

The figure is a one-page datasheet that we drew for this lesson. The part does
not exist. Its values are common ones for a capacitor like this, and its curve
is the `0805` curve from lesson 01-03.

The letters A to E mark five things to look for on a real sheet too. The key,
titled "The five marks", says what each one is.

::widget{type="datasheet-figure"}

## First question: what was held fixed?

Find mark A, in the Capacitance row. The small print there is the **test
condition**: what the maker held fixed while measuring. This one has three
parts:

- **25 °C** is the temperature.
- **1 kHz, 1 Vrms** describes the test signal, a small voltage that swings back
  and forth 1000 times a second. Module 02 explains both units.
- **0 V DC** means that there was no steady voltage across the capacitor.

Your circuit puts 12 V across it, so the last part does not match. The 4.7 µF in
that row does not describe your circuit.

Real sheets do not always write that last part. On page 2, Samsung gives 25 °C,
1 kHz and 1.0 Vrms for the capacitance, and names no DC voltage for that test.
We wrote "0 V DC" on ours to make it easy to see. If a condition that matters to
you is missing, do not assume that the number covers your case. Look for it on
the later pages.

## Second question: which column?

Mark B is above three columns, Min, Typ and Max:

- **Minimum** and **maximum** values are limits. A good part, tested under the
  stated condition, is between them.
- A **typical value** describes an ordinary part. It is not a limit, and yours
  can be higher or lower. Note 1 on the sheet says so.

The capacitance is 4.7 µF ±10 %, which gives the two limits:

- Minimum: `4.7 µF · 0.9 = 4.23 µF`
- Maximum: `4.7 µF · 1.1 = 5.17 µF`

Any part from 4.23 µF to 5.17 µF is a good part. Both limits hold at 0 V DC,
because they are in the same row as that condition.

Those are the usual meanings. Makers word them differently, so read the sheet's
own notes.

Not every sheet has the three columns. Samsung prints 4.7 µF and ±10 %, and you
work out the limits yourself. Where our table shows `—`, the sheet gives no
value.

Mark C is on the Rated voltage row, which has another kind of maximum. The 16 V
is a **rating**: a limit on what you may do to the part. The power rating in
lesson 00-06 is another one. A rating does not say how well the part works at
that limit. This capacitor may have 16 V across it, but the row says nothing
about how much capacitance is left there.

:::key
Read the condition and the column before you read the number. A minimum or a
maximum is a limit, and it holds under the condition printed with it. A typical
value is not a limit.
:::

## Third question: is there a graph?

Mark D is on note 2, a short line under the table. It says that the capacitance
falls with DC voltage, and it sends you to Figure 1. Lines like this are easy to
miss, so read the notes.

Mark E is on the graph itself. Read it in this order:

1. **Read the title.** This one says "typical", so the curve shows an ordinary
   part.
2. **Read both axes.** Here the bottom axis is DC voltage in volts, and the side
   axis is capacitance in microfarads.
3. **Check the steps.** Here they are even. On a **logarithmic axis**, each step
   multiplies the value by the same number, often ten: 1, 10, 100. The point
   halfway between 1 and 10 is then about 3, not 5.5.
4. **Find your own value on the bottom axis.** Go up to the curve, then across
   to the side axis.

At 12 V you read about 1.5 µF. The instrument in lesson 01-03 uses the same
curve and shows 1.53 µF, which is 33 % of 4.7 µF.

A part can also start at the bottom of its tolerance, at 4.23 µF. Assuming that
it loses the same share, it has this much left at 12 V:

`4.23 µF · 0.33 = 1.4 µF`

That is an estimate. The curve is typical, so it does not give you a limit. TDK
says this on the datasheet of a real 4.7 µF, X7R, 0805 capacitor: the heading of
its graphs warns that they are reference data and do not guarantee how the part
behaves.

Your sheet may have no graph for your part, as with the Samsung one. Then look
on the maker's website, or ask the maker.

## The same questions for an inductor

Take the ferrite part from lesson 01-04, Coilcraft's MSS1048-103ML. Its table
has small numbers next to the column heads. They lead to notes on the same page,
and the conditions are there:

- **10 µH ±20 %.** Note 2 gives 100 kHz, 0.1 Vrms and 0 A DC. So you have 8 µH
  to 12 µH while no steady current flows.
- **Isat 4.32 A.** The column head says 30 % drop, and note 4 says 25 °C. At
  that current, a part that started between 8 µH and 12 µH has about 5.6 µH to
  8.4 µH left.
- **Irms 4.79 A.** The column head says 40 °C rise, and note 5 says that the
  rise starts from 25 °C. So the part is at about 65 °C, hot enough to burn you
  (lesson 01-04). The same note says that this figure is for reference only and
  is not an absolute maximum.

Now the second question. The DCR column says "max", so 23 mΩ is a limit. The
Isat columns do not say minimum, typical or maximum. Do not treat 4.32 A as a
promise, and leave some room below it.

The third question has an answer too. Page 2 has a typical curve of inductance
against current. Read it at your own current, as in lesson 01-04. Both of its
axes are logarithmic, so check the steps first.

## The same questions for a resistor

Yageo's RC0603 is a chip resistor about 1.6 mm long. Its power rating is 1/10 W.

- **What was held fixed?** The sheet gives that power at 70 °C, the temperature
  of the air around the part.
- **Which column?** It is a rating, so it is a maximum.
- **Is there a graph?** Yes, the derating curve (lesson 00-06). It stays at
  100 % up to 70 °C, then falls in a straight line to zero at 155 °C.

Inside a box at 100 °C, the graph leaves `(155 − 100) / 85 = 0.647` of the
rating. Your 1/10 W resistor is then good for about 65 mW.

## What to look for in each part

The numbers in a shop's title are the start. This is what to look for next:

- **Resistor:** resistance, tolerance and power are in the title. Look for the
  temperature at which the power rating holds (lesson 00-06) and for the
  temperature coefficient (lesson 01-01).
- **Ceramic capacitor:** capacitance, voltage and a code such as X7R are in the
  title. Look for the DC bias curve (lesson 01-03).
- **Electrolytic capacitor:** capacitance and voltage are in the title. Look for
  the tolerance, and check which leg is + (lesson 01-02).
- **Inductor:** inductance is in the title. Look for Isat with its percentage
  and Irms with its temperature rise (lesson 01-04).

## Practice

Go back to the figure and answer these three before you read on:

1. Can you use this capacitor on a 24 V supply?
2. What is the least capacitance that the sheet promises at 12 V?
3. About how much capacitance is left at 5 V?

The answers:

1. **No.** The rated voltage is 16 V, and it is in the Max column (mark C).
2. **It promises none.** The minimum of 4.23 µF is for 0 V DC (mark A). The only
   figure for 12 V comes from the graph, and the graph is typical (marks B and
   E).
3. **About 3.4 µF.** On the bottom axis, 5 V is a little to the right of the 4.
   The curve there is at about 3.4 µF, a bit less than three quarters of 4.7 µF.
   To check your reading, type `5` in the instrument in lesson 01-03, with `0805`
   selected.

:::note Get the sheet from the maker
Download the datasheet from the maker's website when you can, and check its date
or revision. A shop's copy may be an old one. TDK's sheet, for example, warns
that its specifications can change without notice. Check that the sheet covers
your exact part number too.
:::

:::note What comes next
That is the end of this module. So far, most voltages and currents have been
steady. Module 02 is about signals that change with time, such as the 1 kHz test
signal on this lesson's datasheet.
:::
