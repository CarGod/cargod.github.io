---
locale: "es"
title: "¿Qué son los Tokens?"
seoTitle: "¿Qué son los Tokens? Cómo tokeniza ChatGPT | Luffy Liu"
description: "A partir de pequeños ejercicios sobre cómo hablamos y completamos frases, entiende los Tokens, el algoritmo BPE, la división en UTF-8 de caracteres chinos y los Token IDS."
slug: "tokens"
contentKey: "tutorial.prompt-engineering.tokens"
translation_of: "/tutorials/prompt-engineering/tokens/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 3
media_base: "shared:prompt-engineering.tokens"
tags:
  - id: "prompt-engineering"
    label: "ingeniería de prompts"
  - id: "tokens"
    label: "Token"
draft: false
---

## ¿Qué ocurrió?

Cuando le enviamos un Prompt a ChatGPT, ¿qué ocurre exactamente? ¿Cómo genera y devuelve el resultado? ¿Por qué sus respuestas nunca son idénticas?

**Prompt:**

```text
Hello, ChatGPT.
```

**ChatGPT:**

```text
Hello! How can I assist you today?
```

Aquí es inevitable hablar de dos conceptos clave de GPT: los tokens (marcas o fichas) y la probability (probabilidad).

### ¿Cómo piensan los seres humanos?

Ahora olvídate de todo lo demás y reflexiona conmigo sobre una sola pregunta: **¿cómo hablamos las personas?**

Veamos primero un ejemplo. Aquí tienes el comienzo de una frase (3 palabras):

```text
Si de repente
```

Si ahora te pidiera que completaras esta frase hasta llegar a 8 palabras, ¿cómo lo harías?

Tómate un momento para **pensarlo**...

Después escribe tu respuesta en la pantalla o en un papel.

Supongamos que tenemos dos amigos, Zhang San y Li Si, y cada uno nos da la siguiente respuesta:

**Zhang San:**

```text
Si de repente te diera un fuerte estornudo
```

**Li Si:**

```text
Si de repente te convirtieras en un gato
```

Fíjate en que ambas respuestas cumplen exactamente mi requisito —convertir `Si de repente` en una frase de 8 palabras—, pero son completamente distintas.

¿Por qué?

Por la **aleatoriedad**. Si te fijas, cuando los humanos hablamos o escribimos seguimos un proceso de pensamiento en el que vamos avanzando palabra por palabra o fragmento por fragmento.

#### Tokens (marcas)

`Mientras / yo estaba / escribiendo / este / párrafo / , / también / iba / pensando / palabra / por palabra`

`Mientras / yo / estaba escribiendo / este párrafo / , / yo también / iba pensando / palabra por / palabra`

Escribí la misma frase dos veces sin intentar controlar deliberadamente mi mente: simplemente añadí una barra (`/`) cada vez que hacía una pausa al pensar. Y, como ves, las pausas cayeron en lugares distintos en cada intento.

Podemos considerar cada fragmento entre barras como un **token** (una marca o unidad). Cada vez que pensamos, partimos del contenido que ya existe y decidimos cuál debería ser el siguiente token. Por supuesto, eso depende de nuestra reserva de conocimientos, porque todos esos tokens salen de lo que ya sabemos: si nunca hemos visto ni oído una palabra, es imposible que se nos ocurra usarla.

Además, este proceso conlleva una gran dosis de aleatoriedad.

#### Aleatoriedad

Supongamos que le pedimos a Zhang San que vuelva a escribir la frase anterior, diciéndole que olvide lo que escribió antes y ponga lo primero que se le venga a la mente. Podría escribir:

**Zhang San:**

```text
Si de repente aparecieras aquí en este lugar
```

Zhang San dio una respuesta diferente, aunque también podría haber repetido la primera. Como no somos Zhang San, no podemos saber qué elegirá, porque el resultado es «aleatorio»: ni siquiera él sabe de antemano cuál será la respuesta.

Lo que sí es seguro es que Zhang San solo puede hablar a partir de su propia **reserva de conocimientos**; si algo no existe en su base de conocimientos, es muy probable que empiece a **«inventárselo»**.

#### El proceso humano al hablar

Entonces, ¿podríamos entenderlo en tres pasos?

1. Contar con una reserva suficiente de conocimientos, al menos dominar cierto vocabulario y estructuras de frases (en lo profundo de nuestro cerebro, esas palabras y frases se dividen en pequeños bloques o tokens listos para usarse).
2. Al ver una frase y tener que continuarla, buscar en nuestro cerebro qué token encaja mejor justo a continuación.
3. Como puede haber muchos tokens válidos, elegimos uno **«según nos dé»** en ese momento (es decir, de forma aleatoria).

Tómate una pausa aquí y piensa: ¿no funciona realmente así?

Aprovecha también para hacer los tres pequeños ejercicios siguientes, escribiéndolos en un papel o en tu pantalla.

> Anímate a practicarlos y, mientras lo haces, presta atención a cómo piensa tu cerebro.

Amplía esta frase hasta alcanzar 15 palabras (los signos de puntuación también cuentan si quieres probar con precisión):

```text
Mi pueblo natal está
```

Completa la siguiente frase:

```text
Hoy en gptpmt ...
```

Construye una oración usando la siguiente estructura:

```text
Porque ... así que ...
```

¡Estupendo! Ahora ya entiendes a la perfección el «patrón» de ChatGPT.

Sí: ChatGPT funciona exactamente así.

ChatGPT llama **tokens** (marcas) a cada uno de esos «caracteres» y «palabras» que entiende.

> Un pequeño detalle de gramática inglesa: el plural añade una «s», así que uno es token y dos son tokens.

## Cómo funciona ChatGPT por dentro

### Token

Volvamos a la frase que escribimos arriba: `Mientras / yo estaba / escribiendo / este / párrafo / , / también / iba / pensando / palabra / por palabra`

¿Cómo surgen esas pausas? ¿Por qué cortamos justo en esas palabras o fragmentos?

La respuesta es que nuestro cerebro segmenta automáticamente según el conocimiento al que hemos estado expuestos en el pasado: por ejemplo, si aprendemos una expresión hecha o un refrán, la próxima vez la decimos de corrido; en cambio, con una frase más larga solemos ir diciendo un tramo y pensando el siguiente.

GPT hace lo mismo. Todos sabemos que GPT es un modelo entrenado con enormes cantidades de datos y, como es un modelo de lenguaje, lo que le suministramos es texto. Cuando GPT recibe esos textos, igual que un ser humano, divide los párrafos y las frases en «palabras o fragmentos» independientes, que podemos entender como la unidad mínima del lenguaje.

GPT llama a esa unidad mínima token. Cualquier idioma humano tiene unidades mínimas parecidas, como las palabras en inglés o español, o los caracteres individuales en chino.

Por supuesto, GPT cuenta internamente con su propia lógica de división en tokens, porque debe procesar prácticamente todos los idiomas del mundo. Como cada idioma tiene su propio sistema de escritura, necesita un método de segmentación más avanzado y adecuado para que lo entienda una máquina, y no puede limitarse a cortar simplemente por palabra inglesa o carácter chino.

#### ¿Cómo divide ChatGPT los tokens?

Veamos la herramienta oficial de OpenAI para consultar la división de tokens: [OpenAI Tokenizer](https://platform.openai.com/tokenizer)

![División de tokens en ChatGPT - ejemplo en inglés](assets/basics_token1.png)

Introducimos una frase en inglés: `I love GPT pmt.`

Contiene la letra `I`, espacios, palabras y un punto `.`.

El resultado muestra que hay 15 caracteres en total (cada letra, espacio y `.` cuenta como 1 carácter: exactamente 15 caracteres) y 7 tokens. Además, su lógica de división resulta sorprendente: no convierte directamente cada palabra ni cada letra suelta en un token, sino que aplica un método que a primera vista parece muy complejo.

Hay tokens de una sola letra como `I`, tokens que llevan un espacio delante como ` love`, otros de una sola letra con espacio previo como ` G`, combinaciones de dos letras como `PT` y también el punto `.` por separado.

¿Por qué ocurre esto?

Si quisiéramos profundizar en el fundamento técnico necesitaríamos un espacio muy largo, y para quienes no tienen base en algoritmos tampoco sería sencillo de digerir.

**Solo a modo de referencia, no pasa nada si no lo entiendes del todo:**

```text
GPT utiliza un algoritmo llamado Byte Pair Encoding (BPE) para dividir el texto en tokens, separando los caracteres o combinaciones de caracteres más frecuentes como tokens independientes.

Conviene tener en cuenta que BPE no corta estrictamente por caracteres individuales, sino que realiza una segmentación por subpalabras basada en la frecuencia. Construye su vocabulario fusionando repetidamente los caracteres o combinaciones de caracteres que aparecen más a menudo. Durante este proceso, los caracteres pueden agruparse en unidades más grandes para representar mejor palabras y frases complejas.
```

Dicho de manera sencilla: GPT, igual que las personas, divide el texto que lee en unidades mínimas según su frecuencia de aparición; cada unidad mínima es un token, y el algoritmo encargado de esa división es BPE.

Si te pica la curiosidad, puedes leer el artículo de Wikipedia: [Byte pair encoding](https://en.wikipedia.org/wiki/Byte_pair_encoding)

¡Enhorabuena! Ya comprendes el principio más esencial de GPT.

Pero...

#### Un ChatGPT «fuera de su terreno»

No cantes victoria todavía, porque nos topamos con un problema un poco más enrevesado: ¿cómo procesa el chino?

Seguramente pensarás: «Qué fácil, lo dividirá carácter por carácter o palabra por palabra».

¿Seguro que es así?

Piensa en cómo antes la palabra `GPT` quedó partida en dos mitades, `G` y `PT`. Pero ¿cómo vas a partir por la mitad un carácter chino?

Y si de verdad lo partieras en dos, ¿seguiríamos siendo capaces de reconocerlo? Por ejemplo, el carácter `爱` (amor).

Probemos traduciendo directamente `I love GPT pmt.` al chino (`我爱 GPT pmt。`) y dejemos que ChatGPT lo divida en tokens a ver qué pasa:

![División de tokens en ChatGPT - ejemplo en chino](assets/basics_token2.png)

El resultado muestra 11 caracteres: cada carácter chino, letra, espacio y signo de puntuación cuenta como un carácter; exactamente 11.

En cambio, hay 10 tokens. Pero ¿por qué debajo aparecen unos rombos con un signo de interrogación que no se entienden?

¿Recuerdas la broma de antes sobre «partir un carácter chino por la mitad»? Pues GPT realmente «partió» los caracteres chinos.

Puede parecer increíble: un carácter chino en sí no se puede cortar físicamente en dos, pero si lo conviertes a otra representación, como la codificación UTF-8, entonces sí se puede «partir».

Lo siguiente es solo a título informativo:

> El siguiente contenido proviene de ChatGPT:
>
> Para entender cómo se comportan los caracteres chinos en la tokenización BPE, primero conviene conocer unas nociones básicas de codificación. En las computadoras, los caracteres chinos suelen usar Unicode y se almacenan mediante la codificación UTF-8. UTF-8 es una codificación de longitud variable, es decir, distintos caracteres pueden necesitar distinta cantidad de bytes. Para los caracteres ASCII habituales, UTF-8 emplea 1 byte; para ciertas letras latinas especiales puede requerir 2 bytes; y para la gran mayoría de los caracteres chinos necesita 3 bytes.
>
> Supongamos que tenemos el carácter chino «家» (hogar), cuya codificación UTF-8 es `E5 AE B6`, es decir, 3 bytes. Cuando aplicamos BPE a este carácter, si «家» no existe como unidad completa en el vocabulario de BPE pero sí existen fragmentos de esos 3 bytes, entonces «家» puede dividirse en varias partes. Por ejemplo, puede quedar en dos tokens: el primero correspondiente a los dos primeros bytes `E5 AE` y el segundo al último byte `B6`. Por eso un carácter chino puede mostrarse como «caracteres ilegibles» durante la tokenización BPE.
>
> En realidad, durante el entrenamiento de GPT-2 y GPT-3, el vocabulario se construyó ejecutando BPE sobre enormes volúmenes de texto en muchos idiomas, incluido el chino. Por ello, muchos caracteres chinos comunes sí están en el vocabulario y evitan partirse en varios bytes; sin embargo, los caracteres menos frecuentes en los datos de entrenamiento pueden seguir dividiéndose.
>
> En resumen, un carácter chino puede dividirse en la tokenización BPE por dos motivos:
>
> 1. El carácter no existe como unidad completa en el vocabulario;
> 2. Su codificación UTF-8 puede descomponerse en varias piezas que sí están presentes en el vocabulario. Esto puede hacer que un carácter chino aparezca como una secuencia de tokens difícil de leer a simple vista, pero para el modelo esos tokens siguen teniendo pleno sentido porque pueden reconstruirse de vuelta al carácter original.
>
> Lectura complementaria: [Codificación UTF-8](https://zh.wikipedia.org/wiki/UTF-8)

En pocas palabras: los caracteres chinos quedan «partidos», y además no siempre en el mismo número de trozos.

El carácter «我» (yo) se divide en 2 tokens:

![El carácter «我» dividido en 2 tokens](assets/basics_token3.png)

El carácter «爱» (amor) se divide en 3 tokens:

![El carácter «爱» dividido en 3 tokens](assets/basics_token4.png)

> No es difícil notar que, para expresar exactamente la misma idea, el inglés usa 7 tokens y el chino 10 tokens; escribir en chino consume más tokens (volveremos sobre este punto más adelante).

### Token IDS

También vale la pena destacar que, una vez divididos los tokens, ChatGPT asigna a cada uno un **código numérico** único, como un documento de identidad: con ese número se puede localizar exactamente el token correspondiente.

Veamos cuál es el ID de cada token en **我爱 GPT pmt。**:

![Token IDS de «我爱 GPT pmt。»](assets/basics_token5.png)

Vemos 10 códigos numéricos en total; según lo que acabamos de entender, `22755, 239` deberían corresponder justamente a «我»:

![Token IDS correspondientes al carácter «我»](assets/basics_token6.png)

¡Efectivamente!

¡Enhorabuena! Ahora dominas de verdad los conceptos más fundamentales de GPT: Tokens y Token IDS. Ya entiendes cómo trabaja GPT entre bastidores, algo clave para todo lo que veremos en el resto del curso.

> ¡Felicidades por completar este capítulo! Te invito a compartir tus notas de aprendizaje y comentarios en [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback). Esta serie se publica simultáneamente en [gptpmt.com](https://gptpmt.com); puedes seguirme en X ([@luffyliux](https://x.com/luffyliux)) o conocer [LayQ](https://layq.dev).

**Capítulo anterior:** [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)

**Capítulo siguiente:** [Probabilidad y temperatura](/tutorials/prompt-engineering/probability-temperature/)
