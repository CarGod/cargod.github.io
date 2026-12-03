---
locale: "es"
title: "Seis técnicas para obtener salidas de calidad"
seoTitle: "Seis técnicas de Prompt para mejores salidas | Luffy Liu"
description: "Seis técnicas prácticas para que ChatGPT cumpla mejor tus tareas: redactar instrucciones claras, definir estilo y rol, usar delimitadores, dividir en pasos, dar ejemplos y controlar la longitud."
slug: "clear-instructions"
contentKey: "tutorial.prompt-engineering.clear-instructions"
translation_of: "/tutorials/prompt-engineering/clear-instructions/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 5
tags:
  - id: "prompt-engineering"
    label: "ingeniería de prompts"
  - id: "prompt-writing"
    label: "redacción de prompts"
draft: false
---

## No sabe leer la mente

GPT es sumamente poderoso, pero por desgracia todavía no sabe leer la mente ni adivinar lo que estás pensando. Por eso, cuando queremos algo, debemos decírselo con claridad y no obligar a GPT a suponer qué buscamos.

**Cuanto menos tenga que adivinar, más probable será que el resultado sea exactamente lo que queremos.**

## Redactar instrucciones claras

Para obtener la respuesta que deseas, debes asegurarte de incluir los detalles o el contexto importantes. De lo contrario, GPT no tendrá más remedio que adivinar tu intención.

| Ejemplo incorrecto | Ejemplo correcto |
| --- | --- |
| ¿Cómo sumar números en Excel? | ¿Cómo sumo una fila de importes en dólares en Excel? Quiero automatizar la suma de cada fila y que todos los resultados aparezcan en la columna "Total" de la derecha. |
| ¿Quién es el presidente? | ¿Quién fue el presidente de Estados Unidos en 2021 y con qué frecuencia se celebran las elecciones? |
| Escribe en código un método para calcular la sucesión de Fibonacci | Escribe en Python un método para calcular la sucesión de Fibonacci, añade abundantes comentarios al código y explica qué hace cada parte y por qué está escrita así. |
| Redacta al azar un acta de reunión y resúmela | Redacta al azar un acta de reunión y luego enumera en formato markdown a cada participante con sus puntos clave. Por último, lista las tareas pendientes de cada persona (si las hay). |

## Especificar el estilo y el rol del modelo

### Especificar el estilo del modelo

**Prompt:**

```text
Cuando te pida ayuda para redactar algo, incluye al menos un chiste o una frase ingeniosa en cada párrafo de tu respuesta.

Escribe una carta de agradecimiento a mi compañero Zhang San para agradecerle que, gracias a su recomendación, conseguí un trabajo.
```

### Especificar el rol del modelo

**Prompt:**

```text
Ahora eres un «profesor universitario de literatura china» y debes responder a mi pregunta desde tu perspectiva profesional.

Explica la evolución emocional interior y los sentimientos que quiso expresar Li Bai al escribir el verso: «El cielo me dio talento y algún uso tendrá; aunque se esfumen mil piezas de oro, volverán a llegar» («天生我材必有用，千金散尽还复来»).
```

### Combinar ambos enfoques

**Prompt:**

```text
Ahora eres un «premio Nobel de Física» y debes responder a mi pregunta desde tu perspectiva profesional. El texto está dirigido a un niño de 10 años, así que debe resultarle fácil de entender y estar lleno de imaginación.

Explica cómo se forman los agujeros negros y cuáles son sus características.
```

## Usar delimitadores para separar con claridad las partes de la entrada

### Usar comillas triples (`"""`)

**Prompt:**

```text
Resume con un poema el texto encerrado entre comillas triples (""").

"""
Sobre la llanura gris del mar, el viento amontona las nubes. Entre las nubes y el mar vuela orgulloso el petrel, semejante a un relámpago negro.

Unas veces roza la ola con el ala y otras se lanza como una flecha hacia las nubes mientras grita, —y en el grito audaz del ave, las nubes escuchan alegría.

En ese grito —¡arde el ansia de la tormenta! En ese grito, las nubes perciben la fuerza de la ira, la llama de la pasión y la certeza de la victoria.

Las gaviotas gimen antes de la tormenta, —gimen, revolotean sobre el mar y quieren ocultar en lo hondo de las aguas su miedo a la tempestad.

También los patos marinos gimen, —a esos patos marinos no les es dado disfrutar la alegría de la lucha por la vida: el retumbar del trueno ya los espanta.

El torpe pingüino esconde cobardemente su cuerpo gordo al pie de los acantilados... ¡Solo el orgulloso petrel vuela valiente y libre sobre el mar cubierto de blanca espuma!

Las nubes se vuelven cada vez más oscuras y bajan hacia la superficie del mar, mientras las olas cantan y se alzan hacia las alturas para salir al encuentro del trueno.

Retumba el trueno. Las olas claman entre espuma iracunda, compitiendo con el vendaval. Mira cómo el viento abraza con fuerza oleadas de gigantescas olas, las arroja con furia contra los riscos y destroza esas grandes masas de esmeralda en polvo y niebla.

El petrel grita y vuela, como un relámpago negro, atraviesa las nubes como una flecha y con sus alas barre la espuma de las olas.

Míralo danzar en el aire como un espíritu, —el orgulloso espíritu negro de la tormenta—, se ríe y al mismo tiempo clama... ¡Se ríe de las nubes y clama de pura alegría!

Este espíritu sensible —hace tiempo que percibe el cansancio en la cólera del trueno, y está seguro de que las nubes no taparán el sol, —¡no, no lo taparán!

Aúlla el viento... Retumba el trueno...

Bandadas de nubes arden como llamas azuladas sobre el abismo sin fondo del mar. El mar atrapa las flechas del relámpago y las apaga en sus profundidades. Como serpientes de fuego se retuercen en el agua los reflejos de los rayos y desaparecen en un instante.

—¡La tormenta! ¡Pronto estallará la tormenta!

Es el valiente petrel el que vuela orgulloso entre los relámpagos sobre el mar rugiente; es el profeta de la victoria el que grita:

—¡Que estalle la tormenta con aún más fuerza!
"""
```

### Usar etiquetas XML

**Prompt:**

```text
Vas a recibir dos poemas relacionados con la Torre de la Grulla Amarilla (separados mediante etiquetas XML). Primero analiza cada poema y luego indica cuál está mejor escrito, explicando por qué.

<article>El sabio de antaño partió ya sobre la grulla amarilla, y aquí solo queda vacía la Torre de la Grulla Amarilla. La grulla amarilla se fue y jamás regresará; las nubes blancas vagan vanamente durante mil años. En el río luminoso se distinguen con claridad los árboles de Hanyang, y la hierba fragante cubre exuberante el islote de los Loros. Al caer la tarde, ¿dónde está mi tierra natal? La niebla sobre las olas del río despierta la nostalgia.</article>

<article>Mi viejo amigo se despide hacia el oeste en la Torre de la Grulla Amarilla, y baja hacia Yangzhou en el tercer mes de flores y bruma. La silueta lejana de su vela solitaria se funde en el cielo azul, y solo se ve fluir el río Yangtsé hasta el horizonte.</article>
```

### Usar resumen y titular

**Prompt:**

```text
Te proporcionaré el resumen y el titular de un artículo. El titular debe dar al lector una buena idea del tema del artículo y, al mismo tiempo, resultar llamativo. Si el titular no cumple estos criterios, propón 5 titulares alternativos.

Resumen: Desde hoy (30 de julio) hasta el 1 de agosto, lluvias torrenciales extremas azotan Pekín, Tianjin, Hebei, Shandong, Henan y Shanxi. Este episodio de precipitaciones será prolongado, de amplio alcance y con grandes acumulados; hoy y mañana serán el periodo crítico, con lluvias muy intensas en varias zonas y diluvios extraordinarios de forma local. Debido a las lluvias, el calor extremo se reduce en el centro y el este, aunque el bochorno persiste en el sur y la sensación térmica en el sur de China podría alcanzar los 40 ℃.

Titular: ¡Lluvias torrenciales extremas azotan varias zonas del norte! Se esperan diluvios extraordinarios en partes de Pekín y Hebei
```

**ChatGPT:**

```text
Titulares alternativos:
1. "¡Golpe de tormenta! El norte sufre lluvias torrenciales extremas y zonas de Pekín y Hebei afrontan diluvios extraordinarios"
2. "¡Alerta meteorológica grave! Lluvias intensas persistentes en Pekín y Hebei elevan el riesgo de inundaciones"
3. "¡Aviso urgente! Varias provincias del norte reciben precipitaciones feroces que amenazan la seguridad regional"
4. "¡Llegan las crecidas! Lluvias extremas barren el norte y ponen a Pekín y Hebei bajo amenaza de diluvio"
5. "¡Alerta climática! Precipitaciones masivas llegan al norte de China con riesgo de desastre por lluvias extraordinarias"
```

> Tal vez te parezca que usar o no delimitadores apenas cambia la calidad del resultado. Sin embargo, eso solo ocurre en tareas simples: cuanto más compleja es la tarea, más importantes son los detalles claros para ChatGPT. Usar delimitadores facilita mucho que GPT entienda exactamente lo que queremos.

## Especificar los pasos necesarios para completar la tarea

En realidad, casi todas las tareas que queremos delegar a GPT constan de varios pasos; dejar esos pasos explícitos ayuda al modelo a cumplir mucho mejor el encargo.

**Prompt:**

```text
Sigue los requisitos y completa la tarea paso a paso.

1. Te daré un texto encerrado entre comillas triples ("""); descríbelo en una sola frase usando el prefijo "Resumen:".
2. Traduce el resumen del primer paso al inglés, con el prefijo "Traducción:".

"""
Sobre la llanura gris del mar, el viento amontona las nubes. Entre las nubes y el mar vuela orgulloso el petrel, semejante a un relámpago negro.

Unas veces roza la ola con el ala y otras se lanza como una flecha hacia las nubes mientras grita, —y en el grito audaz del ave, las nubes escuchan alegría.

En ese grito —¡arde el ansia de la tormenta! En ese grito, las nubes perciben la fuerza de la ira, la llama de la pasión y la certeza de la victoria.

Las gaviotas gimen antes de la tormenta, —gimen, revolotean sobre el mar y quieren ocultar en lo hondo de las aguas su miedo a la tempestad.

También los patos marinos gimen, —a esos patos marinos no les es dado disfrutar la alegría de la lucha por la vida: el retumbar del trueno ya los espanta.

El torpe pingüino esconde cobardemente su cuerpo gordo al pie de los acantilados... ¡Solo el orgulloso petrel vuela valiente y libre sobre el mar cubierto de blanca espuma!

Las nubes se vuelven cada vez más oscuras y bajan hacia la superficie del mar, mientras las olas cantan y se alzan hacia las alturas para salir al encuentro del trueno.

Retumba el trueno. Las olas claman entre espuma iracunda, compitiendo con el vendaval. Mira cómo el viento abraza con fuerza oleadas de gigantescas olas, las arroja con furia contra los riscos y destroza esas grandes masas de esmeralda en polvo y niebla.

El petrel grita y vuela, como un relámpago negro, atraviesa las nubes como una flecha y con sus alas barre la espuma de las olas.

Míralo danzar en el aire como un espíritu, —el orgulloso espíritu negro de la tormenta—, se ríe y al mismo tiempo clama... ¡Se ríe de las nubes y clama de pura alegría!

Este espíritu sensible —hace tiempo que percibe el cansancio en la cólera del trueno, y está seguro de que las nubes no taparán el sol, —¡no, no lo taparán!

Aúlla el viento... Retumba el trueno...

Bandadas de nubes arden como llamas azuladas sobre el abismo sin fondo del mar. El mar atrapa las flechas del relámpago y las apaga en sus profundidades. Como serpientes de fuego se retuercen en el agua los reflejos de los rayos y desaparecen en un instante.

—¡La tormenta! ¡Pronto estallará la tormenta!

Es el valiente petrel el que vuela orgulloso entre los relámpagos sobre el mar rugiente; es el profeta de la victoria el que grita:

—¡Que estalle la tormenta con aún más fuerza!
"""
```

**ChatGPT:**

```text
Resumen: El texto describe cómo un petrel vuela orgulloso sobre un mar inmenso y clama para recibir la tormenta inminente, mostrando valentía, anhelo y certeza en la victoria.

Traducción: Summary: The text depicts a scene of a majestic stormy sea, where a proud sea swallow soars amidst thunder and lightning, bravely welcoming the approaching storm with a sense of courage, longing, and confidence in victory.
```

## Explicar con ejemplos

A veces la respuesta que queremos no tiene un estilo fácil de definir con palabras, o bien el formato deseado es especialmente complejo. En esos casos, dar ejemplos es la mejor manera de que el modelo capte exactamente lo que buscamos.

**Prompt:**

```text
Como "Nombrador de Animales Fantásticos", pondrás nombre a animales concretos basándote en los ejemplos que te proporciono.

Ejemplos:
Animal: gato
Nombre: Agente Nocturno
Animal: perro
Nombre: Relámpago Sónico

Ponle un nombre a: caballo.
```

**ChatGPT:**

```text
Animal: caballo
Nombre: Sombra Veloz del Viento
```

## Especificar la longitud deseada de la salida

Podemos pedirle al modelo que genere contenido de una extensión determinada indicando número de palabras, frases, párrafos o puntos clave. Conviene saber que GPT tiene **poca precisión** al contar palabras o caracteres exactos, pero es bastante fiable cuando le pedimos un número concreto de párrafos o de puntos clave.

Por lo tanto, si necesitamos que la salida de GPT no supere un límite exacto de caracteres, conviene procesarla después con código, porque GPT no siempre «obedece» al pie de la letra.

### Especificar número de palabras

**Prompt:**

```text
Resume en unas 50 palabras el contenido encerrado entre comillas triples (""").

"""
Sobre la llanura gris del mar, el viento amontona las nubes. Entre las nubes y el mar vuela orgulloso el petrel, semejante a un relámpago negro.

Unas veces roza la ola con el ala y otras se lanza como una flecha hacia las nubes mientras grita, —y en el grito audaz del ave, las nubes escuchan alegría.

En ese grito —¡arde el ansia de la tormenta! En ese grito, las nubes perciben la fuerza de la ira, la llama de la pasión y la certeza de la victoria.

Las gaviotas gimen antes de la tormenta, —gimen, revolotean sobre el mar y quieren ocultar en lo hondo de las aguas su miedo a la tempestad.

También los patos marinos gimen, —a esos patos marinos no les es dado disfrutar la alegría de la lucha por la vida: el retumbar del trueno ya los espanta.

El torpe pingüino esconde cobardemente su cuerpo gordo al pie de los acantilados... ¡Solo el orgulloso petrel vuela valiente y libre sobre el mar cubierto de blanca espuma!

Las nubes se vuelven cada vez más oscuras y bajan hacia la superficie del mar, mientras las olas cantan y se alzan hacia las alturas para salir al encuentro del trueno.

Retumba el trueno. Las olas claman entre espuma iracunda, compitiendo con el vendaval. Mira cómo el viento abraza con fuerza oleadas de gigantescas olas, las arroja con furia contra los riscos y destroza esas grandes masas de esmeralda en polvo y niebla.

El petrel grita y vuela, como un relámpago negro, atraviesa las nubes como una flecha y con sus alas barre la espuma de las olas.

Míralo danzar en el aire como un espíritu, —el orgulloso espíritu negro de la tormenta—, se ríe y al mismo tiempo clama... ¡Se ríe de las nubes y clama de pura alegría!

Este espíritu sensible —hace tiempo que percibe el cansancio en la cólera del trueno, y está seguro de que las nubes no taparán el sol, —¡no, no lo taparán!

Aúlla el viento... Retumba el trueno...

Bandadas de nubes arden como llamas azuladas sobre el abismo sin fondo del mar. El mar atrapa las flechas del relámpago y las apaga en sus profundidades. Como serpientes de fuego se retuercen en el agua los reflejos de los rayos y desaparecen en un instante.

—¡La tormenta! ¡Pronto estallará la tormenta!

Es el valiente petrel el que vuela orgulloso entre los relámpagos sobre el mar rugiente; es el profeta de la victoria el que grita:

—¡Que estalle la tormenta con aún más fuerza!
"""
```

**ChatGPT:**

```text
Este texto describe el vuelo valiente y libre de un petrel en medio de una tormenta sobre el mar inmenso. El petrel atraviesa con orgullo las nubes oscuras y las olas embravecidas, lanzando gritos llenos de anhelo por la tempestad que reflejan la fuerza de la ira, la pasión y la certeza de la victoria. A diferencia de otras aves marinas atemorizadas, el petrel disfruta la alegría de la lucha. Con un lenguaje vibrante, lo retrata como un relámpago negro y el espíritu de la tormenta, convencido de que las nubes jamás podrán tapar el sol mientras recibe la tempestad inminente.
```

Como ves, el resultado supera con creces las 50 palabras, así que pedirle a GPT un recuento exacto de palabras no es lo más adecuado.

### Especificar número de párrafos

**Prompt:**

```text
Resume en dos párrafos el contenido encerrado entre comillas triples (""").

"""
Sobre la llanura gris del mar, el viento amontona las nubes. Entre las nubes y el mar vuela orgulloso el petrel, semejante a un relámpago negro.

Unas veces roza la ola con el ala y otras se lanza como una flecha hacia las nubes mientras grita, —y en el grito audaz del ave, las nubes escuchan alegría.

En ese grito —¡arde el ansia de la tormenta! En ese grito, las nubes perciben la fuerza de la ira, la llama de la pasión y la certeza de la victoria.

Las gaviotas gimen antes de la tormenta, —gimen, revolotean sobre el mar y quieren ocultar en lo hondo de las aguas su miedo a la tempestad.

También los patos marinos gimen, —a esos patos marinos no les es dado disfrutar la alegría de la lucha por la vida: el retumbar del trueno ya los espanta.

El torpe pingüino esconde cobardemente su cuerpo gordo al pie de los acantilados... ¡Solo el orgulloso petrel vuela valiente y libre sobre el mar cubierto de blanca espuma!

Las nubes se vuelven cada vez más oscuras y bajan hacia la superficie del mar, mientras las olas cantan y se alzan hacia las alturas para salir al encuentro del trueno.

Retumba el trueno. Las olas claman entre espuma iracunda, compitiendo con el vendaval. Mira cómo el viento abraza con fuerza oleadas de gigantescas olas, las arroja con furia contra los riscos y destroza esas grandes masas de esmeralda en polvo y niebla.

El petrel grita y vuela, como un relámpago negro, atraviesa las nubes como una flecha y con sus alas barre la espuma de las olas.

Míralo danzar en el aire como un espíritu, —el orgulloso espíritu negro de la tormenta—, se ríe y al mismo tiempo clama... ¡Se ríe de las nubes y clama de pura alegría!

Este espíritu sensible —hace tiempo que percibe el cansancio en la cólera del trueno, y está seguro de que las nubes no taparán el sol, —¡no, no lo taparán!

Aúlla el viento... Retumba el trueno...

Bandadas de nubes arden como llamas azuladas sobre el abismo sin fondo del mar. El mar atrapa las flechas del relámpago y las apaga en sus profundidades. Como serpientes de fuego se retuercen en el agua los reflejos de los rayos y desaparecen en un instante.

—¡La tormenta! ¡Pronto estallará la tormenta!

Es el valiente petrel el que vuela orgulloso entre los relámpagos sobre el mar rugiente; es el profeta de la victoria el que grita:

—¡Que estalle la tormenta con aún más fuerza!
"""
```

**ChatGPT:**

```text
Este texto retrata una tormenta sobre el mar inmenso y la escena de un valiente petrel volando en medio de ella. A medida que se acerca la tempestad y se acumulan las nubes oscuras, el petrel planea con orgullo entre el cielo y el agua. Mientras gaviotas, patos marinos y pingüinos gimen y temen la llegada de la tormenta, el petrel arde de anhelo y coraje, celebrando la fuerza y la victoria. Las nubes se vuelven cada vez más densas y las olas golpean con furia, pero el petrel danza entre ellas, enfrentando sin miedo el trueno y la espuma. Como orgulloso espíritu de la tormenta, se ríe de las nubes y confía en que el sol jamás podrá ser ocultado, creando una escena grandiosa e imponente que anuncia la llegada del temporal.

El pasaje destaca la valentía y la libertad del petrel, así como su deseo por la tormenta y su fe en el triunfo. En claro contraste con las demás aves marinas, encarna un espíritu altivo e indomable. Al mismo tiempo, mediante la vívida descripción de la tempestad inminente, construye una atmósfera majestuosa que resalta la grandeza y el poder de la naturaleza.
```

Cuando pedimos un número de párrafos, el modelo sí consigue respetarlo con bastante precisión.

### Especificar número de puntos clave

**Prompt:**

```text
Resume en tres puntos clave el contenido encerrado entre comillas triples (""").

"""
Sobre la llanura gris del mar, el viento amontona las nubes. Entre las nubes y el mar vuela orgulloso el petrel, semejante a un relámpago negro.

Unas veces roza la ola con el ala y otras se lanza como una flecha hacia las nubes mientras grita, —y en el grito audaz del ave, las nubes escuchan alegría.

En ese grito —¡arde el ansia de la tormenta! En ese grito, las nubes perciben la fuerza de la ira, la llama de la pasión y la certeza de la victoria.

Las gaviotas gimen antes de la tormenta, —gimen, revolotean sobre el mar y quieren ocultar en lo hondo de las aguas su miedo a la tempestad.

También los patos marinos gimen, —a esos patos marinos no les es dado disfrutar la alegría de la lucha por la vida: el retumbar del trueno ya los espanta.

El torpe pingüino esconde cobardemente su cuerpo gordo al pie de los acantilados... ¡Solo el orgulloso petrel vuela valiente y libre sobre el mar cubierto de blanca espuma!

Las nubes se vuelven cada vez más oscuras y bajan hacia la superficie del mar, mientras las olas cantan y se alzan hacia las alturas para salir al encuentro del trueno.

Retumba el trueno. Las olas claman entre espuma iracunda, compitiendo con el vendaval. Mira cómo el viento abraza con fuerza oleadas de gigantescas olas, las arroja con furia contra los riscos y destroza esas grandes masas de esmeralda en polvo y niebla.

El petrel grita y vuela, como un relámpago negro, atraviesa las nubes como una flecha y con sus alas barre la espuma de las olas.

Míralo danzar en el aire como un espíritu, —el orgulloso espíritu negro de la tormenta—, se ríe y al mismo tiempo clama... ¡Se ríe de las nubes y clama de pura alegría!

Este espíritu sensible —hace tiempo que percibe el cansancio en la cólera del trueno, y está seguro de que las nubes no taparán el sol, —¡no, no lo taparán!

Aúlla el viento... Retumba el trueno...

Bandadas de nubes arden como llamas azuladas sobre el abismo sin fondo del mar. El mar atrapa las flechas del relámpago y las apaga en sus profundidades. Como serpientes de fuego se retuercen en el agua los reflejos de los rayos y desaparecen en un instante.

—¡La tormenta! ¡Pronto estallará la tormenta!

Es el valiente petrel el que vuela orgulloso entre los relámpagos sobre el mar rugiente; es el profeta de la victoria el que grita:

—¡Que estalle la tormenta con aún más fuerza!
"""
```

**ChatGPT:**

```text
1. Descripción poética: El texto entre comillas triples ofrece una estampa poética del mar inmenso, donde el viento arremolina nubes oscuras mientras distintas aves marinas y un petrel vuelan y claman en plena tormenta.

2. Valentía y libertad: El petrel se retrata como un ser valiente y libre que grita y ríe en pleno vuelo, simbolizando el anhelo por la tormenta y la confianza en la victoria.

3. Elogio de la tormenta: Todo el pasaje respira admiración hacia la tempestad; aunque las otras aves sienten miedo y pánico, el petrel desea que la tormenta estalle con aún más fuerza, expresando respeto y exaltación ante el poder de la naturaleza.
```

También en este caso el desempeño es sobresaliente.

> ¡Felicidades por completar este capítulo! Todos los Prompts que aparecen aquí se pueden adaptar y expandir fácilmente para resolver problemas reales. Si tienes dudas o quieres intercambiar ideas con otros lectores, pásate por [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback) para compartir tus impresiones y comentarios. Esta serie se publica simultáneamente en [gptpmt.com](https://gptpmt.com); puedes seguirme en X ([@luffyliux](https://x.com/luffyliux)) o conocer [LayQ](https://layq.dev).

**Capítulo anterior:** [Probabilidad y temperatura](/tutorials/prompt-engineering/probability-temperature/)

**Capítulo siguiente:** [Plantillas y técnicas de Prompt estructurado](/tutorials/prompt-engineering/structured-prompts/)
