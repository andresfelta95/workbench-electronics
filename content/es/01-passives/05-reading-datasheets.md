---
slug: leer-hojas-de-datos
title: "Leer una hoja de datos: qué promete cada número"
summary: Cómo encontrar la condición que hay detrás de un número en una hoja de datos, distinguir un límite de un valor típico y leer el gráfico que corresponde a tu propio circuito.
references:
  - id: samsung-cl21b475ko
    note: "En inglés. Una hoja real de 39 páginas, de una pieza de 4,7 µF ±10 %, 16 V, X7R y 0805. La capacitancia se mide a 25 °C, 1 kHz ±10 % y 1,0 ±0,2 Vrms, y ahí debe estar dentro de la tolerancia (p. 2). La capacitancia cambia con la tensión continua; la curva de ejemplo es de una pieza X5R de 10 µF y 6,3 V (p. 16)."
  - id: tdk-c2012x7r1h475
    note: "En inglés. Una pieza real de 4,7 µF, 50 V, X7R y 0805. El título de sus gráficos dice que son datos de referencia y que no garantizan las características del producto; varios tienen ejes logarítmicos; las especificaciones pueden cambiar sin aviso (p. 2)."
  - id: coilcraft-mss1048
    note: "En inglés. MSS1048-103ML, p. 1: 10 µH ±20 % a 100 kHz, 0,1 Vrms y 0 A de continua (nota 2); DCR de 23,0 mΩ como máximo; Isat de 4,32 A para una caída del 30 % a 25 °C (nota 4); Irms de 4,79 A para un aumento de 40 °C desde 25 °C, solo como referencia y no como límite absoluto (nota 5). Curva típica de inductancia según la corriente en la p. 2."
  - id: yageo-rc-l
    note: "En inglés. RC0603: 1,60 mm de largo (p. 4), 1/10 W a 70 °C (hay una versión de 1/5 W), y el gráfico de la potencia según la temperatura ambiente, 100 % hasta 70 °C y 0 % a 155 °C (p. 7)."
  - id: fortunato-5527
    note: "En inglés. La curva de la figura 1 de la hoja de ejemplo es la de la pieza de 4,7 µF, X7R y 0805 de este artículo: 1,53 µF a 12 V. X7R es un código de temperatura y no dice nada de la tensión. Muchas hojas de datos están resumidas, así que quizás tengas que pedirle más datos al fabricante."
---

Necesitas un condensador cerámico de 4,7 µF para un circuito de 12 V. Eliges uno
real, de Samsung, y abres su **hoja de datos**: el documento en el que el
fabricante dice qué hace una pieza, cómo se midió y cuáles son sus límites.

Tiene 39 páginas. La página 1 dice 4,7 µF, 16 V, X7R y 0805. La página 2 dice
cómo se mide la capacitancia. La página 16 dice que cambia con la tensión
continua, y la curva que trae es un ejemplo de otra pieza.

Es fácil quedarse en la página 1 y esperar 4,7 µF en tu circuito. En la lección
01-03, a una pieza con la misma descripción le quedaba más o menos un tercio a
12 V. El número de la página 1 es cierto, pero para la prueba del fabricante y
no para tu circuito.

No hace falta leer las 39 páginas. Hazle tres preguntas a cada número que
pienses usar:

1. ¿Qué se mantuvo fijo cuando lo midieron?
2. ¿Es un mínimo, un valor típico o un máximo?
3. Mi circuito es distinto. ¿Hay un gráfico?

## Una página, cinco cosas que encontrar

La figura es una hoja de datos de una página que dibujamos para esta lección. La
pieza no existe. Sus valores son comunes en un condensador así, y su curva es la
de `0805` de la lección 01-03.

Las letras A a E marcan cinco cosas que también conviene buscar en una hoja
real. La lista «Las cinco marcas» dice qué es cada una.

::widget{type="datasheet-figure"}

## Primera pregunta: ¿qué se mantuvo fijo?

Busca la marca A, en la fila «Capacitancia». La letra chica de esa fila es la
**condición de prueba**: lo que el fabricante mantuvo fijo mientras medía. Esta
tiene tres partes:

- **25 °C** es la temperatura.
- **1 kHz, 1 Vrms** describe la señal de prueba, una tensión pequeña que va y
  viene 1000 veces por segundo. El módulo 02 explica las dos unidades.
- **0 V DC**, 0 V de continua, quiere decir que el condensador no tenía ninguna
  tensión continua entre sus extremos.

Tu circuito le pone 12 V, así que la última parte no coincide. Los 4,7 µF de esa
fila no describen tu circuito.

Las hojas reales no siempre escriben esa última parte. En la página 2, Samsung
da 25 °C, 1 kHz y 1,0 Vrms para la capacitancia, y no indica ninguna tensión
continua para esa prueba. En la nuestra escribimos «0 V DC» para que se vea bien.
Si falta una condición que te importa, no supongas que el número vale para tu
caso. Búscala en las páginas siguientes.

## Segunda pregunta: ¿qué columna?

La marca B está encima de tres columnas, «Mín», «Típ» y «Máx»:

- Los valores **mínimo** y **máximo** son límites. Una pieza buena, medida en la
  condición indicada, está entre los dos.
- Un **valor típico** describe una pieza corriente. No es un límite, y la tuya
  puede estar por encima o por debajo. Lo dice la nota 1 de la hoja.

La capacitancia es de 4,7 µF ±10 %, y de ahí salen los dos límites:

- Mínimo: `4,7 µF · 0,9 = 4,23 µF`
- Máximo: `4,7 µF · 1,1 = 5,17 µF`

Cualquier pieza entre 4,23 µF y 5,17 µF es una pieza buena. Los dos límites
valen con 0 V de continua, porque están en la misma fila que esa condición.

Esos son los significados habituales. Cada fabricante los escribe a su manera,
así que lee las notas de la propia hoja.

No todas las hojas tienen las tres columnas. Samsung imprime 4,7 µF y ±10 %, y
los límites los calculas tú. Donde nuestra tabla muestra `—`, la hoja no da ningún
valor.

La marca C está en la fila «Tensión nominal», que tiene otro tipo de máximo. Los
16 V son un **límite de uso** (en las hojas en inglés, «rating»): un límite para
lo que puedes hacerle a la pieza. La potencia nominal de la lección 00-06 es
otro. Un límite de uso no dice qué tan bien funciona la pieza cuando llega a él.
Este condensador admite 16 V, pero esa fila no dice cuánta capacitancia queda
ahí.

:::key
Lee la condición y la columna antes de leer el número. Un mínimo o un máximo es
un límite, y vale en la condición impresa junto a él. Un valor típico no es un
límite.
:::

## Tercera pregunta: ¿hay un gráfico?

La marca D está en la nota 2, una línea corta debajo de la tabla. Dice que la
capacitancia baja con la tensión continua y te manda a la figura 1. Es fácil
pasar por alto una línea así, por eso conviene leer las notas.

La marca E está en el gráfico. Léelo en este orden:

1. **Lee el título.** Este dice «típica», así que la curva muestra una pieza
   corriente.
2. **Lee los dos ejes.** Aquí el eje de abajo es la tensión continua en voltios,
   y el del costado es la capacitancia en microfaradios.
3. **Comprueba los pasos.** Aquí son iguales. En un **eje logarítmico**, cada
   paso multiplica el valor por el mismo número, muchas veces diez: 1, 10, 100.
   El punto a mitad de camino entre 1 y 10 es entonces más o menos 3, no 5,5.
4. **Busca tu propio valor en el eje de abajo.** Sube hasta la curva y luego ve
   hacia el eje del costado.

A 12 V lees más o menos 1,5 µF. El instrumento de la lección 01-03 usa la misma
curva y muestra 1,53 µF, que es el 33 % de 4,7 µF.

Una pieza también puede empezar en el mínimo de su tolerancia, 4,23 µF. Si
suponemos que pierde la misma proporción, a 12 V le queda esto:

`4,23 µF · 0,33 = 1,4 µF`

Es una estimación. La curva es típica, así que no te da un límite. TDK lo dice
en la hoja de datos de un condensador real de 4,7 µF, X7R y 0805: el título de
sus gráficos avisa que son datos de referencia y que no garantizan cómo se
comporta la pieza.

Quizás tu hoja no traiga un gráfico de tu pieza, como la de Samsung. Entonces
búscalo en el sitio del fabricante, o pídeselo.

## Las mismas preguntas para una bobina

Toma la pieza de ferrita de la lección 01-04, la MSS1048-103ML de Coilcraft. Su
tabla tiene números pequeños junto a los títulos de las columnas. Llevan a notas
de la misma página, y ahí están las condiciones:

- **10 µH ±20 %.** La nota 2 da 100 kHz, 0,1 Vrms y 0 A de continua. Entonces
  tienes entre 8 µH y 12 µH mientras no pasa ninguna corriente continua.
- **Isat 4,32 A.** El título de la columna dice caída del 30 %, y la nota 4 dice
  25 °C. Con esa corriente, a una pieza que empezó entre 8 µH y 12 µH le quedan
  más o menos entre 5,6 µH y 8,4 µH.
- **Irms 4,79 A.** El título de la columna dice aumento de 40 °C, y la nota 5
  dice que el aumento empieza en 25 °C. Entonces la pieza está a unos 65 °C,
  bastante para quemarte (lección 01-04). La misma nota dice que este valor es
  solo de referencia y que no es un máximo absoluto.

Ahora, la segunda pregunta. La columna de DCR dice «max», así que 23 mΩ es un
límite. Las columnas de Isat no dicen si son un mínimo, un valor típico o un
máximo. No tomes los 4,32 A como una promesa, y deja algo de margen por debajo.

La tercera pregunta también tiene respuesta. La página 2 trae una curva típica
de la inductancia según la corriente. Léela con tu propia corriente, como en la
lección 01-04. Sus dos ejes son logarítmicos, así que comprueba primero los
pasos.

## Las mismas preguntas para un resistor

El RC0603 de Yageo es un resistor de chip de más o menos 1,6 mm de largo. Su
potencia nominal es 1/10 W.

- **¿Qué se mantuvo fijo?** La hoja da esa potencia a 70 °C, la temperatura del
  aire que rodea la pieza.
- **¿Qué columna?** Es una potencia nominal, así que es un máximo.
- **¿Hay un gráfico?** Sí, la curva de reducción (lección 00-06). Se mantiene en
  el 100 % hasta 70 °C y luego baja en línea recta hasta cero a 155 °C.

Dentro de una caja a 100 °C, el gráfico deja `(155 − 100) / 85 = 0,647` de la
potencia nominal. Tu resistor de 1/10 W admite entonces unos 65 mW.

## Qué buscar en cada pieza

Los números que la tienda pone en el título son el comienzo. Esto es lo que
conviene buscar después:

- **Resistor:** la resistencia, la tolerancia y la potencia están en el título.
  Busca la temperatura a la que vale la potencia nominal (lección 00-06) y el
  coeficiente de temperatura (lección 01-01).
- **Condensador cerámico:** la capacitancia, la tensión y un código como X7R
  están en el título. Busca la curva de DC bias (lección 01-03).
- **Condensador electrolítico:** la capacitancia y la tensión están en el
  título. Busca la tolerancia, y comprueba qué pata es el + (lección 01-02).
- **Bobina:** la inductancia está en el título. Busca Isat con su porcentaje e
  Irms con su aumento de temperatura (lección 01-04).

## Práctica

Vuelve a la figura y responde estas tres preguntas antes de seguir leyendo:

1. ¿Puedes usar este condensador con una fuente de 24 V?
2. ¿Cuál es la capacitancia mínima que promete la hoja a 12 V?
3. ¿Cuánta capacitancia queda, más o menos, a 5 V?

Las respuestas:

1. **No.** La tensión nominal es de 16 V, y está en la columna «Máx» (marca C).
2. **No promete ninguna.** El mínimo de 4,23 µF vale con 0 V de continua (marca
   A). El único valor para 12 V sale del gráfico, y el gráfico es típico (marcas
   B y E).
3. **Unos 3,4 µF.** En el eje de abajo, 5 V está un poco a la derecha del 4. Ahí
   la curva está a unos 3,4 µF, algo menos de tres cuartos de 4,7 µF. Para
   comprobar tu lectura, escribe `5` en el instrumento de la lección 01-03, con
   `0805` elegido.

:::note Pide la hoja al fabricante
Cuando puedas, descarga la hoja de datos del sitio del fabricante, y comprueba
su fecha o su revisión. La copia de una tienda puede ser vieja. La hoja de TDK,
por ejemplo, dice que sus especificaciones pueden cambiar sin aviso. Comprueba
también que la hoja corresponda al código exacto de tu pieza.
:::

:::note Lo que viene ahora
Aquí termina este módulo. Hasta ahora, casi todas las tensiones y corrientes
fueron constantes. El módulo 02 trata de las señales que cambian con el tiempo,
como la señal de prueba de 1 kHz de la hoja de datos de esta lección.
:::
