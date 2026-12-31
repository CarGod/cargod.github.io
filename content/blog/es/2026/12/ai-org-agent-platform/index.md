---
title: "¿Cómo construir la plataforma de Agents de una organización impulsada por IA?"
seoTitle: "Plataforma empresarial de Agents con IA | Luffy Liu"
slug: "ai-org-agent-platform"
contentKey: "blog.ai-org-agent-platform"
translation_of: "/blog/ai-org-agent-platform/"
locale: "es"
description: "Cómo pasar de un asistente de soporte a una plataforma de agentes en cuatro capas con permisos, habilidades reutilizables y pruebas A/B para reembolsos."
published: "2026-12-08"
updated: "2026-12-25"
tags:
  - id: "ai"
    label: "IA"
  - id: "agent"
    label: "Agent"
  - id: "agent-platform"
    label: "plataforma de agentes"
  - id: "enterprise-digitalization"
    label: "transformación digital"
  - id: "ai-customer-service"
    label: "atención al cliente"
cover: "assets/cover-ai-org-agent-platform-v1.jpg"
cover_alt: "Cuatro marcos de lentes ópticas de precisión apilados sobre un pedestal de piedra mientras un haz cálido refracta sobre la base metálica"
media_base: "shared:ai-org-agent-platform"
draft: false
---

> **Nota de serie**: Este artículo es la Parte II (arquitectura de ingeniería) de [¿Cómo construir una organización impulsada por IA?](/blog/enterprise-ai-four-stages/). Mientras la Parte I detalla las cuatro etapas de capacidad organizativa, aquí bajamos a la base técnica para explicar cómo construir una plataforma compartida de Agents reutilizable en toda la empresa.

> **Resumen**: Muchas empresas comienzan su transformación con IA contratando API de modelos y montando un bot de preguntas frecuentes, para estancarse justo después de la demostración: las respuestas varían sin control, los procesos complejos quedan desconectados, nadie respalda los riesgos y cada departamento vuelve a reinventar la rueda. Una verdadera organización impulsada por IA no se sostiene sobre prompts dispersos ni parches aislados, sino sobre una plataforma base de Agents diseñada bajo un principio claro: **modelos como cerebro, habilidades atómicas como manos y pies, y flujos de trabajo como ruta de ejecución**. Este artículo recorre una arquitectura probada en soporte de alta complejidad y pensada para escalar a toda la organización: sus cuatro capas, la pasarela de seguridad, el núcleo de ejecución de estilo humano, el doble bucle de autoevolución y tres leyes de ingeniería.

## 1. De «conectar un modelo» a «construir la base organizativa»: por qué el modelo solo no basta

Durante los últimos dos años, casi todas las empresas decididas a adoptar IA han dado un primer paso parecido: elegir un punto de entrada de alto volumen y uso intensivo de personal —normalmente un **soporte al cliente con IA en primera versión**— conectando un LLM a la base de conocimiento para absorber consultas repetitivas.

El primer impacto llega rápido: baja la carga mecánica, sube la velocidad de respuesta y el equipo percibe de primera mano el potencial de los modelos.

Sin embargo, basta avanzar medio paso hacia la operación real para chocar con el techo.

La operación real nunca es un examen de pregunta única y respuesta única. Llegan incidencias multimodales con capturas, notas de voz y vídeos cortos; cadenas largas entre sistemas que exigen consultar pedidos, validar identidad, calcular reembolsos, realizar llamadas salientes, ejecutar devoluciones, pasar controles de riesgo y escalar excepciones a personas; y entornos donde las reglas cambian cada semana mientras las líneas rojas regulatorias no admiten ningún desliz.

Ahí queda claro que **la capacidad del modelo por sí sola no alcanza**. Al llevar la IA al negocio central, toda empresa tropieza con tres fosos de ingeniería inevitables:

1. **Baja previsibilidad**: el razonamiento probabilístico tiene variación natural. Una misma entrada puede tomar caminos distintos; sin restricciones de flujo ni validación estructurada, resulta temerario permitir que toque pedidos o fondos.
2. **Estabilidad frágil**: el negocio real integra una docena de herramientas a la vez: llamadas salientes, pasarelas de pago, control de riesgo, análisis de archivos. Programar a mano timeouts, límites de tasa, disyuntores, datos sucios, defensa frente a inyección de prompts y cumplimiento en cada aplicación provoca fallos en cascada.
3. **Operación convertida en caja negra**: cuando crecen las aplicaciones, ¿qué versión de prompt rinde mejor?, ¿qué llamada consumió los tokens?, ¿en qué paso se desvió un ticket? Sin trazabilidad unificada, evaluación por lotes y corrección continua, el sistema de IA se vuelve una caja negra que nadie se atreve a tocar.

Conviene además mantener sobriedad técnica: **un Agent no sirve para todo.** Si un prompt fijo produce buenos textos, basta llamar al LLM. Si solo hace falta consultar documentos estáticos, un RAG ligero resulta más económico. En clasificaciones deterministas con tolerancia cero, un motor de reglas o un modelo discriminativo sigue siendo más seguro.

Donde **Agent + Workflow** justifica de verdad su inversión es en **procesos de alto valor con múltiples pasos, varios sistemas, contexto dinámico y toma de decisiones flexible**.

Por eso fijamos tres objetivos sobrios pero decisivos al diseñar la plataforma base:

- **Orquestación unificada**: estandarizar aplicaciones de IA mediante «Agent + flujo de trabajo» en lugar de escribir código desechable para cada petición.
- **Evolución continua**: incorporar mecanismos de autocorrección y refuerzo por retroalimentación para que el sistema mejore en producción en lugar de degradarse tras el lanzamiento.
- **Reutilización horizontal**: resolver a fondo primero el soporte repetitivo de alto volumen (con el objetivo de automatizar el 80 % del trabajo mecánico) y convertir sus **habilidades (Skills)** estandarizadas en piezas reutilizables para operaciones, ingeniería, finanzas, legal y RR. HH.

La forma final de esta base cabe en una frase:

> **El modelo actúa como «cerebro», las capacidades encapsuladas como «habilidades (manos y pies)» y el flujo de trabajo como «ruta de ejecución».**
>
> Cuando la base logra esa abstracción, resolver un problema nuevo ya no significa levantar otro sistema desde cero, sino añadir unas pocas habilidades atómicas y conectarlas en un flujo. **Que la IA haga el trabajo repetitivo y las personas el trabajo creativo.**

| La misma solicitud de reembolso | Complemento de IA aislado | Plataforma empresarial de agentes |
| --- | --- | --- |
| Función | Responde a «¿Me pueden devolver el dinero?» | Tramita el reembolso según las normas y los permisos |
| Sistemas | El personal cambia de sistema para consultar el pedido y verificar la identidad | Un flujo conecta la consulta, la verificación y el reembolso |
| Seguridad y permisos | Cada aplicación comprueba el acceso por su cuenta | Una pasarela común verifica los permisos. Si el reembolso falla, interviene el personal |
| Reutilización | Cada equipo suele tener que volver a conectar las mismas API | Los equipos reutilizan habilidades atómicas de consulta y reembolso según sus permisos |
| Mejora continua | Alguien ajusta el prompt tras una respuesta errónea | Se localiza el fallo y se valida el cambio con comentarios de usuarios y pruebas A/B |

## 2. Plano completo: arquitectura desacoplada en cuatro capas

Traducida a ingeniería construible, la plataforma se divide con claridad en cuatro capas: **Pasarela (Gateway), Capa de Aplicación, Núcleo de Ejecución y Servicios Base**.

Cada capa resuelve únicamente sus propias responsabilidades, prohibiendo el acoplamiento entre niveles. Además, para evitar la trampa clásica de pasar medio año levantando una plataforma gigante que ningún negocio usa, el plano separa desde el primer día la **Fase 1 (MVP seguro en producción)** de la **Fase 2 (gobernanza a escala y autoevolución)**.

![Arquitectura panorámica en cuatro capas de la plataforma empresarial de Agents](/assets/blog/ai-org-agent-platform/diagram-01-platform-layered-architecture-es-v1.png)

De arriba abajo, cada capa cumple una función insustituible:

### 1. Capa de Pasarela (Gateway): compuerta única de tráfico y suelo de seguridad

Toda petición interna o externa pasa primero por la pasarela. Esta ignora la lógica de negocio y blinda tres invariantes: **autenticación y permisos**, **control de tráfico** (enrutamiento, límite de frecuencia, reintentos y disyuntor) e **inspección de seguridad de entrada y salida**.

### 2. Capa de Aplicación (Application Layer): mesa de trabajo para producto y negocio

Es la capa con la que conviven a diario producto, operaciones e ingeniería para convertir el «ajuste artesanal de prompts» en un proceso colaborativo, reversible y medible:

- **Gestión de sesiones**: separa sesiones persistentes y temporales, gestionando memoria a corto/largo plazo y configuración por sesión.
- **Ingeniería de prompts**: plantillas, redacción asistida, marcadores del sistema o personalizados y pruebas A/B a nivel de prompt.
- **Pruebas por lotes**: depuración individual y regresión masiva sobre conjuntos de datos, sumando **puntuación dinámica** en Fase 2 para evitar arreglar un caso y romper diez.
- **Control de versiones (foco de Fase 2)**: cuando varios departamentos construyen a la vez, añade versionado, colaboración multiusuario y pruebas A/B a nivel de aplicación (ABT).

### 3. Núcleo de Ejecución (Execution Hub): el «corazón» operativo de estilo humano

Si la capa de aplicación define *cómo se configura*, el núcleo de ejecución decide *cómo percibe, planifica, ejecuta y aprende*:

- **Trío de ejecución directa**: **Percepción** (normalización multimodal), **Decisión** (planificación con MCP Server y pesos dinámicos de habilidades) y **Ejecución** (planificación del flujo, trazabilidad, verificación, caché y salida estructurada).
- **Motores inversos de evolución (Fase 2)**: **Autocorrección** (resumen, diagnóstico, ajuste y validación) y **Refuerzo por retroalimentación** (absorción de señales reales, corrección y actualización de pesos y rutas).

### 4. Servicios Base (Foundation Services): activos compartidos de toda la empresa

Todo lo reutilizable vive abajo para que ningún área repita infraestructura:

- **Capacidades comunes**: SDK unificado, control de frecuencia, registro completo, planes de contingencia y, en Fase 2, **gestión de costes** por aplicación o departamento.
- **Tres bibliotecas centrales de activos**:
  - **Biblioteca de modelos**: integración multimodelo, control de versiones, límites de parámetros y cuotas para evitar dependencia de un único proveedor.
  - **Base de conocimiento**: canal RAG completo con fragmentación, etiquetado, expansión semántica, vectorización, almacenamiento y recuperación híbrida.
  - **Biblioteca de plugins (base de habilidades)**: ejecución de código, análisis de documentos, percepción multimedia e integraciones internas o externas.
- **Persistencia y protección**: bases relacionales, vectoriales y almacenamiento de objetos, acompañados de permisos granulares, trazabilidad completa, validadores e interceptores auditables.

## 3. Primera línea de vida en producción: control de pasarela y doble filtro de seguridad

Durante las pruebas de concepto casi todo el esfuerzo va a prompts y modelos. Al abrir el sistema a clientes reales o procesos sensibles llega la realidad: **en producción, un Agent sin barreras de seguridad y riesgo es una bomba de relojería.**

Una sola inyección de prompt puede inducir compensaciones no autorizadas o respuestas fuera de norma; una tormenta de reintentos o un uso abusivo puede agotar cuotas en minutos y arrastrar servicios críticos.

Por eso **la Capa de Pasarela se despliega al 100 % desde la Fase 1**. Cada solicitud atraviesa seis controles de extremo a extremo:

![Pasarela de control de tráfico y doble inspección de seguridad de entrada y salida](/assets/blog/ai-org-agent-platform/diagram-02-gateway-security-flow-es-v1.png)

Tres decisiones de ingeniería resultan especialmente eficaces:

1. **Gobierno de tráfico antes de la inferencia**: antes de tocar un LLM costoso, la pasarela valida identidad, permisos, longitud y frecuencia. Si un modelo o API aguas abajo se satura, activa límites, reintentos y disyuntor para aislar el fallo sin tumbar el sistema principal.
2. **Entrada con «defensa anti-inyección + perfilado de riesgo»**: las listas de palabras prohibidas no frenan manipulaciones en lenguaje natural. La entrada pasa por un **clasificador ligero de seguridad basado en LLM** que detecta jailbreaks, inyecciones y suplantación de rol; ante una coincidencia, bloquea al instante y marca la cuenta para vigilancia.
3. **Salida con «doble verificación + respuesta segura de respaldo»**: ninguna respuesta sale sin filtro. Primero pasa una **revisión semántica con LLM** y luego una **API de cumplimiento de terceros reconocida**. Si salta cualquier alerta, se retiene el borrador y se entrega un mensaje seguro predefinido.

## 4. Anatomía del motor central: ejecución de estilo humano y doble bucle evolutivo

Si la pasarela decide si la plataforma es *segura y estable*, el **Núcleo de Ejecución** decide si es *capaz y mejora con el uso*.

En lugar de importar abstracciones académicas opacas, partimos de una pregunta sencilla: **¿cómo aborda mentalmente una tarea compleja un buen profesional?**

Se resume en cuatro pasos: **percibir primero** (entender texto, capturas y audios), **decidir** (identificar la intención real, elegir herramientas y trazar un plan), **ejecutar** (avanzar paso a paso comprobando cada resultado) y **revisar después** (extraer lecciones para hacerlo mejor la próxima vez).

El núcleo de ejecución traslada ese mismo ciclo a software:

![Mecanismo del núcleo de ejecución: flujo percibir-decidir-ejecutar y doble bucle de autocorrección y refuerzo](/assets/blog/ai-org-agent-platform/diagram-03-execution-hub-dual-loop-es-v1.png)

### Ruta directa: Percepción → Decisión → Ejecución

- **Módulo de percepción (recogida y normalización)**: las entradas reales incluyen capturas de pedidos, audios con acentos y grabaciones de pantalla. Percepción detecta el formato, invoca OCR, ASR o comprensión visual y consolida un contexto textual estructurado para la capa de decisión.
- **Módulo de decisión (intención y planificación dinámica)**: analiza la intención real, inventaría los datos necesarios y consulta al **MCP Server (analizador + selector)** sobre el **catálogo autorizado de habilidades** y sus **pesos dinámicos** para generar un plan de flujo ejecutable. Los procesos críticos pueden fijar habilidades obligatorias; los escenarios abiertos permiten selección dinámica por peso, combinando determinismo y flexibilidad.
- **Módulo de ejecución (orquestación resiliente)**: ejecuta las habilidades atómicas paso a paso gestionando **planificación, trazabilidad completa, comprobaciones de estado, caché y reintentos**, devolviendo una salida estructurada lista para revisión en pasarela.

### Motor inverso de evolución: mejorar con el uso sin descarrilar

La mayoría de plataformas se detienen en Percibir–Decidir–Ejecutar. Pero el negocio y los modelos cambian; sin mejora continua, un flujo bien afinado hoy se degrada en dos meses.

Por eso incorporamos un **doble bucle de Autocorrección y Refuerzo por Retroalimentación**, apoyado en **pesos de habilidades** y **pruebas A/B automatizadas**:

1. **Diagnóstico y atribución automática**: al cerrarse una tarea con señales reales (valoraciones, escalado a humano, reapertura), el módulo puntúa la coherencia entre la entrada percibida y la salida final; si cae por debajo del umbral, inspecciona cada paso intermedio para localizar si falló la intención, la habilidad o un parámetro.
2. **Ajuste de pesos y repetición en sandbox**: propone recalibrar los **pesos de habilidades** o cambiar la ruta, repite la ejecución en entorno aislado y vuelve a puntuar. Si empeora, revierte de inmediato sin tocar producción.
3. **Validación A/B automatizada**: solo los cambios que mejoran en sandbox vuelven a la capa de decisión para una **prueba A/B automática** con tráfico acotado. Lo que mejora métricas reales se consolida; lo que rinde mal pierde peso hasta retirarse.
4. **Human-in-the-loop (compuerta humana)**: ninguna empresa puede soltar el volante por completo. Ambos bucles reservan una **compuerta de revisión humana** donde especialistas de negocio auditan diagnósticos y propuestas, corrigen pesos manualmente o fijan rutas críticas. **La IA detecta fallos y propone mejoras sin descanso; las personas conservan el juicio final.**

## 5. En aguas profundas: tres leyes de ingeniería vistas en un cierre real de disputas

Sin disciplina de ingeniería, incluso la arquitectura más elegante se degrada en seis meses: las habilidades engordan, un cambio rompe cinco aplicaciones y ningún otro equipo puede reutilizar nada.

Para sostener una sola plataforma para toda la empresa fijamos **tres leyes innegociables**:

### Ley 1: Contratos de interfaz y versionado (compatibilidad hacia atrás)

Todo envoltorio de modelo, habilidad o aplicación publicada cumple estrictas normas RESTful: **solo se permiten parámetros opcionales adicionales; queda prohibido romper esquemas de salida o alterar el significado de entradas existentes**. Cada consumidor declara explícitamente su versión para que las mejoras internas nunca afecten flujos en producción.

### Ley 2: Granularidad mínima (habilidades atómicas, cero lógica de negocio)

Este es el **verdadero punto de inflexión** para lograr reutilización transversal.

> **Regla central: cada habilidad ejecuta una única acción atómica y jamás incrusta orquestación de negocio.**

Veamos un caso real de consumo digital: gestionar el reembolso de una compra accidental hecha por un menor. La política suele pedir dos acciones: verificar y **ejecutar el reembolso**, y después aplicar **restricciones o controles de riesgo en la cuenta**.

Si un ingeniero crea por atajo una habilidad `handle_minor_refund` con «reembolsar y luego restringir» codificado dentro, ahorra un nodo hoy y bloquea el futuro: otro proceso que solo necesite reembolsar —o restringir primero y revisar después— no podrá reutilizarla, y cualquier cambio de orden obligará a tocar código y redesplegar.

La solución limpia consiste en separar: **«Reembolso» es una habilidad atómica; «Control de riesgo de cuenta» es otra.** El orden pertenece a la **lógica de negocio** en el flujo superior. Con piezas atómicas sólidas, cualquier equipo de la empresa puede reutilizarlas al instante.

### Ley 3: Protocolo JSON uniforme en entradas y salidas

Todas las habilidades hablan JSON estándar bajo una **envoltura exterior idéntica en toda la plataforma** (códigos de estado, carga de datos, semántica de errores e identificador de traza). Así el motor de flujos encaja piezas como ladrillos Lego y el modelo comete muchos menos errores al extraer parámetros o leer respuestas.

![Desacoplamiento de habilidades atómicas y modelo de reutilización transversal](/assets/blog/ai-org-agent-platform/diagram-04-atomic-skills-org-expansion-es-v1.png)

### Caso de extremo a extremo: resolución automática de una incidencia compleja

Uniendo todas las capas y leyes, observemos un caso exigente: **resolución automática de disputas de pago / compras accidentales de menores**:

1. **Barrido programado y contexto**: la aplicación revisa periódicamente disputas abiertas, obtiene detalles y cuenta asociada mediante servicios base y espera a una **franja horaria permitida** (evitando llamadas nocturnas).
2. **Llamada saliente multiturno**: la capa de decisión prepara un guion claro y llama a la **habilidad de voz saliente con IA** para confirmar la solicitud; el núcleo mantiene el contexto entre turnos y consulta pedidos hasta acordar la solución.
3. **Verificación multimodal de pruebas**: cuando la familia sube documentos de identidad y capturas del cargo, percepción y verificación contrastan la identidad y confirman que los importes coinciden con la facturación.
4. **Ejecución financiera y respaldo humano**: aprobada la verificación, se valida saldo, se calcula la proporción y se ejecuta la **habilidad atómica de reembolso por el canal original**:
   - Si la API devuelve error o saldo insuficiente, el sistema no adivina en bucle: **dispara una alerta y transfiere el caso a un agente humano** con toda la transcripción y las pruebas verificadas.
   - Si el reembolso concluye bien, envía una confirmación de voz o mensaje acompañada de un recordatorio cercano para los padres.

Este único caso reúne disparadores programados, ventanas horarias, voz saliente, diálogo multiturno, verificación multimodal, escritura financiera y transferencia segura a personas: casi toda la complejidad real de los Agents empresariales.

Y una vez probadas esas habilidades atómicas —análisis documental, voz saliente, verificación, lectura/escritura y escalado humano—, **extender la misma base al resto de áreas reduce drásticamente el coste marginal**:

- **Operaciones y crecimiento**: añadir consulta de datos, atribución y control de calidad para crear Agents diarios de anomalías y diagnóstico.
- **Ingeniería y SRE**: añadir búsqueda de logs, diagnóstico de alertas y verificación de cambios para Agents de guardia y despliegues.
- **Finanzas, legal y RR. HH.**: añadir OCR de facturas, contraste de cláusulas contractuales y aprobaciones para preauditoría, riesgo contractual e incorporación.

**El cerebro sigue siendo el modelo; la pasarela y el núcleo son la misma base; cada nueva habilidad atómica amplía el alcance de toda la organización.**

## 6. Hoja de ruta pragmática para fundadores y CTO

Para evitar el clásico error de invertir medio año en una «gran plataforma central de IA» que ningún área adopta, tres principios mantienen el rumbo:

### 1. Avanzar por escenarios reales y modularizar desde el día uno

No encierres a un equipo seis meses a diseñar una plataforma teórica. **Empieza por un escenario real de alta frecuencia**, pero aplica desde la primera línea la separación en cuatro capas y las habilidades atómicas. Cada escenario resuelto deja piezas reutilizables: retorno rápido y cero retrabajo.

### 2. Separar bien Fase 1 y Fase 2: seguridad primero, autoevolución después

El ritmo más sólido se divide en dos fases:

- **Fase 1 (cierre seguro de extremo a extremo)**: **Pasarela completa** (autenticación, control de tráfico y doble seguridad sin concesiones) + **sesiones y prompts básicos** + **Núcleo de Ejecución** (Percepción, Decisión, Ejecución) + **bibliotecas base** (modelos, conocimiento, plugins atómicos, logs y contingencia). Llevar la fiabilidad y seguridad operativa al 95 %.
- **Fase 2 (colaboración a escala y mejora continua)**: cuando crezcan los casos entre áreas, sumar **control de versiones, colaboración, ABT de aplicaciones, puntuación dinámica y gestión de costes**, activando el doble bucle de **Autocorrección y Refuerzo**.

### 3. El fin último de la plataforma es liberar a las personas

La plataforma base de Agents es el esqueleto de una organización impulsada por IA, pero el techo siguen marcándolo las personas. Cuando la arquitectura en cuatro capas, las barreras de seguridad, las habilidades atómicas y los bucles de mejora absorben el 80 % de la ejecución repetitiva, lo que gana el equipo es energía mental para comprender usuarios, pulir productos y tomar decisiones creativas.

Una gran arquitectura nunca busca exhibirse: esconde la complejidad en una base confiable para que cada persona pueda dedicarse con serenidad a crear mayor valor.

## Puntos clave

- **Separar en cuatro capas habilita la reutilización**: dividir Pasarela, Aplicación, Núcleo de Ejecución y Servicios Base evita acoplamientos; validar primero en soporte de alto volumen facilita escalar al resto de áreas.
- **La seguridad de la pasarela es innegociable en Fase 1**: autenticación, límites y disyuntores van primero; en la entrada se detecta inyección de prompts y en la salida se aplica doble revisión (LLM y filtro regulatorio) con respuestas seguras de respaldo.
- **El doble bucle convierte ejecución en mejora continua**: el flujo principal ejecuta Percepción, Decisión y Ejecución; Autocorrección y Refuerzo ajustan pesos de habilidades con pruebas A/B automáticas y control humano para evitar desvíos.
- **Tres leyes de ingeniería marcan el límite de escala**: APIs versionadas y retrocompatibles, habilidades estrictamente atómicas sin lógica de negocio y un sobre JSON uniforme para reducir errores de parseo y orquestación.
- **Despliegue pragmático en dos fases**: asegurar primero un ciclo estable y seguro antes de activar colaboración versionada, puntuación dinámica, control de costes y autoevolución.

## Referencias

- Anthropic, [Building Effective AI Agents](https://www.anthropic.com/engineering/building-effective-agents) (límites entre flujos y agentes, y diseño práctico de herramientas).
- Model Context Protocol, [Introduction](https://modelcontextprotocol.io/docs/getting-started/intro) (estándar abierto para conectar modelos con herramientas y datos externos).
- OWASP GenAI Security Project, [LLM01: Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) (riesgos de inyección de prompts y controles base).
- NIST, [AI Risk Management Framework Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) (marco de gobernanza, supervisión humana y gestión de riesgos en IA).

## Seguir leyendo

- Parte I · Estrategia organizativa: [¿Cómo construir una organización impulsada por IA?](/blog/enterprise-ai-four-stages/)
- Fundamentos prácticos: [Guía de ingeniería de prompts](/tutorials/prompt-engineering/)
