---
locale: "es"
title: "Aprovechar bien las etiquetas XML"
seoTitle: "Guía definitiva de prompts: etiquetas XML | Luffy Liu"
description: "Con un ejemplo de ficha de libro y el caso práctico de extraer tareas del acta de reunión de Speedster Motors, aprende a estructurar Prompts complejos con etiquetas XML y domina el cierre por pares y la barra diagonal."
slug: "xml-delimiters"
contentKey: "tutorial.prompt-engineering.xml-delimiters"
translation_of: "/tutorials/prompt-engineering/xml-delimiters/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 8
tags:
  - id: "prompt-engineering"
    label: "ingeniería de prompts"
  - id: "xml"
    label: "XML"
draft: false
---

## ¿Qué son las etiquetas XML?

En pocas palabras, las etiquetas XML sirven para marcar datos. Van rodeadas de corchetes angulares, por ejemplo `<tag>`. Por lo general, una etiqueta consta de una etiqueta de apertura y una etiqueta de cierre: la de apertura es `<tag>` y la de cierre es `</tag>`, y lo que va entre ambas es el dato que contiene esa etiqueta.

### Pongamos un ejemplo

Supongamos que tenemos la información de un libro; podemos marcar esos datos con etiquetas XML:

```xml
<book>
    <title>Harry Potter and the Philosopher's Stone</title>
    <author>J.K. Rowling</author>
    <year>1997</year>
</book>
```

En este ejemplo:

- Las etiquetas `<book>` y `</book>` engloban toda la información del libro.
- Las etiquetas `<title>` y `</title>` contienen el título «Harry Potter and the Philosopher's Stone».
- Las etiquetas `<author>` y `</author>` contienen el nombre de la autora «J.K. Rowling».
- Las etiquetas `<year>` y `</year>` contienen el año de publicación «1997».

### Características de las etiquetas XML

1. **Etiquetas personalizables:** las etiquetas XML se pueden definir a medida. Esto significa que puedes crear cualquier etiqueta que necesites para marcar tus datos, como `<book>`, `<title>`, etc.
2. **Datos estructurados:** las etiquetas XML ayudan a organizar y estructurar los datos, haciéndolos más fáciles de leer y comprender.
3. **Relación jerárquica:** las etiquetas XML se pueden anidar, es decir, una etiqueta puede contener otras dentro, igual que en el ejemplo anterior `<book>` contiene `<title>`, `<author>` y `<year>`.

### ¿Por qué usar XML?

A partir de lo anterior se ven enseguida las características de las etiquetas XML: `etiquetas personalizables`, `datos estructurados` y `relación jerárquica`. Y resulta que el mayor reto de los modelos de lenguaje es precisamente necesitar descripciones y estructuras de datos más claras para entender bien nuestras instrucciones.

Cuando un Prompt es muy complejo y, tras muchos ajustes, sigue sin dar buenos resultados, merece la pena recurrir a las etiquetas XML para estructurar los datos.

## Un caso práctico

### Generación de tareas pendientes a partir de un acta de reunión

Veamos una empresa ficticia de venta de automóviles y una reunión ficticia cuyo texto fue generado por ChatGPT:

**Ejemplo de contenido de la reunión:**

```text
### Contexto de la reunión

Durante los últimos trimestres, las ventas de automóviles de Speedster Motors han mostrado una tendencia descendente. Aunque el entorno del mercado no es ideal, la dirección considera necesario que el departamento comercial aporte ideas en conjunto y explore soluciones para impulsar las ventas. Con este objetivo, la empresa convocó una reunión estratégica del departamento de ventas para debatir medidas de mejora.

### Fecha y lugar de la reunión

- Fecha y hora: 19 de mayo de 2024, 9:00 h
- Lugar: Sala de juntas de la sede central de Speedster Motors

### Moderador de la reunión

- John Smith (Director de Ventas)

### Participantes

- Mary Johnson (Gerente Sénior de Ventas)
- Robert Brown (Analista de Mercado)
- Lisa Taylor (Gerente de Relación con Clientes)
- David Wilson (Gerente de Marketing Digital)
- Emily Martinez (Asesora de Ventas)

### Agenda de la reunión

1. Revisión de los resultados recientes de ventas
2. Análisis de las causas de la caída en ventas
3. Debate sobre estrategias para aumentar las ventas
4. Plan de acción y reparto de responsabilidades
5. Resumen de la reunión y próximos pasos

### Acta de la reunión

#### 1. Revisión de los resultados recientes de ventas

John Smith: Buenos días a todos, gracias por llegar puntuales a la reunión de hoy. Nuestra tarea principal es analizar a fondo las causas de la reciente caída en ventas y diseñar estrategias viables para remontarlas. Primero, le pido a Mary Johnson que repase los resultados de los últimos tres trimestres.

Mary Johnson: Gracias, John. En los últimos tres trimestres nuestras ventas han descendido trimestre tras trimestre. Estos son los datos concretos:

- Q4 2023: 1200 vehículos vendidos, descenso interanual del 10 %
- Q1 2024: 1100 vehículos vendidos, descenso interanual del 15 %
- Q2 2024 (hasta la fecha): 800 vehículos vendidos, descenso interanual del 20 %

Como vemos, la tendencia a la baja es muy marcada, lo que supone un gran desafío para nuestro objetivo anual.

#### 2. Análisis de las causas de la caída en ventas

John Smith: Gracias por el informe, Mary. A continuación debemos analizar en profundidad por qué han bajado las ventas. Primero, pidamos a Robert Brown que comparta los resultados del análisis de mercado.

Robert Brown: De acuerdo, John. Según nuestro análisis de mercado, hay varios motivos principales detrás del descenso:

1. **Mayor competencia en el mercado**: nuestros principales competidores han lanzado varios modelos nuevos con una relación calidad-precio excelente y nos han arrebatado una parte considerable de cuota de mercado.
2. **Entorno económico desfavorable**: el poder adquisitivo de los consumidores ha disminuido y hay menor disposición a realizar compras de gran importe.
3. **Problemas de imagen de marca**: varias noticias negativas recientes han afectado nuestra reputación de marca.
4. **Ciclo de renovación de producto**: algunos de nuestros modelos se encuentran en la fase final de su ciclo de vida y carecen de suficiente atractivo de novedad.

John Smith: Gracias, Robert. Ahora le pedimos a Lisa Taylor que nos hable sobre los comentarios de los clientes.

Lisa Taylor: Claro. De acuerdo con el feedback que hemos recogido de los clientes, destacan varios problemas principales:

1. **Problemas de calidad del producto**: algunos modelos antiguos presentan pequeñas averías con frecuencia, lo que perjudica la experiencia de usuario.
2. **Servicio posventa**: la satisfacción de los clientes con nuestro servicio posventa ha bajado, especialmente en rapidez de reparación y disponibilidad de repuestos.
3. **Sensibilidad al precio**: algunos clientes perciben nuestros precios como relativamente altos, sobre todo en el contexto económico actual.

#### 3. Debate sobre estrategias para aumentar las ventas

John Smith: Gracias, Lisa. Ahora pasemos a debatir estrategias para impulsar las ventas. Os animo a participar activamente.

Emily Martinez: Creo que deberíamos centrarnos en mejorar la satisfacción del cliente, especialmente en el servicio posventa. Podríamos reforzar la capacitación del equipo posventa y mejorar la velocidad de reparación y el suministro de repuestos.

David Wilson: Coincido con Emily. Al mismo tiempo, pienso que debemos potenciar el marketing digital para aumentar la visibilidad y el atractivo de la marca mediante redes sociales y anuncios en línea. Podemos probar a lanzar promociones por tiempo limitado para estimular la intención de compra.

Mary Johnson: Además, sugiero valorar el lanzamiento de nuevos modelos con mejor relación calidad-precio para hacer frente a la competencia. Eso exigirá colaborar estrechamente con el departamento de I+D para acelerar la salida de nuevos modelos.

Robert Brown: También podríamos colaborar con entidades financieras del sector automotriz para ofrecer préstamos y planes de financiación más flexibles que reduzcan la barrera de entrada para comprar un vehículo.

Lisa Taylor: Por último, creo que debemos redoblar los esfuerzos para recuperar nuestra imagen de marca. Podríamos impulsar acciones solidarias y campañas de comunicación para reconstruir la confianza de los consumidores.

#### 4. Plan de acción y reparto de responsabilidades

John Smith: Gracias a todos por vuestras aportaciones. Ahora toca concretar estas estrategias y elaborar un plan de acción detallado. En primer lugar, propongo crear un grupo de trabajo interdepartamental encargado de poner en marcha cada iniciativa. El reparto queda así:

1. **Mejorar el servicio posventa**:
   - Responsable: Emily Martinez
   - Plan de acción: reforzar la capacitación del equipo posventa, optimizar los procesos de reparación y mejorar la eficiencia en el suministro de repuestos.

2. **Potenciar el marketing digital**:
   - Responsable: David Wilson
   - Plan de acción: elaborar un plan detallado de marketing digital, aumentar la exposición de la marca mediante redes sociales y publicidad en línea, y lanzar promociones por tiempo limitado.

3. **Lanzar nuevos modelos**:
   - Responsable: Mary Johnson
   - Plan de acción: colaborar estrechamente con I+D para acelerar el lanzamiento de nuevos modelos y asegurar su relación calidad-precio.

4. **Planes flexibles de compra**:
   - Responsable: Robert Brown
   - Plan de acción: asociarse con financieras automotrices para lanzar préstamos y planes de pago a plazos flexibles que reduzcan la barrera de compra.

5. **Recuperación de la imagen de marca**:
   - Responsable: Lisa Taylor
   - Plan de acción: reconstruir la imagen de marca y reforzar la confianza del consumidor mediante actividades benéficas y campañas de marca.

#### 5. Resumen de la reunión y próximos pasos

John Smith: Muchas gracias a todos por vuestra participación activa. El debate de hoy ha sido muy constructivo y ya contamos con una serie de estrategias para remontar las ventas. A continuación debemos asegurarnos de que se ejecuten de verdad y evaluar sus resultados periódicamente. Propongo celebrar una reunión mensual de seguimiento para garantizar que todo avance según lo previsto.

### Resumen de la reunión

En esta reunión, el departamento de ventas de Speedster Motors analizó a fondo las causas de la caída en ventas y definió un conjunto de estrategias para revertirla: mejorar el servicio posventa, reforzar el marketing digital, lanzar nuevos modelos, ofrecer planes de compra flexibles y recuperar la imagen de marca. También se definieron responsables y planes de acción concretos para cada iniciativa. En adelante, el departamento hará un seguimiento estrecho del progreso y evaluará los resultados de forma periódica para alcanzar el objetivo de crecimiento en ventas.

### Próximos pasos

1. Crear un grupo de trabajo interdepartamental para ejecutar cada estrategia.
2. Redactar planes de acción detallados que aterricen cada iniciativa.
3. Celebrar reuniones mensuales de seguimiento para evaluar el avance.
4. Ajustar las estrategias a tiempo según los resultados de evaluación para cumplir el objetivo de ventas.

Esta reunión dio al departamento de ventas de Speedster Motors una dirección clara y un plan de acción concreto; con el esfuerzo conjunto de todo el equipo, la empresa podrá afrontar los retos del mercado y recuperar el crecimiento en ventas.
```

Como ves, el contenido de la reunión es bastante largo; en la práctica a menudo nos topamos con transcripciones de reuniones de una o dos horas. Extraer la información a mano resulta agotador, así que apoyarnos en la IA es una gran ayuda.

Sin embargo, a la IA le cuesta más manejar bloques tan extensos sin separación clara, y ahí es justo donde las etiquetas XML nos ayudan a que entienda mucho mejor nuestras necesidades.

#### Ejemplo de Prompt

**Prompt:**

```text
Eres un secretario de reuniones profesional, especializado en organizar y extraer actas de reunión. A partir del siguiente contenido de la reunión, genera un acta que incluya los temas de la reunión, los participantes y las tareas pendientes de cada responsable, siguiendo el formato indicado dentro de <format></format>.

<contenido_reunion>
Reemplaza esto por el contenido de la reunión de arriba
</contenido_reunion>

<format>
## Temas de la reunión

### Participantes

### Tareas pendientes

#### Persona 1

- Tarea 1 Fecha de finalización
- Tarea 2 Fecha de finalización
...

#### Persona 2

- Tarea 1 Fecha de finalización
- Tarea 2 Fecha de finalización
...
</format>
```

Si sustituimos `<contenido_reunion></contenido_reunion>` en el Prompt anterior por el texto real de la reunión y se lo enviamos completo a GPT, obtenemos la siguiente respuesta:

**ChatGPT:**

```text
## Temas de la reunión

1. Revisión de los resultados recientes de ventas
2. Análisis de las causas de la caída en ventas
3. Debate sobre estrategias para aumentar las ventas
4. Plan de acción y reparto de responsabilidades
5. Resumen de la reunión y próximos pasos

### Participantes

- John Smith (Director de Ventas)
- Mary Johnson (Gerente Sénior de Ventas)
- Robert Brown (Analista de Mercado)
- Lisa Taylor (Gerente de Relación con Clientes)
- David Wilson (Gerente de Marketing Digital)
- Emily Martinez (Asesora de Ventas)

### Tareas pendientes

#### Emily Martinez

- Reforzar la capacitación del equipo posventa Fecha de finalización: finales de junio de 2024
- Optimizar los procesos de reparación y mejorar la eficiencia en el suministro de repuestos Fecha de finalización: finales de julio de 2024

#### David Wilson

- Elaborar un plan detallado de marketing digital Fecha de finalización: mediados de junio de 2024
- Aumentar la exposición de la marca mediante redes sociales y publicidad en línea Fecha de finalización: finales de junio de 2024
- Lanzar promociones por tiempo limitado Fecha de finalización: finales de junio de 2024

#### Mary Johnson

- Colaborar estrechamente con I+D para acelerar el lanzamiento de nuevos modelos Fecha de finalización: finales de agosto de 2024
- Asegurar la relación calidad-precio de los nuevos modelos Fecha de finalización: finales de agosto de 2024

#### Robert Brown

- Asociarse con financieras automotrices para lanzar préstamos y planes de pago a plazos flexibles Fecha de finalización: mediados de julio de 2024

#### Lisa Taylor

- Reconstruir la imagen de marca mediante actividades benéficas y campañas de marca Fecha de finalización: finales de julio de 2024
```

## Puntos importantes sobre las etiquetas XML

Como se puede ver, GPT cumplió nuestra petición con nota. Aun así, hay varios detalles clave que conviene dominar:

### Las etiquetas deben ir siempre por pares

Cuando utilices etiquetas XML, siempre deben aparecer en pareja, como `<format></format>` o `<contenido_reunion></contenido_reunion>`. Todo lo que queda en medio es el contenido que queremos que procese GPT.

Etiqueta de apertura: `<format>`

Tu contenido

Etiqueta de cierre: `</format>`

**La etiqueta de cierre lleva siempre una barra diagonal `/` (ojo: no una barra invertida `\`); este detalle es fundamental.**

### El nombre de la etiqueta debe corresponderse con su contenido

Para la IA no existe un nombre mágico único: puedes usar `<reunion>`, `<acta_reunion>`, `<registro_reunion>` o nombres en inglés, todos funcionan bien. Lo importante es que el nombre de la etiqueta refleje claramente el contenido que encierra: cuanto más claro, mejor.

Si queremos pedirle a la IA que nos ayude a mejorar nuestro currículum y le enviamos el texto completo, podemos envolverlo en un nodo XML:

`<curriculum></curriculum>` o `<resume></resume>` son excelentes opciones.

### Siempre que menciones una etiqueta, escríbela en pareja

A veces necesitamos indicarle a la IA dentro del Prompt qué contenido se encuentra dentro de cada etiqueta para aumentar su precisión.

Por ejemplo, si quiero pedirle a la IA que siga mi formato de salida, escribiré: «sigue el formato dentro de `<format></format>`». Aquí conviene escribir siempre `<format></format>`, y no solo `format` ni únicamente `<format>`.

> ¡Felicidades por completar este capítulo! Ya sabes usar etiquetas XML para optimizar tus Prompts y acabas de cruzar la puerta al nivel intermedio-avanzado de Prompt Engineer. Si tienes dudas o quieres intercambiar ideas con otros lectores, pásate por [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback) para compartir tus impresiones y comentarios. Esta serie se publica simultáneamente en [gptpmt.com](https://gptpmt.com); puedes seguirme en X ([@luffyliux](https://x.com/luffyliux)) o conocer [LayQ](https://layq.dev).

**Capítulo anterior:** [Cómo hacer que GPT genere datos JSON](/tutorials/prompt-engineering/json-output/)

**Capítulo siguiente:** [Prompt de cadena de pensamiento: mejorar la precisión de la IA pensando paso a paso](/tutorials/prompt-engineering/complex-tasks/)
