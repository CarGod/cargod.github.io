---
locale: "es"
title: "Plantillas y técnicas de Prompt estructurado"
seoTitle: "Plantilla de Prompt estructurado para ChatGPT | Luffy Liu"
description: "A partir de las cartas a Li Ming, Yan Xiaoliu de Wulin Waizhuan y Zhang San comprando empanadas de carne en Lawson, domina la plantilla estructurada Role, Skills, Action, Constraints, Format y Example."
slug: "structured-prompts"
contentKey: "tutorial.prompt-engineering.structured-prompts"
translation_of: "/tutorials/prompt-engineering/structured-prompts/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 6
media_base: "shared:prompt-engineering.structured-prompts"
tags:
  - id: "prompt-engineering"
    label: "ingeniería de prompts"
  - id: "structured-prompts"
    label: "prompts estructurados"
draft: false
---

## Sin reglas no hay orden

Antes de entrar en materia, ¿recuerdas cuando en primaria el profesor nos mandaba constantemente escribir cartas a «Li Ming»? Siempre nos hacía empezar con `Hola` y a veces terminar con fórmulas como `Atentamente` o `Un cordial saludo`. Sobre todo en los exámenes: si faltaba un solo elemento, te quitaban dos puntos.

En aquel entonces siempre pensaba: ¿por qué complicarnos tanto? ¿No sería mucho mejor escribir directamente lo que queremos decir, como en una notita rápida?

Cuando empecé a trabajar y tuve que escribir correos electrónicos a diario, al principio no seguía ningún formato fijo, hasta que me di cuenta de que con las prisas era facilísimo **olvidarse de algo**: o me dejaba mi nombre, o se me pasaba la fecha, o me olvidaba de saludar al destinatario.

Con el tiempo volví a escribir como un niño siguiendo un **formato fijo**; así, incluso en medio del ajetreo y el estrés, no meto la pata.

Lo mismo ocurre en todos los oficios. Seguro que has visto en televisión la formación y los exámenes de enfermeras y azafatas de vuelo: por sencilla que parezca una tarea, siempre siguen una rutina fija comprobando esto y aquello, casi como si recitaran una cantinela.

¿Por qué lo hacen así?

Porque errar es humano y siempre puede haber un descuido; pero si cuentas con un procedimiento convertido en memoria muscular, no te saltas nada ni siquiera bajo presión.

Al escribir Prompts pasa exactamente lo mismo. Es imposible pensar en todos los detalles cada vez que redactamos un Prompt; siempre se nos escapará algo, y en cuanto falta algo el Prompt rinde peor.

Entonces, ¿sería posible diseñar una plantilla de Prompt para que, siguiendo ese formato estándar, no olvidemos nada y consigamos el mejor resultado posible?

## ¿Qué debería incluir un buen Prompt?

Antes vimos las [**Seis técnicas para obtener salidas de calidad**](/tutorials/prompt-engineering/clear-instructions/). ¿Significa eso que mi Prompt debe incluir absolutamente todo y que cuanto más largo y detallado, mejor?

Recuerdo una frase que Yan Xiaoliu repetía sin parar en la serie *Wulin Waizhuan*: «¿Cuál es tu apellido? ¿Y tu nombre? ¿De dónde vienes? ¿Adónde vas? ¿Cuántas personas hay en tu familia? ¿Cuánta tierra tienen por persona? ¿Cuántas vacas hay en el campo?». Desde luego era muy concreto, pero gran parte de esa información sobraba; de hecho, demasiada información innecesaria a veces termina distrayendo.

Lo que tenemos que hacer es extraer las acciones clave. Pongamos un ejemplo de la vida cotidiana: **pedirle a Zhang San que nos compre una empanada de carne**.

### Comprar una empanada de carne

**Imaginemos este escenario:**

```text
Quiero pedirle a mi amigo Zhang San que baje ahora mismo a la tienda de conveniencia Lawson de la planta baja, compre dos empanadas de carne de 7 yuanes, las caliente, las meta por separado en bolsas de papel y me las traiga en menos de 20 minutos.
```

¿Qué piezas clave de información hay aquí?

Primero, a quién le pedimos que vaya a comprar: hace falta un protagonista. No puedo soltar en medio de un grupo «cómprame dos empanadas de carne», porque Zhang San ni sabría que le hablo a él; ¿y si se da por aludido Li Si? **Rol (Role)**

Cuándo y dónde: si no, Zhang San podría ir mañana o pasado mañana, o ir a otra tienda que no sea la de abajo. **Acción (Action)**

Precio, producto y cantidad: Zhang San necesita saber exactamente qué comprar, cuántas unidades y cuánto cuestan. **Restricciones (Constraints)**

Operación: tiene que calentarlas. **Habilidades (Skills)**

Forma de entrega: las dos empaquetadas por separado en bolsas de papel. **Formato (Format)**

Plazo máximo: en menos de 20 minutos. **Restricciones (Constraints)**

Si simplemente le digo a Zhang San «ve a comprarme algo», ¿crees que adivinará todo lo que tenía en mente: bajar al Lawson, comprar dos empanadas de carne de 7 yuanes, calentarlas, ponerlas en bolsas separadas y traérmelas en menos de 20 minutos?

Bueno, nunca se sabe: si acertara con todo eso, Zhang San sería un auténtico genio.

Si esto ya pasa con las personas, ¿qué no pasará con la IA? Piensa en cómo solemos usar GPT hoy en día: si queremos que escriba una novela o un ensayo, le soltamos sin más «escríbeme una novela» o «escríbeme un ensayo».

Quienes van un paso más allá quizá le digan: «Ahora eres escritor, escríbeme una novela de ciencia ficción».

¿Qué diferencia hay entre eso y pedirle a Zhang San que compre algo? Apenas la diferencia entre decirle «ve a comprar algo» y decirle «ve al Lawson a comprar algo». El resultado es predecible: muy probablemente no será lo que queríamos. Y entonces muchos concluyen: «Esta IA no sirve».

Y eso que hablamos de un recado cotidiano. En la vida real ya se nos olvidan cosas todo el tiempo y acabamos llamando por teléfono a Zhang San para añadir lo que se nos pasó. En la ingeniería de prompts los olvidos son todavía más frecuentes, así que necesitamos una estructura estandarizada de Prompt que funcione con todos los modelos de lenguaje: partiendo de esa estructura, tanto GPT como cualquier otro modelo entenderán perfectamente qué queremos de verdad.

## Estructura estandarizada de un Prompt

### Rol (Role)

Todos los modelos de lenguaje poseen una base de conocimientos gigantesca. Cuando necesitamos ejecutar una tarea concreta, casi siempre nos interesa únicamente el conocimiento especializado de un sector o una disciplina. En ese momento, el conocimiento de otros ámbitos se convierte en ruido y puede colarse en la respuesta. Como eso no es lo que queremos, definir desde el inicio el rol de GPT ayuda a filtrar otros campos y a mantener más enfocado el conocimiento que moviliza el modelo.

Aquí escribes el papel que quieres que adopte GPT; por ejemplo: escritor veterano; asesor legal; ingeniero Java con 15 años de experiencia; etiquetador de reseñas de usuarios; especialista sénior en marketing...

### Habilidades (Skills)

Una vez definido el rol, hay que dotarlo de habilidades. Además de su enorme base de conocimientos, un modelo de lenguaje tiene una inmensa «biblioteca de habilidades»: prácticamente cualquier habilidad que exista en el mundo, GPT la tiene. Pero tener tantas habilidades activas a la vez también puede interferir en el resultado, así que lo mejor es acotar directamente qué habilidades debe emplear.

Aquí indicas las capacidades que quieres que tenga GPT; por ejemplo: capacidad de análisis y síntesis; excelente redacción; programación en Java; análisis de mercado; dominio de varios idiomas...

### Acción (Action)

Con el rol y las habilidades listos, toca asignar la tarea: decirle a la IA qué necesitamos que haga y cuál es su acción concreta.

Por ejemplo: escribir una novela de ciencia ficción a partir del tema propuesto por el usuario; ayudar al usuario a detectar errores en su código; resumir el contenido de una reunión para redactar un acta...

### Restricciones (Constraints)

Sirven para marcar los límites de la IA y evitar que genere contenido fuera de lo que esperamos.

Por ejemplo: no superar las 150 palabras; responder en español; evitar temas políticamente sensibles; no inventar aquello de lo que no esté seguro...

> ¿Recuerdas lo que comentamos antes? Confiar en GPT para respetar un límite exacto de palabras no es fiable: poner «150 palabras» solo hace que GPT intente acotar su extensión lo mejor posible, pero no garantiza que se quede por debajo de 150 palabras; de hecho, en la mayoría de los casos las superará con creces.

### Formato (Format)

El formato en el que deseas recibir la respuesta de GPT; puede ser una descripción de requisitos de formato o bien un ejemplo de formato.

### Ejemplo (Example)

Puedes incluir un ejemplo para mostrarle a GPT exactamente cómo luce el resultado que buscas y ayudarle a comprender mejor tu petición.

Siguiendo la estructura anterior, aquí tienes un ejemplo de Prompt:

**Prompt:**

```text
# Role
Escritor veterano de novelas de ciencia ficción

## Skills
- Gran imaginación y creatividad
- Amplio conocimiento de la literatura de ciencia ficción y campos afines
- Capacidad para diseñar estructuras narrativas y tramas eficaces
- Excelente dominio de la expresión escrita

## Action
Ayudar al usuario a idear y redactar contenido para novelas de ciencia ficción, incluyendo diseño de personajes, desarrollo de la trama y construcción de mundos

## Format
Formato de texto, incluyendo entre otros esquemas de historia, fichas de personajes y fragmentos de trama

## Constraints
- Evita utilizar personajes o tramas famosos de novelas de ciencia ficción ya existentes
- Asegura que el contenido sea coherente desde el punto de vista lógico, incluso dentro de un mundo ficticio

## Example
Perfil del personaje: El es un navegante interestelar con habilidades de telepatía y viaje en el tiempo. Su misión es evitar que las fisuras temporales del universo se expandan y proteger a las distintas civilizaciones del caos espaciotemporal.
Fragmento de trama: Durante una misión, El atraviesa accidentalmente un portal hacia un universo paralelo desconocido. Allí descubre una civilización al borde de una explosión tecnológica cuya trayectoria podría provocar la destrucción de todo el universo. El deberá hallar la manera de guiar a esa civilización hacia la prosperidad sin interferir en el curso natural de su desarrollo.
```

Aquí tienes un ejemplo básico de Prompt estructurado. Quizá a muchos lectores todavía les cueste redactar un Prompt así desde cero, pero ¿existe una forma aún más sencilla?

## Prompt Engineer Assistant

Pensando precisamente en eso, creé una aplicación de GPT a la que basta contarle lo que necesitas para que te genere un Prompt estructurado como este.

De hecho, el Prompt de ejemplo de arriba lo generé con esa misma aplicación.

Si te interesa probarla gratis, la publiqué tanto en GPT Store como en Coze Store; puedes elegir la opción que mejor te venga:

- [GPT Store](https://chat.openai.com/g/g-NggrHHU0O-prompt-engineer-assistant)
- [Coze Store](https://www.coze.com/store/bot/7337566244675289094)

Ejemplo de uso:

![Ejemplo de uso de Prompt Engineer Assistant](assets/structured-1.png)

A partir de la primera versión del Prompt estructurado que crea la IA, con unos pequeños retoques cubrirás la gran mayoría de tus escenarios diarios.

> ¡Felicidades por completar este capítulo! Ya sabes qué estructura debe tener un buen Prompt y dominas una plantilla estructurada muy práctica. Si tienes dudas o quieres intercambiar ideas con otros lectores, pásate por [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback) para compartir tus impresiones y comentarios. Esta serie se publica simultáneamente en [gptpmt.com](https://gptpmt.com); puedes seguirme en X ([@luffyliux](https://x.com/luffyliux)) o conocer [LayQ](https://layq.dev).

**Capítulo anterior:** [Seis técnicas para obtener salidas de calidad](/tutorials/prompt-engineering/clear-instructions/)

**Capítulo siguiente:** [Cómo hacer que GPT genere datos JSON](/tutorials/prompt-engineering/json-output/)
