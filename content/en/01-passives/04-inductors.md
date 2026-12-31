---
slug: inductors
title: "Inductors: Two Limits on the Current"
summary: Why an inductor loses inductance as its current rises, what Isat and Irms mean on a datasheet, and how to choose a part that stays under both.
references:
  - id: coilcraft-mss1048
    note: "The ferrite part, MSS1048-103ML: 10 µH ±20 %, DCR 23.0 mΩ max, Isat 3.08, 3.84 and 4.32 A for a 10, 20 and 30 % drop, Irms 3.99 and 4.79 A for a 20 and 40 °C rise, at most 125 °C (p. 1). 97 % at 2 A and 53 % at 5 A were read from its graph (p. 2), to about ±4 points."
  - id: coilcraft-xal60xx
    note: "The composite part, XAL6060-103ME: 10 µH ±20 %, DCR 29.82 mΩ max, Isat 7.6 A for a 30 % drop (typical), Irms 7.0 A for a 40 °C rise; the rise depends on the board, the air flow and the parts nearby (p. 1). The rest of the curve was read from its graph (p. 3), to about ±1 point."
  - id: coilcraft-xal40xx
    note: "A smaller 10 µH part, XAL4040-103ME: DCR 92.4 mΩ max, Isat 3.0 A, Irms 3.1 A for a 40 °C rise (p. 1)."
  - id: coilcraft-doc361
    note: "What Isat and Irms mean, that either can be the lower one, and that Irms is measured on the top of the part in still air (p. 1). In hotter air the same current adds slightly more than the rated rise (eq. 3), because hot wire has more resistance (eq. 4)."
  - id: ti-ssztav7
    note: "Inductors in switching power supplies; hard and soft saturation; the percentage is usually 30 % but arbitrary, and varies between makers; the curve tells you more than the single number (p. 1). Isat falls with temperature (p. 2). Saturation can cause current peaks that damage parts (p. 3)."
  - id: kuphaldt-liec
    note: "Vol. I ch. 15: an inductor is a coil that opposes changes in current; a more magnetic core gives more inductance, and that effect changes with the current."
  - id: openstax-fisica-u2-es
    note: "In Spanish. §14.2: the voltage an inductor makes opposes the change of current, and is zero when the current is steady. §14.1: one henry is one volt-second per ampere."
  - id: cenelec-guide-29
    note: "Bare metal at about 65–70 °C burns skin in about a second (Figure A.2, p. 17), and at 51 °C in a minute (Table A.1, p. 20)."
---

You need a 10 µH inductor that can carry 4.5 A. The parts list has two, and
both say 10 µH. You look for the maximum current of each one and find two
numbers instead, called Isat and Irms:

- **Part one:** Isat 4.32 A, Irms 4.79 A.
- **Part two:** Isat 7.6 A, Irms 7 A.

At 4.5 A, the first part is over one of its numbers and under the other. Can you
use it?

## What an inductor does

An **inductor** is a coil of wire. The wire is often wound around a **core**, a
piece of magnetic material. Many power supplies use inductors (module 05).

While the current is steady, an inductor acts like a plain piece of wire. When
the current changes, the coil makes a voltage that opposes the change.

Its **inductance**, L, says how strongly it does that. The unit is the **henry**
(H): a 1 H coil needs 1 V to change its current by 1 A every second. A
10 µH (microhenry) coil needs only 10 µV for the same change.

## Two numbers, two causes

In the instrument, a steady current flows through a 10 µH inductor. You choose
the current and the core. **Ferrite** is a solid magnetic ceramic. **Composite**
is magnetic powder pressed into a block.

- **Isat**, the saturation current, is about inductance. At that current, the
  part has lost a stated share of the inductance it has with no current. Here
  the share is 30 %.
- **Irms**, the heating limit, is about temperature. That steady current makes
  the part hotter than the air around it by a stated amount. Here it is 40 °C.

The heat comes from the resistance of the coil's wire. Datasheets call it
**DCR**, DC resistance.

The figures come from the datasheets of two real parts made by Coilcraft, the
MSS1048-103ML (ferrite) and the XAL6060-103ME (composite). They are the two
parts on your list.

::widget{type="inductor-derating" core="ferrite" i="2"}

## Reading the instrument

At 2 A, the ferrite part has 9.7 µH, 97 % of its 10 µH. Its wire makes 92 mW of
heat. On the plot, the curve shows the inductance falling as the current rises.
The two upright lines are Isat and Irms, and 2 A is still below both.

Stay on `Ferrite` and change only the DC current:

1. Type `4`. Inductance drops to 7.67 µH, 77 %. The part is under both limits
   and has already lost almost a quarter of its inductance.
2. Type `4.5`, the current you need. 6.55 µH is left, 66 %. The saturation limit
   is reached and the heating limit is not.
3. Type `5`. 5.3 µH is left, 53 %, and both limits are reached.
4. Type `7`. Inductance shows no value, because the maker's curve ends at 5 A.
   The heat is 1.13 W.

Now press `Composite`:

1. Type `4.5`. 8.5 µH is left, 85 %, and the part is under both limits.
2. Type `7`. The heating limit is reached first. 7.28 µH is left, 73 %.
3. Type `8`. 6.76 µH is left, 68 %, and both limits are reached.

So at 4.5 A the ferrite part is under its heating limit, but it is no longer a
10 µH part. You can only use it if your circuit still works with 6.55 µH. The
composite part keeps more, and it is under both limits.

The instrument joins the known points with straight lines. Some of them are
printed in the datasheets, and we read the others from the maker's graphs. The
curves are typical, so your part can differ. The heat uses the highest DCR
allowed at 25 °C. A hot wire has a little more resistance.

## Saturation

The core is there to make the coil's magnetic field stronger. That is how a
small coil gets a lot of inductance.

More current makes more field, but the core can only help up to a point. When it
has little more to give, the core is in **saturation**. Each extra amp then adds
less field than the one before, and the inductance falls. The coil acts more and
more like a coil with no core. The ceramic capacitor in lesson 01-03 lost
capacitance in a similar way, with voltage instead of current.

The two cores saturate differently:

- **Hard saturation:** the inductance drops steeply once the core is full. From
  4 A to 5 A, the ferrite part loses 2.37 µH. Solid cores such as ferrite do
  this.
- **Soft saturation:** the inductance falls gradually. Over that same amp, the
  composite part loses 0.5 µH. Powder cores do this.

The gradual fall starts early. On the maker's typical curves, the composite part
is already at 9.5 µH at 2 A, a little below the ferrite part's 9.7 µH.

In a power supply, a saturated inductor lets the current shoot up in short
peaks. Those peaks can damage the inductor or the parts around it. Lesson 05-02
shows them.

## Read the percentage

Isat is not the current at which something breaks. It marks a loss that somebody
chose, usually 30 %, and not every maker chooses the same. Go back to `Ferrite`
to see what that choice does:

1. Type `3.08`. 9 µH is left, a 10 % drop.
2. Type `3.84`. 8 µH is left, a 20 % drop.
3. Type `4.32`. 7 µH is left, a 30 % drop.

This part's datasheet prints all three currents under Isat. They describe the
same part, and the highest is 40 % above the lowest.

:::key
An Isat without its percentage tells you very little. Find the percentage before
you compare two parts. If the datasheet has a curve of inductance against
current, read it at your own current.
:::

Irms works the same way. For the ferrite part, 4.79 A goes with a rise of 40 °C.
For a rise of 20 °C, the same datasheet gives 3.99 A.

## The other limit: heat

:::safety An inductor at its rated current can burn you
At its Irms, an inductor like these runs about 40 °C above the air around it.
In a 25 °C room that is about 65 °C. Bare metal that hot, such as the part's
terminals, can burn skin in about a second. Switch off and let the part cool
before you touch it. Do not test an inductor by feeling whether it is warm.
:::

A steady current heats the wire as it heats a resistor:

`P = I² · DCR`

The ferrite part has a DCR of up to 23 mΩ:

- At 2 A: `2² · 23 mΩ = 92 mW`
- At 4 A: `4² · 23 mΩ = 368 mW`

Twice the current makes four times the heat.

The letters rms name a way to describe a current that changes, which
lesson 02-01 explains. For a steady current, it is the current itself.

Irms does not say how hot the part gets, only how much hotter than the air. In a
closed box at 50 °C, that same 4.79 A takes the ferrite part to about 90 °C. The
sum is `50 + 40`, and the real figure is a few degrees higher because hot wire
has more resistance.

The maker's rise is also for its own test. On your board it depends on the
copper tracks, the air flow and the parts nearby. The absolute limit is another
number, the maximum part temperature. For this ferrite part it is 125 °C.

## Which limit comes first

Either one can. The ferrite part reaches Isat first, at 4.32 A against 4.79 A.
The composite part reaches Irms first, at 7 A against 7.6 A. So read both
numbers every time.

These two parts do not show that one core is better. At 2 A, on the maker's
typical curves, the ferrite part has slightly more inductance. It also makes less
heat, 92 mW against 119 mW. At 4.5 A the composite part keeps more inductance,
but it makes 604 mW against 466 mW.

Size matters too. The composite part is about 6.6 × 6.4 mm. The same maker sells
another 10 µH composite part, the XAL4040-103ME, that is about 4 mm on each
side. Its DCR is up to 92.4 mΩ, about three times as much. At 3 A it makes 832 mW
of heat, and the larger one makes 268 mW. Its limits are lower as well: Isat is
3 A and Irms is 3.1 A.

## Choosing one

Go back to the two parts on your list. Say your circuit needs at least 6 µH at
4.5 A.

1. **Compare the highest current with Isat.** Count short peaks as well, and
   check the percentage. 4.5 A is over the ferrite part's 4.32 A and well under
   the composite part's 7.6 A.
2. **Compare the steady current with Irms.** Check the temperature rise that
   goes with it. 4.5 A is under both, 4.79 A and 7 A, but close to the first.
3. **Find the inductance left at your current, then take off the tolerance.**
   Both parts are ±20 %. A rough low end is `8.5 µH · 0.8 = 6.8 µH` for the
   composite part and `6.55 µH · 0.8 = 5.24 µH` for the ferrite one. Only the
   composite part stays above 6 µH.
4. **If several parts pass, compare DCR and size.** A lower DCR means less heat.

So you pick the composite part.

:::warning
Isat gets lower when the part is hot, and the datasheet figure is for 25 °C.
Leave room between your highest current and Isat, above all in a warm box.
:::

:::note What comes next
Lesson 01-05 shows where numbers like these sit on a datasheet, and which
conditions to read with them. An inductor also pushes back when you switch its
current off. Lesson 02-04 is about that.
:::
