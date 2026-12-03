---
locale: "es"
title: "Probabilidad y temperatura"
seoTitle: "Probabilidad y temperatura en ChatGPT | Luffy Liu"
description: "A través de 3500^20, la predicción paso a paso de I love y dos experimentos con El Principito, entiende cómo un modelo de lenguaje genera frases por muestreo probabilístico y qué hace el parámetro temperature."
slug: "probability-temperature"
contentKey: "tutorial.prompt-engineering.probability-temperature"
translation_of: "/tutorials/prompt-engineering/probability-temperature/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 4
media_base: "shared:prompt-engineering.probability-temperature"
tags:
  - id: "prompt-engineering"
    label: "ingeniería de prompts"
  - id: "model-sampling"
    label: "muestreo del modelo"
draft: false
---

## Un breve repaso

En la lección anterior hablamos de los Tokens y los Token IDS de ChatGPT. Igual que cuando éramos pequeños y aprendíamos a hablar, los maestros siempre empezaban por los caracteres y las palabras más básicas; solo cuando acumulábamos suficientes palabras podíamos aprender a combinarlas para formar oraciones.

Durante su entrenamiento, ChatGPT utiliza el algoritmo BPE para dividir grandes volúmenes de texto en «caracteres y palabras (tokens)» básicos, y a cada uno de ellos le asigna un ID único.

Si sientes que algo todavía no te queda claro, puedes volver atrás y repasar el [capítulo anterior](/tutorials/prompt-engineering/tokens/).

## ¿Cómo se construye una frase?

Ahora ChatGPT ya dispone de suficientes tokens, pero ¿cómo los ensambla para formar frases?

Piensa en cómo hablamos las personas. Cuando quiero expresar que me gusta algo, digo:

**Luffy:**

```text
Me gusta gptpmt
```

Todo esto parece sumamente sencillo y natural, pero para una computadora es increíblemente complejo. Tomando el chino como ejemplo, existen unos 3500 caracteres de uso común: combinarlos de dos en dos ya produce 3500^2 (12,25 millones) de combinaciones; incluso escribir una frase corta de solo 20 caracteres genera 3500^20 combinaciones posibles, un número que se ve más o menos así:

**Resultado de calcular 3500 elevado a 20:**

```text
76095835015880585670471191406250000000000000000000000000000000000000000
```

Y eso es solo para una frase de 20 caracteres. Si hablamos de un párrafo de unos cientos de caracteres o de un artículo de varios miles, el resultado es todavía más vertiginoso: una cifra astronómica, mayor que el número de granos de arena en toda la Tierra.

Es absolutamente imposible que una computadora memorice y comprenda cada frase o cada expresión una por una. Entonces, ¿cómo conseguimos que una computadora responda correctamente a nuestras preguntas?

Este problema trajo de cabeza a la gente durante muchísimo tiempo, pero GPT emplea un método tan ingenioso como sencillo.

¿Recuerdas lo que dijimos en la lección anterior: que los seres humanos hablamos carácter a carácter y palabra a palabra?

Después de dividir enormes cantidades de texto en tokens mediante el algoritmo BPE, ChatGPT entrena su modelo para aprender la probabilidad de aparición de cada token en distintos contextos. Cuando le enviamos una frase a ChatGPT, consulta su propio modelo y se pregunta: ¿cuál debería ser el siguiente token de esta frase?

Por ejemplo:

**Prompt:**

```text
I love
```

Internamente, ChatGPT toma `I love`, consulta su modelo y obtiene una lista de tokens candidatos. Como está en inglés, lo que obtenemos coincide justo con palabras en inglés:

**Próximo token candidato para `I love`:**

```text
"you" - probabilidad aprox. 0.15
"it" - probabilidad aprox. 0.08
"him" - probabilidad aprox. 0.06
"her" - probabilidad aprox. 0.05
"this" - probabilidad aprox. 0.04
```

ChatGPT selecciona un token al azar; supongamos que elige `you`. La frase se convierte en `I love you`. A continuación, ChatGPT vuelve a enviar `I love you` a su modelo y obtiene otra lista de tokens:

**Próximo token candidato para `I love you`:**

```text
"too" - probabilidad aprox. 0.20
"so" - probabilidad aprox. 0.10
"more" - probabilidad aprox. 0.08
"very" - probabilidad aprox. 0.06
"always" - probabilidad aprox. 0.05
```

Supongamos que elige `too` y continúa:

**Próximo token candidato para `I love you too`:**

```text
"." - probabilidad aprox. 0.40
"!" - probabilidad aprox. 0.10
"," - probabilidad aprox. 0.08
"?" - probabilidad aprox. 0.05
"..." - probabilidad aprox. 0.04
```

Supongamos que elige `.` y sigue:

**Próximo token candidato para `I love you too.`:**

```text
"<eos>" - token especial que indica el final de la frase, probabilidad aprox. 0.80
"!" - probabilidad aprox. 0.05
"?" - probabilidad aprox. 0.04
"," - probabilidad aprox. 0.03
"..." - probabilidad aprox. 0.02
```

Si elige `<eos>`, ChatGPT nos devuelve finalmente la respuesta: `I love you too.`

Todo este proceso constituye el mecanismo interno de emparejamiento de ChatGPT: sin importar qué Prompt le enviemos, ChatGPT siempre avanza token a token hasta devolvernos un texto completo.

**Proceso interno de ChatGPT:**

```text
I love
I love you
I love you too
I love you too.
<eos>
```

Nosotros no vemos ese proceso interno y al final solo vemos que imprime `I love you too.`, pero es muy importante tener claro que así es como funciona por dentro.

## Temperatura (temperature)

Una conjetura interesante: ¿elige ChatGPT siempre el token con la probabilidad más alta?

Probémoslo.

**Prompt:**

```text
Había una vez un principito
```

**ChatGPT:**

```text
Había una vez un principito que vivía en un planeta lejano. Su planeta era muy pequeño y en él solo había una rosa y un volcán.

El principito mimaba muchísimo a su rosa, y la flor también mostraba ante él un carácter orgulloso y caprichoso. Sin embargo, el principito se sentía solo y anhelaba explorar un mundo más amplio, así que abandonó su planeta.

Emprendió un viaje de aventuras durante el cual conoció a todo tipo de seres peculiares e interesantes, entre ellos un zorro y un bondadoso aviador. Al convivir con ellos, el principito aprendió valiosas lecciones sobre la amistad, el amor y la responsabilidad.

En su travesía llegó a la Tierra, donde encontró a distintos tipos de seres humanos, como un rey megalómano, un hombre de negocios codicioso y un individuo sediento de poder. Aquellas experiencias dejaron al principito desconcertado y entristecido ante el comportamiento humano.

Finalmente, el principito comprendió el verdadero valor y sentido de la vida, y deseó regresar a su planeta para reencontrarse con su rosa. Se dio cuenta de que lo verdaderamente importante no son los bienes materiales externos, sino la pureza del corazón y los sentimientos sinceros.

La historia del principito transmite, a modo de fábula, temas como el crecimiento, la naturaleza humana y el amor. Nos recuerda que debemos escuchar la voz interior, valorar los afectos sinceros y no olvidar nuestro verdadero propósito mientras perseguimos riquezas materiales. Esta historia sigue siendo muy querida hasta hoy y ofrece a los lectores numerosas reflexiones sobre la vida y la condición humana.
```

![Primera continuación de ChatGPT para «Había una vez un principito»](assets/basics_probability1.png)

Vemos que ChatGPT generó un texto bastante largo. ¿Qué pasará si volvemos a enviarle exactamente el mismo Prompt?

Para asegurarnos de que la prueba no se vea influida por los datos de la conversación anterior, debemos abrir una ventana de chat **nueva** en ChatGPT.

**Prompt:**

```text
Había una vez un principito
```

**ChatGPT:**

```text
Había una vez un principito que provenía de un planeta lejano. Su planeta era diminuto y en él solo había una rosa y algunos animalillos peculiares que le hacían compañía.

El principito se cansó de su planeta y deseaba vivir aventuras y nuevas experiencias. Así que decidió dejar su hogar para explorar los misterios del universo.

Recorrió planeta tras planeta desconocido y se topó con toda clase de personas y situaciones. Conoció a un rey arrogante y vanidoso, a un hombre de negocios ambicioso, a un geógrafo engreído y también a un bebedor.

Sin embargo, lo que el principito más atesoró fue un zorro al que conoció en un asteroide. Se hicieron amigos y aprendió de él una profunda sabiduría vital. El zorro le dijo al principito que solo con el corazón se puede ver lo verdaderamente importante, y que únicamente cuando estableces un vínculo afectivo profundo con alguien esa persona se vuelve única en el mundo.

En la Tierra, el principito también conoció a un aviador con quien entabló una gran amistad. El aviador lo ayudó a reparar su nave y compartió con él muchas historias y reflexiones sobre la humanidad.

Finalmente, el principito decidió volver a su planeta para reunirse de nuevo con su única rosa. Comprendió que, para él, el hogar y la amistad eran lo más valioso.

La historia del principito nos enseña a valorar a las personas y las cosas que nos rodean, y a disfrutar con el corazón de la belleza de la vida en lugar de perseguir ambiciones interminables y bienes materiales. Sus aventuras lo hicieron crecer y nos invitan a reflexionar sobre el sentido y el valor de la existencia humana.
```

![Segunda continuación de ChatGPT para «Había una vez un principito»](assets/basics_probability2.png)

Observamos que, aunque las dos respuestas se parecen un poco al principio, enseguida empiezan a divergir. Si ChatGPT eligiera siempre por defecto el token de mayor probabilidad, lo lógico sería que cada vez obtuviéramos exactamente el mismo resultado.

Por tanto, solo hay una posibilidad: ChatGPT no escoge siempre de forma fija el token más probable, sino que realiza un muestreo aleatorio ponderado según las probabilidades.

También podemos confirmar este punto en la documentación oficial de OpenAI:

### ¿Por qué las salidas del modelo no son consistentes?

![Documentación oficial de OpenAI: por qué las salidas del modelo no son consistentes](assets/basics_probability3.png)

En la documentación aparece un parámetro muy interesante: `temperature`, que traducido literalmente al español significa «temperatura».

[Documentación oficial: Why are model outputs inconsistent? (migrado a Text generation)](https://platform.openai.com/docs/guides/text)

### ¿Para qué sirve la temperatura?

![Documentación oficial de OpenAI: cómo influye el parámetro temperature en la salida](assets/basics_probability4.png)

[Documentación oficial: Understanding tokens and probabilities (migrado a la referencia de Chat API)](https://platform.openai.com/docs/api-reference/chat/create)

No es difícil deducir que `temperature` sirve para controlar la diversidad del resultado: cuanto más alta es `temperature`, mayor es la diversidad; cuanto más baja, menor es la diversidad.

Cuando queremos que ChatGPT nos entregue siempre el resultado más ajustado posible, podemos fijar `temperature` en 0: así obtendremos con mucha probabilidad el resultado más probable, y al enviar el mismo Prompt varias veces las respuestas serán casi siempre iguales.

En cambio, si queremos que ChatGPT produzca contenido más variado —por ejemplo, para redacción publicitaria o materiales creativos—, podemos configurar `temperature` en 0.7 o 0.8 para lograr una mayor creatividad.

### ¿Cómo se ajusta la temperatura?

El rango de `temperature` es **0~2**. Por lo general se recomienda dejarla en 0.7; cuando `temperature` supera 1, los resultados se vuelven extremadamente aleatorios y casi inutilizables.

Si utilizamos la versión web de ChatGPT, esta emplea por defecto una configuración de temperatura orientada a la creatividad (el valor exacto no es público), por lo que el chat web de ChatGPT resulta bastante creativo. Lamentablemente, desde la web no podemos modificar ese valor: `temperature` es un parámetro disponible al llamar a la API de OpenAI, donde sí podemos pasar un número concreto.

Si no eres desarrollador, **no te preocupes**: comprender este principio te ayudará a sacar mucho mejor partido a ChatGPT para resolver todo tipo de problemas. Y si eres desarrollador y ya trabajas con la API de OpenAI, prueba a ajustar `temperature`; puede que mejore notablemente tus resultados.

> ¡Felicidades por completar este capítulo! Te invito a compartir tus notas de aprendizaje y comentarios en [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback). Esta serie se publica simultáneamente en [gptpmt.com](https://gptpmt.com); puedes seguirme en X ([@luffyliux](https://x.com/luffyliux)) o conocer [LayQ](https://layq.dev).

**Capítulo anterior:** [¿Qué son los Tokens?](/tutorials/prompt-engineering/tokens/)

**Capítulo siguiente:** [Seis técnicas para obtener salidas de calidad](/tutorials/prompt-engineering/clear-instructions/)
