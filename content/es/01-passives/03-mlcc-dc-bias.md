---
slug: condensadores-ceramicos-y-tension
title: "Condensadores cerámicos: la capacitancia que se pierde con la tensión"
summary: Por qué a un condensador cerámico de 4,7 µF le pueden quedar 1,5 µF con una fuente de 12 V, por qué una pieza más grande conserva más y cómo averiguar qué hará la tuya.
references:
  - id: fortunato-5527
    note: "En inglés. La historia del circuito temporizador. Un X7R de 4,7 µF a 12 V conserva 1,53, 3,43 y 4,16 µF en 0805, 1206 y 1210 (Tabla 2). El resto de cada curva se leyó en las Figuras 1 y 2, con unos ±0,03 µF. X7R no dice nada de la tensión; dentro de un mismo tamaño, la tensión nominal muchas veces no cambió nada; una pieza de 1,0 µF, X7R y 0805 conserva alrededor del 85 % a 12 V. Valores típicos de las piezas de un fabricante, 2012."
  - id: murata-dc-bias-faq
    note: "En inglés. Por qué ocurre: las cerámicas de clase 2, como X7R, son sobre todo titanato de bario, y una tensión continua mantiene fija su polarización. Pasa en estas piezas sin importar el fabricante. En las C0G no pasa."
  - id: wurth-anp062
    note: "En inglés. Cerámicas de clase 1 y de clase 2, y cuáles dependen de la tensión (Tabla 1, p. 1). X7R es ±15 % como máximo de −55 °C a +125 °C, y cualquier cerámica que lo cumpla se puede llamar X7R (pp. 1–2). Las letras del código están en su Figura 3."
  - id: openstax-fisica-u2-es
    note: "§8.1, ec. 8.3: la capacitancia aumenta con el área de las placas y al reducir la distancia entre ellas."
  - id: kemet-c1003-c0g
    note: "En inglés. C0G es de clase 1: su capacitancia no cambia con la tensión continua nominal aplicada, y llega a 0,47 µF (pp. 1–2). Medidas de los códigos de tamaño: 0805 es 2,0 × 1,25 mm, 1206 es 3,2 × 1,6 mm y 1210 es 3,2 × 2,5 mm (p. 3)."
  - id: tdk-cga4j1-1e475
    note: "En inglés. Una pieza de 4,7 µF, 25 V, X7R y 0805: alrededor de −43 % a 12 V, típico, leído en el gráfico del fabricante con ±1 punto, más o menos."
  - id: tdk-cga5l3-1h475
    note: "En inglés. Una pieza de 4,7 µF, 50 V, X7R y 1206: alrededor de −21 % a 12 V, típico, leído en el gráfico del fabricante con ±1 punto, más o menos."
---

Un ingeniero llamado Mark Fortunato tenía un circuito que funcionaba a una
velocidad equivocada. Era un **circuito temporizador**: su demora depende de
cuánto tarda un resistor en llenar un condensador. Así que midió los dos. Los
resistores estaban bien. El condensador era cerámico, vendido como 4,7 µF, 16 V
y X7R. Lo sacó de la placa, lo midió y también estaba bien.

En el circuito, ese condensador tenía 12 V entre sus extremos. En el multímetro,
no. Los datos del fabricante le dieron la respuesta: con 12 V, a esa pieza le
quedan típicamente alrededor de 1,5 µF.

## Qué le hacen 12 V a un condensador pequeño

Los condensadores cerámicos de la lección 01-02 tenían patas. Este es un
**condensador de chip**, un bloque diminuto soldado plano sobre la placa. Las
hojas de datos lo llaman **MLCC**, condensador cerámico multicapa por su sigla
en inglés: muchas capas delgadas de metal y de cerámica apiladas en un bloque.

Su **valor nominal**, 4,7 µF, es el valor con el que se vende. Los condensadores
de chip pequeños muchas veces no llevan nada impreso. Su tensión nominal, 16 V,
es la más alta que admite el fabricante (lección 01-02). Ninguno de los dos
números dice cuánta capacitancia queda a 12 V.

La tensión continua que tiene una pieza entre sus extremos mientras trabaja se
llama **DC bias** en las hojas de datos, o polarización de continua. En el
instrumento, una fuente aplica esa tensión a un condensador X7R de 4,7 µF. Tú
eliges la tensión y el tamaño de la pieza.

El tamaño se indica con un **código de tamaño**: el largo y el ancho del cuerpo
de la pieza, en centésimas de pulgada. Así, `0805` es más o menos 0,08 por
0,05 pulgadas, o 2 × 1,25 mm. Ese cuerpo también se llama **encapsulado**.

Los valores vienen del artículo de Fortunato. Son valores típicos de las piezas
de un fabricante, de 2012.

::widget{type="mlcc-derating" size="0805" v="12"}

## Cómo leer el instrumento

A 12 V, a la pieza 0805 le quedan 1,53 µF. Es el 33 % del valor nominal, así que
la nota dice «menos de la mitad». La línea cortada del gráfico son los 4,7 µF
nominales, y la curva muestra cuánto baja la pieza respecto de ella.

Quédate en `0805` y cambia solo «Tensión continua»:

1. Escribe `0`. «Capacitancia que queda» marca 4,7 µF, el 100 %. Es la pieza
   sobre la mesa, sin ninguna fuente conectada.
2. Escribe `3,3`, una alimentación común en chips pequeños. Quedan 4,09 µF, el
   87 %.
3. Escribe `5`, la tensión de un puerto USB. Quedan 3,43 µF, el 73 %.
4. Escribe `9`, la tensión de una pila de 9 V. Quedan 2,09 µF, el 44 %. La pieza
   baja de la mitad a los 7,93 V.
5. Escribe `16`. El condensador está ahora a toda su tensión nominal. El
   fabricante lo admite, pero solo quedan 1,1 µF, el 23 %.

Esa pérdida no es un daño. Fuera de la placa, el condensador de Fortunato dio la
medida correcta.

El instrumento une las lecturas con líneas rectas. También deja fuera una
pequeña subida que la curva original de `0805` muestra cerca de 1 V.

## Un cuerpo más grande conserva más

Vuelve a 12 V y cambia solo «Tamaño»:

1. Presiona `1206`, una pieza de 3,2 × 1,6 mm. Quedan 3,43 µF, el 73 %.
2. Presiona `1210`, igual de larga pero más ancha, 3,2 × 2,5 mm. Quedan
   4,16 µF, el 89 %.

Las tres se venden como 4,7 µF y X7R. A 12 V, la más grande tiene unas 2,7 veces
la capacitancia de la más pequeña. Incluso a 16 V, `1206` conserva el 59 % y
`1210` conserva el 81 %.

La explicación de Fortunato es que los fabricantes tuvieron que ceder en los
materiales para meter tanta capacitancia en piezas pequeñas.

Las capas también influyen. Un condensador almacena más cuando sus placas son
más grandes o están más cerca. En un cuerpo pequeño hay menos lugar para las
placas, así que una forma de llegar a 4,7 µF es hacer más delgadas las capas de
cerámica. Entonces los mismos 12 V empujan más fuerte en cada capa. Es una
imagen simple, y no te dice cuánto pierde una pieza real.

## Por qué una cerámica pierde capacitancia

La cerámica de estas piezas es sobre todo **titanato de bario**. Dentro de sus
cristales, algunas cargas eléctricas pueden moverse un poco hacia un lado o
hacia el otro. Ese movimiento permite que el condensador reciba mucha más carga
eléctrica por cada voltio, y por eso caben varios microfaradios en un bloque de
2 mm.

Una tensión continua lleva esas cargas eléctricas hacia un lado y las retiene
ahí. Cuanto más fuerte las retiene, menos pueden moverse cuando cambia la
tensión, y la capacitancia baja.

Las cerámicas se dividen en dos grupos principales:

- Las de **clase 2** se basan en el titanato de bario. X7R es una de ellas.
  Reúnen mucha capacitancia en una pieza pequeña, y pierden una parte con una
  tensión continua, sin importar quién las fabrique.
- Las de **clase 1** no tienen cargas eléctricas que se muevan así, y su
  capacitancia se mantiene cuando aplicas una tensión. La más conocida es
  **C0G**, también llamada NP0. Su desventaja es el tamaño: solo viene en
  valores pequeños.

## Qué promete X7R

Cada carácter de X7R significa algo:

- **X**: funciona hasta −55 °C.
- **7**: funciona hasta +125 °C.
- **R**: entre esas dos temperaturas, la capacitancia cambia ±15 % como máximo.

Los tres hablan de la temperatura. Cualquier cerámica que pase esa prueba se
puede vender como X7R, haga lo que haga con una tensión. Por eso dos piezas X7R
pueden comportarse de forma muy distinta a 12 V.

Es fácil leer mal el código, como si dijera «nunca se aparta más de un 15 %».
Acabas de ver una pieza X7R que pierde el 67 % sin que cambie la temperatura.

:::key
El código de un condensador cerámico, como X7R, te habla de la temperatura. Solo
la curva de DC bias de esa pieza te dice cuánta capacitancia queda con tu
tensión.
:::

## Otro fabricante, otra curva

Una **curva de DC bias** es el gráfico que estuviste usando: la capacitancia
según la tensión continua. Fabricantes como Murata y TDK publican las de sus
piezas. TDK también vende piezas X7R de 4,7 µF en los dos tamaños más pequeños.
Leímos estos valores en sus gráficos:

- **0805**: la pieza del instrumento conserva el 33 % a 12 V. La de TDK conserva
  alrededor del 57 %, o 2,67 µF.
- **1206**: la pieza del instrumento conserva el 73 %. La de TDK conserva
  alrededor del 79 %, o 3,71 µF.

El valor, el código y el tamaño son los mismos, y la pérdida es distinta. En los
dos casos, la pieza más grande sigue conservando más.

Estas dos piezas de TDK también tienen tensiones nominales más altas, 25 V y
50 V. No concluyas que esa es la razón, porque el fabricante y el año también
son distintos. Dentro de un mismo tamaño, Fortunato encontró que la tensión
nominal muchas veces no cambiaba nada.

:::warning
No uses los números del instrumento para tu propio condensador. Describen las
piezas de un fabricante, de 2012. Busca la curva de la pieza que vas a comprar.
Suele ser una **curva típica**: muestra una pieza corriente, y el fabricante no
promete que la tuya sea igual.
:::

## Qué le hace esa pérdida a un circuito

La lección 01-02 calculó el tiempo de reserva con `t = C · ΔV / I`. Piensa en
una placa pequeña que toma 1 mA de 12 V y puede permitirse perder 1 V. Con el
valor nominal, esperarías:

`4,7 µF · 1 V / 1 mA = 4,7 ms`

Con la pieza 0805 del instrumento obtienes más o menos un tercio:

`1,53 µF · 1 V / 1 mA = 1,53 ms`

El tiempo real es un poco más largo, porque la capacitancia se recupera a medida
que baja la tensión. Un circuito temporizador falla por lo mismo: un condensador
más pequeño se llena antes.

## Cómo elegir la pieza

Supón que necesitas al menos 3 µF con una fuente de 12 V.

1. **Averigua la tensión continua entre los extremos del condensador.** Aquí son
   12 V. Comprueba que la tensión nominal sea bastante mayor, como en la lección
   01-02.
2. **Busca la curva de DC bias** del código exacto de la pieza, en su hoja de
   datos o en el sitio del fabricante.
3. **Lee la capacitancia a tu tensión.** Con las piezas del instrumento, `0805`
   tiene 1,53 µF, muy poco. `1206` tiene 3,43 µF y `1210` tiene 4,16 µF.
4. **Deja lugar para lo demás.** Con una tolerancia de ±10 % y el ±15 % de X7R,
   un mínimo aproximado es `3,43 µF · 0,9 · 0,85 = 2,62 µF` para `1206`, y
   `4,16 µF · 0,9 · 0,85 = 3,18 µF` para `1210`. Entonces eliges `1210`.
   El margen es pequeño, y una pieza real puede estar por debajo de su curva
   típica. Si tu circuito necesita más certeza, cámbialo para que necesite menos
   capacitancia, o usa un electrolítico (las dos salidas están más abajo).

Si la pieza que tenías pensada no alcanza, hay otras salidas:

- **Usa un encapsulado más grande.** Es lo que muestra el instrumento.
- **Pide menos capacitancia en el mismo encapsulado.** Una pieza de 1,0 µF, X7R
  y 0805 conserva alrededor del 85 % a 12 V. En un circuito temporizador puedes
  compensar el condensador más pequeño con un resistor más grande. Fortunato
  podía hacer los suyos unas cinco veces más grandes y usar 1,0 µF.
- **Usa C0G para valores pequeños.** No cambia con la tensión, pero la gama de
  KEMET, por ejemplo, llega solo a 0,47 µF.
- **Usa un electrolítico de aluminio para valores grandes.** Su dieléctrico es
  un óxido, no titanato de bario. Funciona en un solo sentido, así que comprueba
  su polaridad (lección 01-02).

:::note Lo que viene ahora
La lección 01-04 trata de las bobinas, que son alambre enrollado. Tienen un
problema parecido: pierden parte de su valor a medida que aumenta la corriente
que las atraviesa.
:::
