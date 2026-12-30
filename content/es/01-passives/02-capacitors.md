---
slug: condensadores
title: "Condensadores: mantener una tensión cuando se corta la alimentación"
summary: Qué significa la capacitancia, cuánto tiempo mantiene un condensador en marcha a un chip cuando se pierde la alimentación y cómo elegir entre los cerámicos, los de película y los electrolíticos.
references:
  - id: microchip-atmega328p
    note: "ATmega328P a 8 MHz y 5 V: 5,2 mA típicos, 9 mA máximos (Tabla 29-8); niveles de brown-out de 2,7 V (entre 2,5 y 2,9 V) y 4,3 V (Tabla 29-12); escritura de la EEPROM, 3,3 ms (Tabla 8-2); la corriente baja con la tensión de alimentación (Fig. 35-5)."
  - id: kuphaldt-liec
    note: "En inglés. Vol. I, cap. 13: la corriente de un condensador es proporcional a la rapidez con que cambia su tensión; los cerámicos y los de película no tienen polaridad, los electrolíticos sí."
  - id: openstax-fisica-u2-es
    note: "§8.1: C = Q/V, y un faradio es un culombio por voltio."
  - id: chemicon-kmq
    note: "Serie KMQ: ±20 %, de 22 a 22 000 µF, de 6,3 a 450 V; tamaños y tensiones nominales; la pata más larga es el +. Para 470 µF y 25 V: tan δ de 0,16 como máximo a 120 Hz, que da una ESR de 0,45 Ω como máximo, y una corriente de fuga de 0,03 · C · V como máximo, unos 0,35 mA, después de 1 minuto a 25 V."
  - id: chemicon-al-technote
    note: "La tensión inversa y la sobretensión producen calor y gas y pueden abrir la válvula (§5-6); la impedancia de los electrolíticos se estabiliza en un valor más alto que la de los de película (Fig. 15)."
  - id: chemicon-al-precautions
    note: "Nunca apliques tensión inversa; descarga con alrededor de 1 kΩ (p. 2); el gas que sale está a más de 100 °C, lava los ojos con agua y la piel con agua y jabón (p. 4)."
  - id: tdk-al-general
    note: "Cómo está hecho un electrolítico, por qué tiene polaridad y qué es la ESR (§1, §3.5)."
  - id: kemet-goldmax-x7r
    note: "Cerámico X7R con patas: de 100 pF a 10 µF, de 25 a 250 V, sin polaridad; cambia ±15 % como máximo entre −55 °C y 125 °C; la capacitancia también cambia con la tensión. Código en pF: dos cifras y luego el número de ceros; K ±10 %, M ±20 %."
  - id: wima-mks2
    note: "Película de poliéster: de 0,01 a 4,7 µF, de 63 a 630 V; el de 4,7 µF y 63 V mide 11 × 18 × 7,2 mm."
  - id: kingbright-wp7113id
    note: "En un LED rojo caen unos 2 V: 1,9 V típicos, 2,3 V máximos a 10 mA (práctica)."
---

Armas un registrador de datos que funciona con una fuente de 5 V y anota la
temperatura de una habitación. Alguien lo desenchufa. Al registrador le faltan
16 bytes por guardar. Un **byte** es una pequeña porción de datos, suficiente
para un número entero de 0 a 255.

Los guarda en su **EEPROM**, una memoria que conserva su contenido sin
alimentación. El ATmega328P, el microcontrolador de un Arduino Uno, tarda
típicamente 3,3 ms en escribir un byte ahí. Dieciséis bytes tardan
`16 · 3,3 ms = 52,8 ms`.

El chip se detiene mucho antes de que su alimentación llegue a 0 V. Su
**detector de caída de tensión** («brown-out detector») vigila la
tensión de alimentación. Por debajo de un umbral, que aquí es de 2,7 V, deja al
chip en **reinicio**: el programa se detiene, y vuelve a empezar desde el
principio cuando la tensión regresa. Un condensador puede mantener la
alimentación por encima de 2,7 V durante esos 52,8 ms.

## Qué almacena un condensador

Un **condensador** son dos **placas** de metal con una capa delgada entre ellas
que no deja pasar la corriente, el **dieléctrico**. Si lo conectas a una
fuente, se acumula carga eléctrica en las placas, + en una y − en la otra. Su
**capacitancia**, C, es cuánta carga eléctrica almacena por cada voltio entre
sus extremos:

`Q = C · V`

Q es la carga eléctrica en culombios. C se mide en **faradios** (F): un faradio
almacena un culombio por voltio. Eso es mucho, así que las piezas se marcan en
unidades más pequeñas: microfaradios (µF), nanofaradios (nF) y picofaradios
(pF). **Nano-** es una milésima de micro-, y **pico-**, una milésima de nano-.
100 nF son 0,1 µF.

Un condensador de 470 µF a 5 V almacena `470 µF · 5 V = 2,35 mC`.

## Cuánto tiempo mantiene una carga en marcha

Quizás imagines un condensador como una pila pequeña que da 5 V hasta que se
vacía. Su tensión depende de su carga eléctrica, así que empieza a bajar en
cuanto el circuito toma un poco.

Una carga que toma una corriente I durante un tiempo t se lleva una carga
eléctrica `I · t`. La tensión baja esa cantidad dividida por C. Si puedes
permitirte perder ΔV voltios, el condensador dura:

`t = C · ΔV / I`

Este es el **tiempo de reserva**: cuánto tiempo mantiene el condensador a la
carga en marcha después de perder la alimentación. En el instrumento, la carga
es el ATmega328P. Toma 5,2 mA, su corriente típica a 5 V y 8 MHz (ocho millones
de pulsos de reloj por segundo). Esta corriente y el umbral de 2,7 V son para el
chip solo a 8 MHz, no para una placa Arduino Uno, que funciona más rápido.

::widget{type="cap-holdup" c="470u" i="5.2m" bod="2.7"}

## Cómo leer el instrumento

La fuente ya no está, y el condensador alimenta al chip, dibujado como el
recuadro `MCU` (microcontrolador, por su sigla en inglés). La tensión puede
bajar de 5 V a 2,7 V, así que ΔV es 2,3 V:

`470 µF · 2,3 V / 5,2 mA = 208 ms`

El gráfico bajo el dibujo muestra la tensión, que baja en línea recta desde
5 V. Se detiene en la línea cortada, el umbral de reinicio.

«Tiempo de reserva» marca los mismos 208 ms. «La tensión baja a» marca
11,1 V/s, que es I / C. «Carga eléctrica usada» marca 1,08 mC, el 46 % de los
2,35 mC que almacenaba el condensador. El resto sigue ahí cuando el chip se
reinicia. «Tiempo para guardar» son los 52,8 ms que necesita el chip, y su nota
dice que los 16 bytes se guardan.

Ahora cambia una cosa a la vez:

1. Escribe `100n` en «Capacitancia». «Tiempo de reserva» baja a 44,2 µs, y los
   16 bytes se pierden.
2. Escribe `100u`. Es mil veces más grande y da 44,2 ms. Todavía es muy poco, y
   los bytes se pierden.
3. Escribe `120u`. 53,1 ms alcanzan justo, pero la nota avisa que una pieza a
   −20 % falla. Los condensadores tienen tolerancia, como los resistores
   (lección 01-01), y en los de este tipo es habitual ±20 %. Una pieza de
   120 µF que está un 20 % por debajo dura solo 42,5 ms.
4. Escribe `150u`. El tiempo de reserva es 66,3 ms, y una pieza un 20 % por
   debajo todavía da 53,1 ms. Los bytes se guardan.
5. Escribe `1000u`. El instrumento lo muestra como 1 mF, que es el mismo valor.
   El tiempo de reserva es 442 ms.
6. Escribe `470u` otra vez y elige `4,3 V` en «Umbral de reinicio». La tensión
   baja igual de rápido que antes, 11,1 V/s, pero solo puede perder 0,7 V. El
   tiempo de reserva es 63,3 ms, con el 14 % de la carga eléctrica usada, y una
   pieza a −20 % falla.
7. Vuelve a `2,7 V` y escribe `20m` en «Corriente de la carga», como si el chip
   alimentara también un sensor y unos LED. El tiempo de reserva es 54 ms, y
   una pieza a −20 % falla.

El instrumento mantiene la corriente constante durante toda la bajada. El chip
real toma menos corriente a medida que baja su alimentación, así que dura algo
más de lo que se muestra.

:::key
El tiempo de reserva es `C · ΔV / I`. Depende de cuánta tensión puedes perder
antes de que la carga deje de funcionar, no de toda la tensión de la fuente.
:::

## Tres tipos de condensador

Los dos primeros tipos toman su nombre del dieléctrico. Los rangos son los de
una serie de un fabricante para cada tipo:

- **Cerámico** (los X7R con patas de KEMET): de 100 pF a 10 µF, de 25 V a
  250 V. Son pequeños y funcionan en cualquiera de los dos sentidos. Elige uno
  para valores pequeños, hasta unos pocos microfaradios. X7R es un código de la
  cerámica: su capacitancia cambia ±15 % como máximo entre −55 °C y 125 °C.
- **De película**, una lámina delgada de plástico (WIMA MKS 2): de 10 nF a
  4,7 µF, de 63 V a 630 V. También funcionan en cualquiera de los dos sentidos.
  Elige uno cuando quieras unos pocos microfaradios sin un lado + y otro −, y
  tengas espacio.
- **Electrolítico de aluminio** (KMQ de Chemi-Con): de 22 µF a 22 000 µF, de
  6,3 V a 450 V. El dieléctrico es una capa muy fina de óxido sobre una lámina
  de aluminio, y un líquido conductor, el **electrolito**, toca su otra cara.
  Solo funcionan en un sentido. Elige uno cuando necesites mucha capacitancia,
  como el registrador.

La diferencia de tamaño es grande. Un electrolítico de 470 µF y 25 V es un
cilindro de 10 mm de ancho y 12,5 mm de alto. Uno de película de 4,7 µF y 63 V
mide 11 × 18 × 7,2 mm: casi una vez y media el volumen, para una centésima de
la capacitancia.

Los electrolíticos llevan el valor impreso completo. Los cerámicos pequeños
suelen llevar un código de tres cifras en picofaradios: dos cifras y luego el
número de ceros. Así, `104` es 10 y cuatro ceros, 100 000 pF, que son 100 nF.
Una letra a continuación da la tolerancia: K es ±10 % y M es ±20 %.

## Tensión nominal y polaridad

La **tensión nominal** impresa en un condensador es un límite: la tensión más
alta que el fabricante admite entre sus extremos. No es una tensión que la
pieza entregue. Un condensador de 25 V conectado a una fuente de 5 V se carga
a 5 V.

Una tensión nominal más alta ocupa espacio. En ese mismo cilindro de
10 × 12,5 mm, la serie ofrece 1000 µF a 16 V, 470 µF a 25 V, 330 µF a 35 V o
220 µF a 50 V.

Este curso elige una tensión nominal bastante mayor que la tensión más alta que
puede tener la pieza: 16 V o 25 V con una fuente de 5 V, y 25 V con una pila de
9 V. Ese margen es una convención, no un dato de una hoja de datos.

:::safety Los electrolíticos van en un solo sentido
Un electrolítico tiene polaridad: uno de sus lados debe ser siempre el
positivo. En una pieza nueva la pata más larga es el +, y el cilindro marca el
lado − con una franja. Si lo conectas al revés, o por encima de su tensión
nominal, se calienta y produce gas, y su válvula de seguridad puede abrirse. El
gas está a más de 100 °C. Comprueba la polaridad y la tensión nominal antes de
conectar la alimentación, y mantén la cara lejos de la pieza. Si se calienta,
desconecta la fuente. Si el gas o el líquido te llega a los ojos, lávalos con
agua enseguida y busca atención médica. Si te cae en la piel, lávala con agua y
jabón.
:::

## Lo que agrega un condensador real

Un condensador real se comporta como uno ideal en serie con un resistor
pequeño. Esa resistencia es su **ESR**, resistencia serie equivalente (por su
sigla en inglés). Funciona como la resistencia interna de una pila (lección
00-07): cuanta más corriente tomas, más tensión te cuesta.

En la pieza de 470 µF y 25 V, los límites de la hoja de datos dan menos de
medio ohmio. Con 5,2 mA eso cuesta unos 2 mV, muy poco para que importe aquí.
La ESR importa cuando la corriente es grande o cambia rápido, como en las
fuentes de alimentación de la lección 05-04. La lección 02-05 le pone números.

También se escapa un poco de corriente a través del dieléctrico, la
**corriente de fuga**. En esta pieza es como máximo de unos 0,35 mA con los
25 V completos, poco frente a los 5,2 mA del chip.

## Elegir la pieza para el registrador

El instrumento usa valores típicos. Para estar seguro del diseño, pon todo en
su extremo malo, como hiciste con el divisor en la lección 01-01. El
instrumento no tiene una tecla para este umbral, así que haz la cuenta a mano:

- El condensador está un 20 % por debajo: 470 µF pasan a ser 376 µF.
- El chip toma su corriente máxima, 9 mA.
- El detector de caída de tensión actúa a 2,9 V, lo más alto que admite su hoja
  de datos para el ajuste de 2,7 V. Si la fuente estaba en 5 V cuando se perdió,
  ΔV es 2,1 V.

`376 µF · 2,1 V / 9 mA = 87,7 ms`

Sigue siendo más que 52,8 ms, así que 470 µF sirven. También puedes partir del
tiempo que necesitas:

`9 mA · 52,8 ms / 2,1 V = 226 µF`

La pieza debe conservar 226 µF cuando está un 20 % por debajo, así que su valor
marcado tiene que ser de al menos `226 / 0,8 = 283 µF`. El valor siguiente de la
lista E12 es 330 µF. Los 3,3 ms por byte son un dato típico, así que el tiempo
extra de los 470 µF es útil.

Un registrador terminado necesita dos cosas más. El chip tiene que darse cuenta
de que se perdió la alimentación, y eso es trabajo para un comparador (módulo
04). Y el resto de la placa no debe vaciar el condensador: lo evita un diodo,
una pieza que deja pasar la corriente en un solo sentido (módulo 03).

## Pruébalo: un LED que se apaga de a poco

:::safety Un condensador sigue cargado después de cortar la alimentación
Desenchufar un circuito no vacía sus condensadores. Antes de tocar o cambiar el
circuito, desconecta la fuente. Luego apoya un resistor de 1 kΩ entre las patas
del condensador durante diez segundos y comprueba con el multímetro que marque
cerca de 0 V.
Nunca unas las patas con un cable: la corriente es muy grande por un momento.
Nunca abras fuentes que se enchufan a la red eléctrica, flashes de cámara ni
hornos de microondas. Sus condensadores pueden conservar una tensión peligrosa
mucho después de desenchufarlos.
:::

Necesitas una pila de 9 V con su conector, un electrolítico de 470 µF y 25 V,
un LED rojo, un resistor de 100 Ω y dos de 1 kΩ, uno de ellos para descargar.

1. Con la pila desconectada, une el cable + del conector al resistor de 100 Ω,
   y el otro extremo de ese resistor a la pata + del condensador. El cable −
   va a la pata − del condensador.
2. Entre los extremos del condensador, conecta un resistor de 1 kΩ en serie con
   el LED. La pata más larga del LED va hacia el lado +.
3. Comprueba la polaridad del condensador y conecta la pila. El LED se
   enciende. El resistor de 100 Ω mantiene la corriente inicial hacia el
   condensador vacío por debajo de `9 V / 100 Ω = 90 mA`.
4. Desconecta la pila. El LED se apaga de a poco, en alrededor de medio segundo
   o más, en lugar de apagarse de golpe.

En el LED caen unos 2 V, así que circulan `7 V / 1100 Ω = 6,36 mA` mientras la
pila está conectada, y el condensador se queda en 8,36 V. Cuando desconectas la
pila, esa tensión empieza a bajar a `6,36 mA / 470 µF = 13,5 V/s`. La bajada se
hace más lenta a medida que disminuye la corriente. Cuando el LED se apaga,
todavía quedan unos 2 V en el condensador, así que descárgalo antes de desarmar
el circuito.

:::note Lo que viene ahora
La lección 01-03 muestra un condensador cerámico que pierde la mayor
parte de su capacitancia cuando le aplicas una tensión.
:::
