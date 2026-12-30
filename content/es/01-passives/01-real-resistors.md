---
slug: resistores-reales
title: "Resistores reales: tolerancia, valores normalizados y temperatura"
summary: Por qué un resistor nunca vale exactamente lo que tiene marcado, cómo se eligieron los valores normalizados, cuánto puede apartarse un divisor hecho con piezas reales y cuánto se aparta normalmente.
references:
  - id: tt-tn004
    note: "Código de colores, «reference IEC60062»: tolerancia dorado 5 % (J), marrón 1 % (F), rojo 2 % (G), plateado 10 % (K); multiplicadores desde negro × 1 en adelante; la banda de tolerancia es más ancha que las otras o está más separada; cinco bandas para valores de tres cifras (p. 1). En los resistores de chip, «Tolerance is not marked» (la tolerancia no se marca) (p. 2)."
  - id: hyperphysics-es
    note: "Página «Resistencias de Carbón»: en el código de cuatro bandas, la cuarta es la tolerancia, 5 % oro y 10 % plata; los códigos impresos usan R como coma decimal y una letra de tolerancia (1 % F, 2 % G, 5 % J, 10 % K), por ejemplo 8R2K = 8,2 Ω ± 10 %."
  - id: openstax-fisica-u2-es
    note: "Sección 9.3: el cuarto color es la tolerancia del resistor; R = R0(1 + αΔT), con α el coeficiente de temperatura."
  - id: iec-60063-2015
    note: "La norma que define las listas E. Se cita solo para eso; los valores y las combinaciones con tolerancias vienen de los fabricantes."
  - id: vishay-std-ohmic-values
    note: "Una década de las listas E12, E24, E48 y E96 (pp. 1–2). Pone ±2 % con la E48, y vishay-decade-table lo pone con la E24: la combinación es una costumbre."
  - id: vishay-decade-table
    note: "E12 para ±10 %, E24 para ±2 % y ±5 %, E96 para ±1 %; valores vecinos relacionados aproximadamente por la raíz 12, 24 o 96 de 10 (p. 335)."
  - id: yageo-cfr
    note: "Película de carbono. Resistencia a la carga, 1000 h a la potencia nominal y 70 °C: ±3,0 % + 0,05 Ω (p. 4)."
  - id: stackpole-cf
    note: "Película de carbono: coeficiente de temperatura de 0 a −500 ppm/°C entre 10 kΩ y 99 kΩ (p. 1)."
  - id: yageo-mfr
    note: "Película metálica: tolerancias de ±0,5 % a ±5 % (p. 1); código de cinco bandas para ±0,5 % y ±1 % (p. 15)."
  - id: vishay-mbx-sma
    note: "Película metálica: coeficiente de temperatura ±50 ppm/K (p. 1); piezas de 1 % en valores de la E24 y de la E96 (nota 1, p. 3); un láser corta un surco en espiral en la capa resistiva hasta llegar al valor buscado (p. 7)."
  - id: yageo-rc-l
    note: "Chip de película gruesa RC0603: coeficiente de temperatura ±100 ppm/°C de 10 Ω a 10 MΩ (Tabla 2, p. 5); «the resistor is laser trimmed to the rated resistance value» (el resistor se ajusta por láser a su valor nominal) (p. 4)."
  - id: vishay-tnpw-e3
    note: "Chip de película delgada: coeficiente de temperatura de hasta ±10 ppm/K en el mejor grado (p. 1); ajustado por láser (p. 5)."
  - id: ti-snva112
    note: "Los fabricantes «may be reluctant to release this data» (pueden no querer publicar estos datos) sobre cómo se reparten los valores, así que la nota supone un reparto gaussiano (§6). Fig. 6, un histograma medido de resistores de chip 0805 de 1 %: un solo pico, todas las barras dentro de aproximadamente ±0,8 %, leído del gráfico (p. 5)."
  - id: knudtsen-2022
    note: "Simulación de Monte Carlo frente al análisis del peor caso: «worst-case limits are statistically improbable» (los límites del peor caso son estadísticamente improbables). Una de las simulaciones usa un reparto gaussiano cuya desviación estándar es un tercio de la tolerancia (Apéndice B), como la «Campana» del instrumento."
  - id: johnson-2010
    note: "Una anécdota, no una medición: en 1983 el autor no encontró ninguno de 300 resistores de composición de carbono de 10 % dentro de ±1 %, y su mentor le dijo que las mejores piezas se habían vendido como de 5 %. No da valores ni histograma."
  - id: fluke-80v-manual
    note: "Nunca pongas las puntas entre los extremos de un circuito o una pieza con los cables en los bornes de corriente (p. 24); ahí el multímetro se comporta como un cortocircuito (p. 13). Fusible de 440 mA en el borne mA (p. 43)."
---

Armas el divisor de tensión de la lección 00-03 con una pila de 9 V y dos
resistores de 10 kΩ de tu kit. Según la fórmula, la salida es
`9 V · 10 kΩ / 20 kΩ = 4,5 V`. Tu multímetro marca unos 4,37 V. ¿Está mal el
circuito?

No. La lección 00-05 dijo que un resistor rara vez marca justo su valor
impreso. Esta lección muestra cuánto puede apartarse un resistor y, después,
un divisor hecho con dos. Mucha gente espera que un divisor con resistores de
5 % se aparte más o menos un 5 %. Puede apartarse más que eso, y normalmente
se aparta mucho menos.

## Tolerancia: cuánto puede apartarse un resistor

El valor impreso en un resistor es su **valor nominal**: el valor que busca el
fabricante. Su **tolerancia** es cuánto puede apartarse el valor real del
valor nominal, como porcentaje de este. Los resistores de un kit de iniciación
suelen ser de 5 %, que también se escribe ±5 %.

Un resistor de 10 kΩ y ±5 % vale algo entre 9,5 kΩ y 10,5 kΩ. Cualquier valor
dentro de esa banda es una pieza buena.

## El peor caso de un divisor

El **peor caso** es la salida que obtienes cuando cada pieza está en el
extremo de su banda que más empuja la salida, todas a la vez. La salida del
divisor es mínima cuando R1 está lo más alto posible y R2 lo más bajo, y
máxima al revés:

- R1 = 10,5 kΩ, R2 = 9,5 kΩ: `9 V · 9,5 / 20 = 4,275 V`
- R1 = 9,5 kΩ, R2 = 10,5 kΩ: `9 V · 10,5 / 20 = 4,725 V`

El total sigue siendo 20 kΩ en los dos casos, así que la salida se mueve el
mismo 5 % que R2. Con dos resistores iguales siempre pasa esto: el peor caso
es igual a la tolerancia de las piezas.

::widget{type="tolerance-spread" vin="9" r1="10k" r2="10k"}

## Cómo cambia el peor caso con la proporción

El instrumento dibuja el mismo divisor y toma la fuente como 9 V exactos.
«Peor caso» marca ±5 %, de 4,275 V a 4,725 V. Las dos líneas cortadas del
gráfico bajo el dibujo marcan esas mismas tensiones. Las barras entre ellas
son para la sección siguiente.

Ahora cambia la proporción entre los dos resistores:

1. Escribe `1k` en R2. La salida es 818,2 mV, una parte pequeña de 9 V, y
   «Peor caso» marca ±9,5 % (de 746,7 mV a 895,7 mV).
2. Escribe `12` en Vin y `2,7k` en R2. Es el divisor de la lección 00-03 para
   leer una batería de 12 V con un microcontrolador. La salida es 2,551 V y
   «Peor caso» marca ±8,1 % (de 2,356 V a 2,758 V). Solo por los resistores,
   la lectura de la batería podría apartarse alrededor de un 8 %.
3. Presiona `1 %`. «Peor caso» marca ±1,6 %.
4. Vuelve al inicio: presiona `5 %` y escribe `9` en Vin y `10k` en R2.

En el paso 1, el peor caso es casi el doble de la tolerancia de las piezas.
Con un R2 tan pequeño, R1 por sí solo fija la corriente. Un R1 alto da menos
corriente, y un R2 bajo da menos tensión para esa corriente, así que los dos
errores se suman.

## Lo que pasa normalmente

Para ver lo que pasa normalmente, podrías armar mil divisores y medir cada
uno. Una **simulación de Monte Carlo** hace eso en una computadora: arma el
circuito muchas veces, elige al azar el valor de cada pieza dentro de su banda
y junta los resultados.

El instrumento arma el divisor 1000 veces; cada uno es un montaje. El gráfico
bajo el dibujo es un **histograma** de las salidas: un gráfico de barras en el
que cada barra cuenta cuántas de las 1000 salidas cayeron en un intervalo
estrecho de tensiones.

Para elegir valores al azar, la computadora necesita una regla sobre cómo se
reparten dentro de la banda. Es posible que los fabricantes no quieran
publicarla, así que el instrumento ofrece dos formas. Las dos son
suposiciones:

- **Campana** es una **curva de campana**, también llamada distribución normal
  o gaussiana: la mayoría de las piezas cerca del valor nominal, menos cuanto
  más lejos. El instrumento la ajusta para que unas dos de cada tres piezas
  queden a menos de un tercio de la tolerancia del valor nominal, y
  ninguna fuera de la banda.
- **Plana** es un **reparto plano** (uniforme): cualquier valor de la banda es
  igual de probable. Es el caso prudente.

Texas Instruments supone una campana en su nota sobre este cálculo. El
histograma que muestra, de resistores reales de montaje superficial de 1 %,
tiene un solo pico. Ninguna de las dos formas es una medición de piezas de 5 %.

El instrumento empieza en «Campana» y `5 %`. Las barras forman una sola joroba
centrada en 4,5 V, bien adentro de las líneas cortadas. «95 % de los montajes»
marca ±2,5 %: 95 de cada 100 montajes cayeron entre 4,388 V y 4,605 V. «El
más alejado de 1000» marca +3,7 % (4,668 V): ni siquiera ese llegó al peor
caso. Tus 4,37 V están más o menos un 2,9 % abajo: apenas afuera de
ese intervalo, y bien adentro del peor caso.

Ahora cambia una cosa a la vez:

1. Presiona `1 %`. Los mismos 1000 montajes, cada error cinco veces más
   pequeño, se encogen en un pico estrecho. «Peor caso» marca ±1 %, «95 % de
   los montajes» ±0,5 %, y el más alejado está a +0,7 % (4,534 V).
2. Presiona `5 %` otra vez y luego «Plana». Las líneas cortadas no se mueven,
   pero la joroba se ensancha. «95 % de los montajes» marca ±3,9 %, y el más
   alejado, 4,719 V, se aparta un 4,9 %, cerca del borde.
3. Presiona «Campana» y luego «Otro lote» cuatro veces. Cada vez se arma un
   lote nuevo: un grupo de 1000 divisores. En los lotes 1 a 5, «95 % de los
   montajes» se queda entre ±2,3 % y ±2,5 %. El más alejado se aparta entre
   3,4 % y 4,3 %, y ninguno llega al 5 %.

Quizás leas que las mejores piezas se separan y se venden como más precisas, y
que eso deja un hueco en el medio de la banda. Una de esas historias, de 1983,
habla de resistores de composición de carbono, más antiguos que los de
película de carbono de tu kit. No encontramos ninguna medición que muestre ese
hueco en resistores de película modernos. Algunos fabricantes fijan el valor
de cada uno con el **ajuste por láser**: un láser corta un surco en la
película hasta que la pieza llega a su valor buscado. El instrumento deja el
hueco afuera.

:::key
Un circuito hecho con piezas con tolerancia puede llegar a su peor caso, así
que comprueba que el diseño siga funcionando ahí. La mayoría de los montajes
cae muy adentro: en este divisor, con la suposición de la campana, 95 de cada
100 quedan dentro de más o menos la mitad del peor caso.
:::

## Cómo se marca la tolerancia

Casi todos los kits de iniciación traen resistores de película de carbono
(lección 00-06) marcados con bandas de colores. El **código de colores** dice
qué cifra representa cada color. Un resistor de cuatro bandas lleva dos
cifras, luego un multiplicador (cuántos ceros agregar) y luego la tolerancia.
Una pieza de 10 kΩ y 5 % se lee marrón o café (1), negro (0), naranja (tres
ceros), dorado. La banda de tolerancia es más ancha que las otras o está un
poco separada de ellas, así sabes desde qué extremo leer. Los colores de
tolerancia más comunes son:

- dorado: 5 %
- rojo: 2 %
- marrón: 1 %
- plateado: 10 %

Las piezas de 1 % suelen llevar cinco bandas: tres cifras, el multiplicador y
la tolerancia. Muchas son **resistores de película metálica**, con una capa
delgada de metal donde el de película de carbono tiene carbono.

Cuando el valor está impreso con caracteres, una **letra de tolerancia**
indica la tolerancia: J es 5 %, G es 2 %, F es 1 % y K es 10 %. La letra R
marca la coma decimal, así que `8R2K` es 8,2 Ω y 10 %.

Un **resistor de chip** es un resistor de montaje superficial (lección 00-01):
un bloque diminuto sin patas, como casi todos los resistores de un teléfono.
No lleva marcada la tolerancia. La encuentras en la hoja de datos, como una
letra dentro del código de la pieza.

:::safety Medir resistores con seguridad
Para medir resistencia, el multímetro hace pasar por la pieza una pequeña
corriente propia. En un circuito alimentado, la tensión del circuito se suma a
la del multímetro y la lectura sale mal. Con el cable rojo en el borne mA o A,
el multímetro es casi un simple cable entre sus puntas (lección 00-05). Si lo
tocas entre los terminales de la pila de 9 V, eso es un cortocircuito: funde
el fusible del multímetro y calienta la pila y los cables. Desconecta la pila
y saca un extremo del resistor del circuito antes de medirlo. Deja los cables
en los bornes COM y V/Ω. Nunca conectes nada directamente entre los dos
terminales de la pila, que en una pila de 9 V están uno al lado del otro
(lección 00-07).
:::

Ahora pon el multímetro en ohmios y mide algunos de tus resistores de 10 kΩ y
5 %. Cada uno debería marcar entre 9,5 kΩ y 10,5 kΩ, y es raro que todos
marquen lo mismo. Tu multímetro suma un pequeño error propio; su manual dice
cuánto.

## Valores normalizados: por qué 10, 11, 12, 13

Los resistores se venden en listas de valores normalizados, fijadas por la
norma IEC 60063. La lista E12 de la lección 00-02 tiene 12 valores por cada
factor de diez. La **lista E24** tiene 24: 10, 11, 12, 13, 15, 16, 18, 20, 22,
24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82 y 91. La **lista E96**
tiene 96 valores de tres cifras: 100, 102, 105 y así sucesivamente. Cada lista
se repite en cada factor de diez, así que la E24 da 1,1 kΩ, 11 kΩ y 110 kΩ.

Cada valor está alrededor de un 10 % por encima del anterior en la E24, un
21 % en la E12 y un 2,4 % en la E96. Esa separación encaja con las
tolerancias. Una pieza de 10 kΩ y 5 % cubre de 9,5 kΩ a 10,5 kΩ, y el valor
siguiente de la E24, 11 kΩ, cubre de 10,45 kΩ a 11,55 kΩ. Algunos vecinos
dejan un pequeño hueco: 13 kΩ llega hasta 13,65 kΩ y 15 kΩ baja hasta
14,25 kΩ.

La combinación habitual es la E12 para piezas de 10 %, la E24 para 5 % y 2 %,
y la E96 para 1 %. Es una costumbre: también puedes comprar piezas de 1 % con
valores de la E24. El instrumento lleva cualquier valor que escribas en R1 o
R2 a un valor de la E24, así que podrías comprar cada divisor que muestra.

## Temperatura y envejecimiento

El valor de un resistor también cambia con la temperatura. Su **coeficiente de
temperatura** dice cuánto, en ppm/K: partes por millón de su valor por cada
kelvin de cambio de temperatura. Un kelvin es el mismo paso que un grado
Celsius, así que las hojas de datos también escriben ppm/°C, y 100 ppm/K es
0,01 % por grado. En la fórmula `R = R₀ · (1 + α · ΔT)`, R₀ es el valor
inicial, ΔT el cambio de temperatura y α el coeficiente de temperatura.

Toma un resistor de 10 kΩ que se calienta de 25 °C a 75 °C, como podría pasar
dentro de una caja cerrada con una pieza tibia adentro (lección 00-06). Según
los límites de las hojas de datos:

- **Película de carbono** (Stackpole), de 0 a −500 ppm/K: hasta −2,5 %, o
  9,75 kΩ.
- **Película gruesa** (Yageo RC0603), la de casi todos los resistores de chip,
  ±100 ppm/K: ±0,5 %.
- **Película metálica** (Vishay), ±50 ppm/K: ±0,25 %.
- **Película delgada** (el mejor grado de la TNPW de Vishay), una capa mucho
  más fina para chips de precisión, ±10 ppm/K: ±0,05 %.

En un divisor solo importa la diferencia entre lo que cambian los dos. Si los
dos resistores cambian en la misma fracción, 4,5 V siguen siendo 4,5 V. Pero
el rango de la película de carbono permite que una pieza se quede en 10 kΩ
mientras la otra baja un 2,5 %. Con R2 abajo, `9 V · 9,75 / 19,75 = 4,443 V`,
un 1,27 % menos. El instrumento deja la temperatura afuera.

Los resistores también cambian con los años. La **vida bajo carga** es cuánto
cambia el valor después de usar la pieza mucho tiempo a su potencia nominal:
los fabricantes la hacen trabajar así durante 1000 horas, unas seis semanas, y
dan el cambio máximo. A 70 °C, Yageo admite ±3,0 % + 0,05 Ω para su película
de carbono. Así que una pieza de 10 kΩ usada a su potencia nominal puede
terminar en 10,3 kΩ: un cambio de más de la mitad de su tolerancia de 5 %.

:::note Lo que viene ahora
Los condensadores vienen después, en la lección 01-02. También tienen
tolerancia y también cambian, y algunos cambian mucho más: la lección 01-03
muestra un condensador cerámico que pierde la mayor parte de su valor.
:::
