---
locale: "es"
title: "Prompt de cadena de pensamiento: mejorar la precisión de la IA pensando paso a paso"
seoTitle: "Chain of Thought (CoT): IA paso a paso | Luffy Liu"
description: "Con los ejemplos de Kobe Bryant y Michael Jordan y el clásico problema de «tres personas en tres días beben tres cubos de agua», domina el prompting de cadena de pensamiento (CoT) y separa el razonamiento de la respuesta final con <thinking> y <answer>."
slug: "complex-tasks"
contentKey: "tutorial.prompt-engineering.complex-tasks"
translation_of: "/tutorials/prompt-engineering/complex-tasks/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 9
media_base: "shared:prompt-engineering.complex-tasks"
tags:
  - id: "prompt-engineering"
    label: "ingeniería de prompts"
  - id: "task-decomposition"
    label: "descomposición de tareas"
draft: false
---

## Haz que la IA piense

Cuando nos enfrentamos a un problema o una tarea compleja y, por mucho que ajustemos el `Prompt`, no logramos buenos resultados, podemos pedirle a la IA que piense paso a paso antes de dar su respuesta. Por lo general, este enfoque mejora de forma notable la precisión de la IA.

Esta técnica se conoce como **prompting de cadena de pensamiento (Chain of Thought, CoT)**.

## ¿Por qué necesitamos que la IA piense?

Imagina que alguien te pide de repente que resuelvas o respondas un problema complejo: si te lanzas a actuar o sueltas la respuesta sin pensar ni un segundo, ¿qué tal crees que saldrá? Lo más probable es que te equivoques.

En cambio, si te detienes a pensar un poco antes de responder, normalmente lo harás mucho mejor.

Esa misma estrategia funciona igual de bien con los grandes modelos de IA.

> Ten en cuenta algo muy importante: para que la IA «piense» de verdad, tiene que escribir su proceso de pensamiento en la salida; pedirle que piense sin mostrar su razonamiento equivale a no pensar en absoluto.

## Prompting de cadena de pensamiento (CoT)

### ¿Cómo lograr que piense paso a paso?

La forma más sencilla consiste en añadir a nuestro Prompt la frase «**piensa paso a paso**». Por ejemplo:

**Prompt:**

```text
¿Kobe Bryant y Michael Jordan provienen del mismo país? Por favor, piensa paso a paso.
```

**ChatGPT:**

```text
Kobe Bryant proviene de Estados Unidos, ya que nació en Filadelfia, Pensilvania, y Michael Jordan también es estadounidense, nacido en Brooklyn, Nueva York. Por lo tanto, Kobe Bryant y Michael Jordan provienen del mismo país, es decir, Estados Unidos. Ambos son dos jugadores de baloncesto de gran prestigio con una influencia imborrable en la historia de este deporte.
```

### Un problema más complejo

**Prompt:**

```text
Si tres personas beben tres cubos de agua en tres días, ¿cuántos cubos de agua beberán nueve personas en nueve días? Por favor, da directamente tu respuesta.
```

Como la mayoría de las IA suelen incorporar técnicas de cadena de pensamiento en sus Prompts de sistema por defecto ante este tipo de acertijos, para demostrar mejor el efecto de CoT le impedimos pensar en este Prompt y le pedimos que dé directamente la respuesta.

Al final, la IA responde: 9 cubos de agua, lo cual es claramente incorrecto.

> Para problemas de razonamiento complejos como este, a modelos como GPT-3.5 les cuesta mucho acertar por sí solos: no basta con decirles que analicen paso a paso, sino que también conviene darles cierta **guía** en los puntos clave. Es igual que cuando trabajamos con un becario muy capaz que sabe hacer de todo, pero se atasca con un problema complejo y, aunque le pidas que lo piense un rato, sigue sin dar con la tecla; en cuanto le ofreces un poco de orientación, es capaz de resolverlo sin problema.

Modifiquemos nuestro Prompt:

**Prompt:**

```text
Si tres personas beben tres cubos de agua en tres días, ¿cuántos cubos de agua beberán nueve personas en nueve días?

Por favor, piensa primero, analiza paso a paso y finalmente da la respuesta correcta:

1. Primero calcula cuánta agua beben tres personas en un día
2. Calcula cuánta agua bebe una persona en un día
3. Combina los resultados de 1 y 2 para calcular cuánta agua necesitan nueve personas en nueve días
```

Así, incluso un modelo menos potente como GPT-3.5 logra llegar a la respuesta correcta (27 cubos de agua).

![Si tres personas beben tres cubos de agua en tres días, ¿cuántos cubos beberán nueve personas en nueve días?](assets/drink_result.png)

## Gestionar mejor el proceso de pensamiento

Para separar con mayor facilidad el razonamiento paso a paso de la respuesta final, podemos utilizar etiquetas XML como `<thinking>` y `<answer>`. En el Prompt le indicamos a la IA que coloque su proceso de razonamiento dentro de `<thinking>` y su respuesta definitiva dentro de `<answer>`.

Aquí tienes un ejemplo de Prompt que aplica este método:

**Prompt:**

```text
[El resto del Prompt] Antes de responder a la pregunta, piensa paso a paso dentro de las etiquetas <thinking></thinking>. Luego, ofrece tu respuesta final dentro de las etiquetas <answer></answer>.
```

El formato de salida de la IA tendrá un aspecto parecido a este:

**ChatGPT:**

```text
<thinking>
[Razonamiento paso a paso sobre el problema]
</thinking>

<answer>[Respuesta final]</answer>
```

De este modo, si más adelante lo necesitamos, podemos usar código para extraer fácilmente el contenido dentro de `<answer></answer>` y ocultar el proceso de `<thinking></thinking>` al usuario final o a otras personas.

> Esta serie se publica simultáneamente en [gptpmt.com](https://gptpmt.com). Te invito a compartir tus notas de aprendizaje y comentarios en [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback), seguirme en X ([@luffyliux](https://x.com/luffyliux)) y conocer [LayQ](https://layq.dev).

**Capítulo anterior:** [Aprovechar bien las etiquetas XML](/tutorials/prompt-engineering/xml-delimiters/)

**Volver a la introducción:** [¿Qué es Prompt Engineering?](/tutorials/prompt-engineering/)
