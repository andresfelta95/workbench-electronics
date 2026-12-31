---
slug: bobinas
title: "Bobinas: dos límites para la corriente"
summary: Por qué una bobina pierde inductancia cuando sube su corriente, qué significan Isat e Irms en una hoja de datos y cómo elegir una pieza que no llegue a ninguno de los dos límites.
references:
  - id: coilcraft-mss1048
    note: "En inglés. La pieza de ferrita, MSS1048-103ML: 10 µH ±20 %, DCR de 23,0 mΩ como máximo, Isat de 3,08, 3,84 y 4,32 A para una caída del 10, 20 y 30 %, Irms de 3,99 y 4,79 A para un aumento de 20 y 40 °C, 125 °C como máximo (p. 1). El 97 % a 2 A y el 53 % a 5 A se leyeron en su gráfico (p. 2), con unos ±4 puntos."
  - id: coilcraft-xal60xx
    note: "En inglés. La pieza de compuesto, XAL6060-103ME: 10 µH ±20 %, DCR de 29,82 mΩ como máximo, Isat de 7,6 A para una caída del 30 % (típico), Irms de 7,0 A para un aumento de 40 °C; el aumento depende de la placa, del aire que circula y de las piezas cercanas (p. 1). El resto de la curva se leyó en su gráfico (p. 3), con ±1 punto, más o menos."
  - id: coilcraft-xal40xx
    note: "En inglés. Una pieza de 10 µH más pequeña, XAL4040-103ME: DCR de 92,4 mΩ como máximo, Isat de 3,0 A, Irms de 3,1 A para un aumento de 40 °C (p. 1)."
  - id: coilcraft-doc361
    note: "En inglés. Qué significan Isat e Irms, que cualquiera de las dos puede ser la más baja, y que Irms se mide en la cara superior de la pieza, con el aire quieto (p. 1). Con aire más caliente, la misma corriente produce un poco más que el aumento nominal (ec. 3), porque el alambre caliente tiene más resistencia (ec. 4)."
  - id: ti-ssztav7
    note: "En inglés. Bobinas en fuentes conmutadas; saturación dura y suave; el porcentaje suele ser 30 %, pero es arbitrario y varía entre fabricantes; la curva dice más que el número solo (p. 1). Isat baja con la temperatura (p. 2). La saturación puede causar picos de corriente que dañan las piezas (p. 3)."
  - id: kuphaldt-liec
    note: "En inglés. Vol. I, cap. 15: una bobina se opone a los cambios de corriente; un núcleo más magnético da más inductancia, y ese efecto cambia con la corriente."
  - id: openstax-fisica-u2-es
    note: "§14.2: la tensión que produce una bobina se opone al cambio de la corriente, y es cero cuando la corriente es constante. §14.1: un henrio es un voltio-segundo por amperio."
  - id: cenelec-guide-29
    note: "En inglés. El metal desnudo a unos 65–70 °C quema la piel en cerca de un segundo (Figura A.2, p. 17), y a 51 °C, en un minuto (Tabla A.1, p. 20)."
---

Necesitas una bobina de 10 µH por la que puedan pasar 4,5 A. En la lista de
piezas hay dos, y las dos dicen 10 µH. Buscas la corriente máxima de cada una y
encuentras dos números, llamados Isat e Irms:

- **Primera pieza:** Isat 4,32 A, Irms 4,79 A.
- **Segunda pieza:** Isat 7,6 A, Irms 7 A.

A 4,5 A, la primera pieza supera uno de sus números y no llega al otro. ¿Puedes
usarla?

## Qué hace una bobina

Una **bobina** es alambre enrollado. También se llama inductor. Muchas veces el
alambre rodea un **núcleo**, una pieza de material magnético. Muchas fuentes de
alimentación usan bobinas (módulo 05).

Mientras la corriente es constante, una bobina se comporta como un simple trozo
de alambre. Cuando la corriente cambia, la bobina produce una tensión que se
opone a ese cambio.

Su **inductancia**, L, dice con cuánta fuerza lo hace. La unidad es el **henrio**
(H): una bobina de 1 H necesita 1 V para que su corriente cambie 1 A cada
segundo. Una bobina de 10 µH (microhenrios) necesita solo 10 µV para el mismo
cambio.

## Dos números, dos causas

En el instrumento, una corriente constante pasa por una bobina de 10 µH. Tú
eliges la corriente y el núcleo. La **ferrita** es una cerámica magnética
maciza. El **compuesto** es polvo magnético prensado en un bloque.

- **Isat**, la corriente de saturación, habla de la inductancia. Con esa
  corriente, la pieza perdió una parte determinada de la inductancia que tiene
  sin corriente. Aquí esa parte es el 30 %.
- **Irms**, el límite de calentamiento, habla de la temperatura. Esa corriente
  constante deja la pieza más caliente que el aire que la rodea, en una cantidad
  determinada. Aquí son 40 °C.

El calor viene de la resistencia del alambre de la bobina. Las hojas de datos la
llaman **DCR**, resistencia en continua por su sigla en inglés.

Los valores vienen de las hojas de datos de dos piezas reales de Coilcraft, la
MSS1048-103ML (ferrita) y la XAL6060-103ME (compuesto). Son las dos piezas de tu
lista.

::widget{type="inductor-derating" core="ferrite" i="2"}

## Cómo leer el instrumento

A 2 A, la pieza de ferrita tiene 9,7 µH, el 97 % de sus 10 µH. Su alambre
produce 92 mW de calor. En el gráfico, la curva muestra cómo baja la inductancia
cuando sube la corriente. Las dos líneas verticales son Isat e Irms, y 2 A están
todavía por debajo de las dos.

Quédate en `Ferrita` y cambia solo «Corriente continua»:

1. Escribe `4`. «Inductancia» baja a 7,67 µH, el 77 %. La pieza no llega a
   ningún límite y ya perdió casi un cuarto de su inductancia.
2. Escribe `4,5`, la corriente que necesitas. Quedan 6,55 µH, el 66 %. Se
   alcanza el límite de saturación, pero no el de calentamiento.
3. Escribe `5`. Quedan 5,3 µH, el 53 %, y se alcanzan los dos límites.
4. Escribe `7`. «Inductancia» no muestra ningún valor, porque la curva del
   fabricante termina en 5 A. El calor es de 1,13 W.

Ahora presiona `Compuesto`:

1. Escribe `4,5`. Quedan 8,5 µH, el 85 %, y la pieza no llega a ninguno de los
   dos límites.
2. Escribe `7`. El límite de calentamiento se alcanza primero. Quedan 7,28 µH,
   el 73 %.
3. Escribe `8`. Quedan 6,76 µH, el 68 %, y se alcanzan los dos límites.

Entonces, a 4,5 A la pieza de ferrita no llega a su límite de calentamiento,
pero ya no es una pieza de 10 µH. Solo puedes usarla si tu circuito sigue
funcionando con 6,55 µH. La de compuesto conserva más, y no llega a ninguno de
los dos límites.

El instrumento une los puntos conocidos con líneas rectas. Algunos están
impresos en las hojas de datos, y los demás los leímos en los gráficos del
fabricante. Las curvas son típicas, así que tu pieza puede ser distinta. El calor
se calcula con la DCR más alta admitida a 25 °C. Un alambre caliente tiene un
poco más de resistencia.

## La saturación

El núcleo está para hacer más fuerte el campo magnético de la bobina. Así, una
bobina pequeña consigue mucha inductancia.

Más corriente produce más campo, pero el núcleo solo ayuda hasta cierto punto.
Cuando ya casi no puede aportar más, el núcleo está en **saturación**. A partir
de ahí, cada amperio extra agrega menos campo que el anterior, y la inductancia
baja. La bobina se parece cada vez más a una bobina sin núcleo. Al condensador
cerámico de la lección 01-03 le pasaba algo parecido con la capacitancia, por la
tensión y no por la corriente.

Los dos núcleos se saturan de forma distinta:

- **Saturación dura:** la inductancia baja de golpe cuando el núcleo está lleno.
  De 4 A a 5 A, la pieza de ferrita pierde 2,37 µH. Es lo que hacen los núcleos
  macizos, como los de ferrita.
- **Saturación suave:** la inductancia baja de a poco. En ese mismo amperio, la
  pieza de compuesto pierde 0,5 µH. Es lo que hacen los núcleos de polvo.

Esa bajada gradual empieza pronto. En las curvas típicas del fabricante, a 2 A la
pieza de compuesto ya está en 9,5 µH, un poco por debajo de los 9,7 µH de la de
ferrita.

En una fuente de alimentación, una bobina saturada deja que la corriente se
dispare en picos cortos. Esos picos pueden dañar la bobina o las piezas que la
rodean. La lección 05-02 los muestra.

## Lee el porcentaje

Isat no es la corriente a la que algo se rompe. Marca una pérdida que alguien
eligió, casi siempre el 30 %, y no todos los fabricantes eligen la misma. Vuelve
a `Ferrita` para ver qué cambia con esa elección:

1. Escribe `3,08`. Quedan 9 µH, una caída del 10 %.
2. Escribe `3,84`. Quedan 8 µH, una caída del 20 %.
3. Escribe `4,32`. Quedan 7 µH, una caída del 30 %.

La hoja de datos de esta pieza imprime las tres corrientes como Isat. Describen
la misma pieza, y la más alta supera a la más baja en un 40 %.

:::key
Una Isat sin su porcentaje te dice muy poco. Busca el porcentaje antes de
comparar dos piezas. Si la hoja de datos trae una curva de inductancia según la
corriente, léela con tu propia corriente.
:::

Con Irms pasa lo mismo. En la pieza de ferrita, 4,79 A corresponden a un aumento
de 40 °C. Para un aumento de 20 °C, la misma hoja de datos da 3,99 A.

## El otro límite: el calor

:::safety Una bobina a su corriente nominal puede quemarte
A su Irms, una bobina como estas queda unos 40 °C por encima del aire que la
rodea. En una habitación a 25 °C son unos 65 °C. El metal desnudo a esa
temperatura, como el de los terminales de la pieza, puede quemar la piel en
cerca de un segundo. Apaga la fuente y deja que la pieza se enfríe antes de
tocarla. No pruebes una bobina tocándola para ver si está tibia.
:::

Una corriente constante calienta el alambre igual que calienta un resistor:

`P = I² · DCR`

La pieza de ferrita tiene una DCR de hasta 23 mΩ:

- A 2 A: `2² · 23 mΩ = 92 mW`
- A 4 A: `4² · 23 mΩ = 368 mW`

El doble de corriente produce cuatro veces más calor.

Las letras rms nombran una forma de describir una corriente que cambia, que
explica la lección 02-01. Si la corriente es constante, es la corriente misma.

Irms no dice qué temperatura alcanza la pieza, solo cuánto más caliente que el
aire queda. En una caja cerrada a 50 °C, esos mismos 4,79 A llevan la pieza de
ferrita a unos 90 °C. La suma es `50 + 40`, y el valor real es unos grados más
alto, porque el alambre caliente tiene más resistencia.

Además, el aumento que da el fabricante vale para su propia prueba. En tu placa
depende de las pistas de cobre, del aire que circula y de las piezas cercanas. El
límite absoluto es otro número, la temperatura máxima de la pieza. En esta de
ferrita son 125 °C.

## Cuál de los dos límites llega primero

Puede ser cualquiera. La pieza de ferrita llega primero a Isat, a 4,32 A frente
a 4,79 A. La de compuesto llega primero a Irms, a 7 A frente a 7,6 A. Por eso
hay que leer siempre los dos números.

Estas dos piezas no demuestran que un núcleo sea mejor. A 2 A, en las curvas
típicas del fabricante, la de ferrita tiene un poco más de inductancia. También
produce menos calor, 92 mW frente a 119 mW. A 4,5 A, la de compuesto conserva más
inductancia, pero produce 604 mW frente a 466 mW.

El tamaño también cuenta. La pieza de compuesto mide unos 6,6 × 6,4 mm. El mismo
fabricante vende otra de compuesto y 10 µH, la XAL4040-103ME, de unos 4 mm de
lado. Su DCR es de hasta 92,4 mΩ, más o menos el triple. A 3 A produce 832 mW de
calor, y la más grande produce 268 mW. Sus límites también son más bajos: Isat
es 3 A e Irms es 3,1 A.

## Cómo elegir una

Vuelve a las dos piezas de tu lista. Supón que tu circuito necesita al menos
6 µH a 4,5 A.

1. **Compara la corriente más alta con Isat.** Cuenta también los picos cortos,
   y comprueba el porcentaje. 4,5 A superan los 4,32 A de la pieza de ferrita y
   quedan muy por debajo de los 7,6 A de la de compuesto.
2. **Compara la corriente constante con Irms.** Comprueba a qué aumento de
   temperatura corresponde. 4,5 A están por debajo de las dos, 4,79 A y 7 A,
   pero cerca de la primera.
3. **Averigua la inductancia que queda con tu corriente y réstale la
   tolerancia.** Las dos piezas son de ±20 %. Un mínimo aproximado es
   `8,5 µH · 0,8 = 6,8 µH` para la de compuesto y `6,55 µH · 0,8 = 5,24 µH` para
   la de ferrita. Solo la de compuesto se mantiene por encima de 6 µH.
4. **Si varias piezas sirven, compara la DCR y el tamaño.** Una DCR más baja
   produce menos calor.

Entonces eliges la de compuesto.

:::warning
Isat baja cuando la pieza está caliente, y el valor de la hoja de datos es a
25 °C. Deja margen entre tu corriente más alta e Isat, sobre todo en una caja
caliente.
:::

:::note Lo que viene ahora
La lección 01-05 muestra dónde están estos números en una hoja de datos y qué
condiciones hay que leer con ellos. Una bobina también se resiste cuando le
cortas la corriente. De eso trata la lección 02-04.
:::
