---
locale: "es"
title: "¿Qué es Prompt Engineering?"
seoTitle: "¿Qué es Prompt Engineering? Guía inicial | Luffy Liu"
description: "A partir del ejemplo de la lámpara de Aladino y los dólares zimbabuenses, descubre qué es Prompt Engineering (ingeniería de prompts), la era de la programación en lenguaje natural y los accesos oficiales a los principales modelos de lenguaje."
slug: "prompt-engineering"
contentKey: "tutorial.prompt-engineering"
translation_of: "/tutorials/prompt-engineering/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 1
media_base: "shared:prompt-engineering"
tags:
  - id: "prompt-engineering"
    label: "ingeniería de prompts"
  - id: "ai-basics"
    label: "introducción a la IA"
draft: false
---

Prompt Engineering (ingeniería de prompts) se refiere al proceso de escribir Prompts (indicaciones o instrucciones) **eficientes y precisos** cuando utilizamos modelos de lenguaje de gran tamaño.

Dicho así puede sonar algo abstracto, así que pongamos un ejemplo:

Imagina que ahora mismo tienes la lámpara de Aladino y el genio te concede tres deseos. Lo primero que haríamos sería **pensar** cómo conseguir que el resultado del deseo sea el mejor posible y asegurarnos de que el genio lo **entienda**. Hay que evitar que nuestra intención original sea pedirle que nos convierta en la persona más rica del mundo y que, por no haber formulado bien el deseo, el genio nos **malinterprete** y nos convierta en la persona más pobre del planeta.

O imagina que lo que realmente queremos es que el genio nos dé **un billón de dólares estadounidenses**, pero solo le decimos: `Por favor, dame un billón`. Es muy probable que el genio elija una moneda **al azar** y termine dándonos **dólares zimbabuenses**. Evidentemente, ese no es el resultado que queríamos.

> Según [Wikipedia](https://zh.wikipedia.org/zh-hans/%E6%B4%A5%E5%B7%B4%E5%B8%83%E9%9F%8B%E5%85%83#%E7%AC%AC%E4%B8%89%E4%BB%A3), un billón de dólares zimbabuenses de tercera generación equivalía a un dólar estadounidense.

No es difícil ver que el deseo que pedimos al genio es el Prompt, y que ese deseo se cumpla tal como esperamos depende de lo bueno que sea nuestro Prompt. Así nació una nueva disciplina, Prompt Engineering (ingeniería de prompts), dedicada a estudiar cómo escribir mejores Prompts, y de ella surgió también un nuevo puesto de trabajo: Prompt Engineer (ingeniero de prompts).

Con el ejemplo anterior queda muy claro: el genio = modelo de lenguaje de gran tamaño (hay muchos modelos de lenguaje, pero en este tutorial usaremos ChatGPT como representante), y el deseo pedido = el contenido que enviamos a ChatGPT = Prompt. Que ChatGPT logre cumplir bien nuestra tarea depende, al final, de la calidad del Prompt.

## La era de la programación en lenguaje natural

Si buscas la palabra clave **Prompt** en los portales de empleo, verás un montón de ofertas, y además con salarios bastante altos.

![Ofertas de empleo relacionadas con Prompt Engineer en Boss Zhipin](assets/boss-prompt-1.png)

Tomemos como ejemplo una de ellas, con un salario de 40k-60k: al entrar a revisar los requisitos concretos del puesto, descubrimos que en realidad no son tan exigentes; lo fundamental es saber escribir mejores Prompts. Con solo completar este tutorial, cualquier persona puede lograrlo.

![Requisitos concretos de una oferta de Prompt Engineer en Boss Zhipin](assets/boss-prompt-2.png)

La IA todavía está en una etapa temprana de desarrollo, pero la esencia de cómo la IA mejora la productividad sigue siendo entrada + salida, y el contenido de entrada es justamente nuestro Prompt. Antes, si queríamos lograr ciertas cosas, teníamos que depender de lenguajes de programación como Python o Java. Esos lenguajes ya de por sí tienen una barrera de entrada elevada para aprenderlos y, además, requieren mucha experiencia para resolver problemas concretos. En cambio, un Prompt Engineer no tiene en absoluto esos obstáculos, porque los Prompts que introducimos en la IA están escritos en lenguaje humano: chino, inglés, japonés, español, etc. Por eso, al Prompt Engineer también se le puede llamar **programador en lenguaje natural**.

A medida que avance la era de la IA, el Prompt Engineer se convertirá sin duda en algo habitual e irá sustituyendo gradualmente a los programadores junior tradicionales (quienes escriben programas con lenguajes de programación). Igual que hoy en día ya nadie utiliza la **programación con cinta perforada en binario** (era demasiado ineficiente), puede que en el futuro tampoco nadie programe en Python o Java, y que en su lugar reine la programación en lenguaje natural.

> El siguiente contenido proviene de ChatGPT:
>
> La programación en binario con cinta perforada es una antigua forma de programar computadoras que utilizaba un medio llamado «cinta de papel» para representar las instrucciones del programa. Cada posición de la cinta podía estar perforada o sin perforar, y cada una de esas posiciones representaba un bit binario (0 o 1). Al perforar la cinta de papel se codificaban las instrucciones y los datos del programa.
>
> En la programación binaria con cinta perforada, los programadores tenían que perforar manualmente la cinta para representar las instrucciones. La posición y el patrón de las perforaciones determinaban las distintas instrucciones y operaciones. Por ejemplo, una serie de perforaciones podía representar cargar datos, ejecutar operaciones aritméticas o realizar saltos condicionales.
>
> Una vez codificada la cinta del programa, podía cargarse en una lectora de cinta o en una computadora para ejecutarla. La máquina leía los patrones de perforación y ejecutaba las operaciones correspondientes. Esta forma de programar era de muy bajo nivel, exigía un profundo conocimiento de los detalles del hardware y resultaba muy propensa a errores.
>
> Sin embargo, la programación binaria con cinta perforada ha quedado obsoleta en la informática moderna. Las computadoras actuales suelen programarse con lenguajes de alto nivel y ensamblador, que ofrecen un mayor nivel de abstracción y una forma mucho más cómoda de trabajar. Además, las computadoras modernas utilizan memoria electrónica en lugar de cintas de papel para almacenar y ejecutar programas.

## ¿Cómo convertirse en Prompt Engineer?

Como decíamos antes, convertirte en ingeniero de prompts no requiere conocimientos previos especiales: mientras domines cualquier idioma humano y tengas cierta creatividad, podrás convertirte en un excelente Prompt Engineer gracias a este tutorial.

Quizá eso te genere alguna duda, pero piensa en la calculadora: su aparición permitió que las personas obtuvieran resultados rápidos y precisos aunque no entendieran el fundamento ni la demostración de una fórmula matemática. Del mismo modo, la aparición de la IA permite que las personas realicen todo tipo de tareas complejas con ayuda de la IA aunque no dominen los conocimientos de una disciplina concreta o no sepan nada de programación.

El desarrollo y la popularización de la IA irán reduciendo las barreras del conocimiento y dependerán cada vez más de la creatividad y la imaginación humanas, algo de lo que la IA carece. Eso no significa que los seres humanos ya no necesiten aprender: acumular conocimientos ricos y diversos nos ayuda precisamente a ser más creativos e imaginativos.

Como dijo una vez Albert Einstein: formular un problema suele ser más importante que resolverlo.

Esto demuestra que la imaginación importa más que el conocimiento, porque el conocimiento es la suma de lo que la civilización humana ha acumulado en el pasado —por inmenso que sea, siempre es finito—, mientras que la imaginación es infinita. En el futuro, cada persona y cada empresa debería liberarse de las tareas y formas de trabajo repetitivas, rígidas, tediosas e ineficientes del pasado, y aprovechar mejor herramientas de IA como ChatGPT. Si desplegamos al máximo la creatividad y la imaginación humanas, las personas daremos las instrucciones adecuadas y la IA se encargará del trabajo correspondiente, logrando así un salto exponencial en productividad.

## ¿La IA nos volverá más tontos?

La respuesta es: no.

Al contrario, la IA solo hará a los humanos más inteligentes y más creativos. Porque ya no tendremos que hacer ese trabajo mecánico y repetitivo, sino únicamente pensar qué queremos hacer y cómo lograr que la IA trabaje mejor para nosotros.

Igual que la calculadora permitió que los humanos dejaran de concentrarse en cálculos ya resueltos y utilizaran esa herramienta para deducir fórmulas más avanzadas mucho más rápido, no nos hizo perder la capacidad de calcular, sino que impulsó nuevos avances constantes en las matemáticas.

Si te interesa el tema, puedes echar un vistazo a este artículo: [The big idea: will AI make us stupid?](https://www.theguardian.com/books/2023/jun/19/the-big-idea-will-ai-make-us-stupid)

## ¿Qué necesito preparar?

Además de una computadora o un teléfono móvil, este curso utiliza principalmente [ChatGPT](https://chatgpt.com) para las explicaciones y demostraciones. Por supuesto, los métodos del curso funcionan igual de bien con otros modelos de lenguaje de gran tamaño, así que puedes entrar directamente en la web oficial de cualquiera de los siguientes modelos para practicar:

Principales modelos de lenguaje internacionales:

- [ChatGPT](https://chatgpt.com)
- [Gemini](https://gemini.google.com)
- [Claude](https://claude.ai)

También puedes utilizar excelentes modelos de lenguaje chinos; todo lo que aprendas en este curso es igualmente aplicable en ellos:

- [Qwen (Qianwen)](https://www.qianwen.com/)
- [Doubao](https://www.doubao.com/)
- [DeepSeek](https://chat.deepseek.com/)
- [Hunyuan](https://hunyuan.tencent.com/)
- [Kimi](https://www.kimi.com/)
- [ERNIE Bot (Wenxin Yiyan)](https://yiyan.baidu.com/)

> ¡Ahora emprendamos juntos el camino de aprendizaje como **Prompt Engineer** y abramos la puerta a tu futuro! Te invito a compartir tus impresiones de aprendizaje y comentarios en [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback).

## Índice de la serie

1. **Introducción: ¿Qué es Prompt Engineering?**
2. [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)
3. [¿Qué son los Tokens?](/tutorials/prompt-engineering/tokens/)
4. [Probabilidad y temperatura](/tutorials/prompt-engineering/probability-temperature/)
5. [Seis técnicas para obtener salidas de calidad](/tutorials/prompt-engineering/clear-instructions/)
6. [Plantillas y técnicas de Prompt estructurado](/tutorials/prompt-engineering/structured-prompts/)
7. [Cómo hacer que GPT genere datos JSON](/tutorials/prompt-engineering/json-output/)
8. [Aprovechar bien las etiquetas XML](/tutorials/prompt-engineering/xml-delimiters/)
9. [Prompt de cadena de pensamiento: mejorar la precisión de la IA pensando paso a paso](/tutorials/prompt-engineering/complex-tasks/)

> **Para seguir conversando:** esta serie se publica de forma simultánea en [gptpmt.com](https://gptpmt.com). Sígueme en X ([@luffyliux](https://x.com/luffyliux)) para conversar sobre IA y desarrollo independiente, y echa también un vistazo a [LayQ](https://layq.dev), nuestra colección de componentes y guías de diseño frontend para IA.

**Capítulo siguiente:** [Hello ChatGPT](/tutorials/prompt-engineering/first-conversation/)
