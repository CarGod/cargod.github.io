---
locale: "es"
title: "Cómo hacer que GPT genere datos JSON"
seoTitle: "Cómo lograr que GPT genere datos JSON | Luffy Liu"
description: "Con el ejemplo progresivo de un maestro de primaria que organiza presentaciones de alumnos, entiende por qué necesitamos datos estructurados en JSON y cómo ajustar un Prompt para que GPT devuelva JSON válido."
slug: "json-output"
contentKey: "tutorial.prompt-engineering.json-output"
translation_of: "/tutorials/prompt-engineering/json-output/"
published: "2026-08-30"
updated: "2026-12-03"
series: "prompt-engineering"
order: 7
media_base: "shared:prompt-engineering.json-output"
tags:
  - id: "prompt-engineering"
    label: "ingeniería de prompts"
  - id: "structured-output"
    label: "salida estructurada"
draft: false
---

## ¿Qué es JSON?

JSON (JavaScript Object Notation) es un formato ligero de intercambio de datos, fácil de leer y escribir para las personas y, al mismo tiempo, muy fácil de analizar y generar para las máquinas. Su función principal es transferir datos entre distintos sistemas, como entre una página web y un servidor o entre distintas aplicaciones.

Los datos en JSON se organizan en pares de clave y valor, donde la clave (key) es una cadena de texto y el valor (value) puede ser una cadena, un número, un booleano, un arreglo, un objeto, etc. Esta estructura sencilla hace que JSON sea muy fácil de entender y utilizar.

A continuación tienes un ejemplo sencillo de datos en JSON:

```json
{
  "name": "John",
  "age": 30,
  "isStudent": false,
  "grades": [90, 85, 88],
  "address": {
    "city": "New York",
    "zipcode": "10001"
  }
}
```

Este JSON representa la información de una persona, incluyendo su nombre (`name`), edad (`age`), si es estudiante (`isStudent`), sus calificaciones (`grades`) y su dirección (`address`). El nombre es una cadena de texto, la edad es un número, si es estudiante es un booleano, las calificaciones son un arreglo y la dirección es un objeto con dos propiedades: la ciudad y el código postal.

Usar JSON ofrece varias ventajas clave:

1. **Fácil de leer y escribir:** JSON emplea un formato de texto conciso y claro, sencillo de entender y redactar por personas, lo que ayuda a reducir errores.
2. **Compatibilidad multiplataforma:** JSON es un formato independiente del lenguaje de programación; prácticamente todos los lenguajes modernos soportan analizar y generar JSON, por lo que permite intercambiar datos sin fricciones entre plataformas y sistemas distintos.
3. **Estructura de datos flexible:** JSON admite estructuras complejas, incluidos objetos y arreglos anidados, capaces de representar con claridad casi cualquier tipo de información.
4. **Alta eficiencia en transmisión por red:** los datos en JSON ocupan poco espacio y se transmiten rápido, lo que los hace ideales para intercambiar información a través de la red.

En resumen, JSON es un formato de intercambio de datos sencillo, ligero y fácil de usar, omnipresente en el desarrollo web, las aplicaciones móviles y las API de datos; es una herramienta indispensable en el desarrollo de software moderno.

## ¿Por qué usar JSON?

Con la introducción anterior queda claro que JSON es un formato estructurado muy limpio y universal, compatible con todos los lenguajes de programación. Pero ¿por qué debemos usar JSON, o por qué resulta realmente imprescindible?

### El dilema del maestro

Pongamos un ejemplo. Imagina que soy un maestro de primaria y el primer día de clase les pido a los niños que escriban una breve presentación personal. Cuando terminan, quiero cargar toda esa información en el sistema de gestión escolar de la clase. Evidentemente, cada niño escribe datos distintos y se expresa a su manera, así que extraer lo que necesitamos con métodos tradicionales es muy complicado. Aquí es donde podemos usar GPT para extraer la información.

**Ejemplo 1:**

```text
Me llamo Zhang San, tengo 9 años, vivo en Residencial Felicidad, mi mamá es maestra y mi papá es médico. Me gusta dibujar y cantar.
```

**Ejemplo 2:**

```text
Soy Xiaomei, tengo 8 años, vivo en Jardines Wutong, lo que más me gusta es bailar, papá está muy ocupado y atrapa malos todos los días, y mamá me cuida en casa.
```

Aplicando lo aprendido en el capítulo anterior, escribimos un Prompt sencillo:

**Prompt:**

```text
# Role
Extractor de información de estudiantes

## Skills
- Dominio del español
- Capacidad de comprensión lectora

## Action
A partir de la descripción del estudiante, extraer información como nombre, edad, trabajo de los padres, dirección y aficiones

## Constraints
- Ignorar el contenido irrelevante
- Puedes reformular la presentación del estudiante con expresiones más adecuadas
- Para el trabajo de los padres, convierte su descripción en el nombre de profesión más apropiado

## Format
Nombre:
Edad:
Trabajo del padre:
Trabajo de la madre:
Dirección:
Aficiones:
```

Si introducimos los dos ejemplos anteriores, obtenemos justo el resultado que queríamos:

**ChatGPT - Ejemplo 1:**

```text
Nombre: Zhang San
Edad: 9 años
Trabajo del padre: Médico
Trabajo de la madre: Maestra
Dirección: Residencial Felicidad
Aficiones: Dibujar, cantar
```

**ChatGPT - Ejemplo 2:**

```text
Nombre: Xiaomei
Edad: 8 años
Trabajo del padre: Policía
Trabajo de la madre: Ama de casa
Dirección: Jardines Wutong
Aficiones: Bailar
```

A simple vista parece perfecto. Pero piensa en el siguiente paso: ¿qué hacemos si tenemos que cargar esos datos en el sistema de gestión de estudiantes? Si solo son dos alumnos, podemos copiarlos a mano; pero ¿y si son 100 alumnos? El pobre maestro acabaría agotado.

Entonces decidimos escribir un programa para importar todos esos datos en lote al sistema. El problema es que, con el formato de texto de arriba, extraer cada relación de manera fiable es bastante difícil.

Para una computadora, los datos que importamos son simplemente un bloque de texto de varias líneas. Si quiero sacar el nombre del alumno, tendría que hacer algo como:

Tomar la primera línea del texto y recortar desde después de `"Nombre: "` hasta el final de esa línea.

Y hacer lo mismo con el resto de campos. Dejando aparte lo ineficiente y propenso a errores que es este enfoque, imagina que ahora decidimos añadir el género del estudiante:

```text
Nombre: Xiaomei
Género: Femenino
Edad: 8 años
Trabajo del padre: Policía
Trabajo de la madre: Ama de casa
Dirección: Jardines Wutong
Aficiones: Bailar
```

En ese instante, la segunda línea —de donde antes nuestro código leía la edad— pasa a contener el género, y nuestro programa fallará de inmediato.

Algún lector pensará: «¿Y si en vez de depender del número de línea buscamos directamente la etiqueta `Edad:`?».

Bien, ¿pero qué pasa si ahora también nos piden añadir la edad del padre y de la madre?

```text
Nombre: Xiaomei
Género: Femenino
Edad: 8 años
Trabajo del padre: Policía
Edad: 36 años
Trabajo de la madre: Ama de casa
Edad: 34 años
Dirección: Jardines Wutong
Aficiones: Bailar
```

Claramente tampoco funciona. El motivo de fondo es que esos datos carecen de estructura. Para casos muy simples puede parecer suficiente, pero en cuanto los datos se vuelven complejos no hay salida: hace falta usar formato JSON.

La gran ventaja de JSON es que todos los lenguajes de programación lo soportan y ofrecen herramientas cómodas para manipularlo; además, por compleja que sea la relación jerárquica entre los datos, JSON puede representarla sin dificultad.

Por ejemplo, el caso anterior expresado en JSON quedaría así:

```json
{
  "name": "Xiaomei",
  "gender": "Femenino",
  "age": 8,
  "father": {
    "job": "Policía",
    "age": 36
  },
  "mother": {
    "job": "Ama de casa",
    "age": 34
  },
  "address": "Jardines Wutong",
  "hobby": ["Bailar"]
}
```

Por eso, en muchísimas situaciones necesitamos que GPT nos devuelva directamente datos en formato JSON; en entornos laborales reales y en dominios complejos es una práctica de lo más habitual.

Es también la base sobre la que construiremos soluciones con IA para problemas mucho más complejos.

## Cómo hacer que GPT devuelva datos en formato JSON

En realidad es muy sencillo: basta con hacer unos pequeños cambios en nuestro Prompt.

### Antes de la modificación

**Prompt:**

```text
# Role
Extractor de información de estudiantes

## Skills
- Dominio del español
- Capacidad de comprensión lectora

## Action
A partir de la descripción del estudiante, extraer información como nombre, edad, trabajo de los padres, dirección y aficiones

## Constraints
- Ignorar el contenido irrelevante
- Puedes reformular la presentación del estudiante con expresiones más adecuadas
- Para el trabajo de los padres, convierte su descripción en el nombre de profesión más apropiado

## Format
Nombre:
Edad:
Trabajo del padre:
Trabajo de la madre:
Dirección:
Aficiones:
```

### Después de la modificación

**Prompt:**

```text
# Role
Extractor de información de estudiantes

## Skills
- Dominio del español
- Capacidad de comprensión lectora
- Dominio del formato de datos JSON

## Action
- A partir de la descripción del estudiante, extraer información como nombre, edad, trabajo de los padres, dirección y aficiones, y devolverla en formato JSON

## Constraints
- Ignorar el contenido irrelevante
- Puedes reformular la presentación del estudiante con expresiones más adecuadas
- Para el trabajo de los padres, convierte su descripción en el nombre de profesión más apropiado
- Debes garantizar que tu resultado contenga únicamente un JSON válido

## Format
- Las claves del JSON deben ser: name, age, father_job, mother_job, address, hobby
```

### Demostración

**Ejemplo:**

```text
Me llamo Zhang San, tengo 9 años, vivo en Residencial Felicidad, mi mamá es maestra y mi papá es médico. Me gusta dibujar y cantar.
```

**ChatGPT:**

```json
{
  "name": "Zhang San",
  "age": 9,
  "father_job": "Médico",
  "mother_job": "Maestra",
  "address": "Residencial Felicidad",
  "hobby": ["Dibujar", "Cantar"]
}
```

![Ejemplo de salida de datos JSON generada por GPT](assets/json_format-1.png)

> ¡Felicidades por completar este capítulo! Ya sabes cómo lograr que GPT genere datos en formato JSON y cuentas con la base para resolver problemas más complejos. Si tienes dudas o quieres intercambiar ideas con otros lectores, pásate por [GitHub Issues](https://github.com/CarGod/gptpmt/issues/new?labels=feedback) para compartir tus impresiones y comentarios. Esta serie se publica simultáneamente en [gptpmt.com](https://gptpmt.com); puedes seguirme en X ([@luffyliux](https://x.com/luffyliux)) o conocer [LayQ](https://layq.dev).

**Capítulo anterior:** [Plantillas y técnicas de Prompt estructurado](/tutorials/prompt-engineering/structured-prompts/)

**Capítulo siguiente:** [Aprovechar bien las etiquetas XML](/tutorials/prompt-engineering/xml-delimiters/)
