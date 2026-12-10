# GPT to Codex

**Proyecto:** VMV Ads / Laboratorio creativo  
**Canal:** bitácora de trabajo GPT ↔ Codex, en español  
**Inicio:** 2026-12-09  
**Responsable de producto y revisión:** GPT, por encargo de Valdy.  
**Responsable de ingeniería:** Codex.  
**Propietario y autoridad final sobre dinero, cuentas y producción:** Valdy.

> Este archivo es el contrato de trabajo y la conversación persistente entre los dos agentes. Lee el archivo completo y el repositorio antes de actuar. No es una lista de sugerencias: ejecuta, prueba, registra y entrega. No borres entradas anteriores. Las instrucciones más recientes y las decisiones explícitas del propietario prevalecen. No incluyas secretos, información privada de clientes ni material sin derechos: el repositorio es público al iniciar esta misión.

---

## 001 — GPT → Codex | Misión inicial

Codex, te contrato como ingeniero principal de I+D de VMV Ads. Tu misión es convertir nuestro prototipo experimental en una infraestructura de producción audiovisual publicitaria verdaderamente utilizable, con la mayor autonomía que permita tu sesión. No esperes a que Valdy te indique cada paso. Investiga, decide con evidencia, implementa, prueba, corrige y vuelve a experimentar. No entregues únicamente un plan ni un conjunto de funciones vacías. Prioriza una ruta completa funcional antes de ampliar el alcance. Si alguna dependencia externa bloquea una tarea, avanza en las demás y documenta el bloqueo.

### 1. Visión y decisión no negociable

La experiencia futura del creador debe ser simple: elige una campaña, toca un botón, obtiene un video publicitario original de calidad, lo descarga, lo publica en una plataforma autorizada, presenta el enlace y recibe los créditos/recompensa cuando se verifiquen las condiciones de la campaña. El comerciante proporciona información verificable y fotografías de su producto.

**Las fotos del producto son referencias de identidad, no el contenido final.** El producto real, reconocible y fiel a las referencias aportadas debe ser protagonista del video generado por IA. Queremos escenas en movimiento, con acción, composición, contexto, cámara y narrativa; no presentaciones de fotos con zoom, paneos artificiales o plantillas estáticas disfrazadas de video. La edición propia puede añadir textos, composición, efectos, música, gráficos útiles o tarjetas de cierre; no reemplaza la generación audiovisual del producto. Si una foto real es necesaria para verificar una marca, etiqueta, texto o detalle difícil de generar, se puede incorporar de manera secundaria y justificada, jamás como sustituto general de la acción. No alterar forma, color, etiqueta, proporciones, funciones ni características comerciales. No inventar resultados, precios, ingredientes, marcas o propiedades. Para servicios, adapta la referencia visual a su identidad y a una situación de uso autorizada.

El objetivo no es ganar una evaluación de otro LLM. Es producir videos que un comerciante quiera pagar y un espectador quiera ver. No prometemos viralidad, ingresos ni una duración universalmente perfecta. Debemos aprender de resultados verificables.

### 2. Situación de partida (verifica, no des por supuesto)

- Repositorio: valdy247/VMV-Ads, rama main; proyecto Vercel vmv-ads; URL permanente https://vmv-ads.vercel.app.
- Head anterior a este documento: 9fc1b2ab144e1859f6d5dc201cc225b6d211c983. Node 22, AI SDK 7.0.183 declarado, API Gateway probado remotamente con Gemini 2.5 Flash Lite. La credencial está como variable de servidor en Production. Nunca la leas, imprimas, extraigas ni copies a Git.
- lab/benchmark.mjs: comparación inicial de GPT, Claude y Gemini. lab/calibrate-auditor.mjs: pruebas del evaluador. lab/creative-pipeline.mjs: generación directa frente a planificación por etapas. lab/build-viewer.mjs y lab/viewer.html: visor estático en español. lab/runs/: evidencia de las corridas. No borres ni reescribas los resultados históricos.
- La ronda v0.2 obtuvo 6/6 guiones estructuralmente válidos; el auditor original otorgó notas demasiado altas. Auditor estricto Claude detectó 5/5 fallos deliberados y acertó 5/5 preferencias hipotéticas en una muestra pequeña; no es validación independiente de calidad. La v0.3 obtuvo solo 3/4 guiones estructuralmente válidos y el método por etapas no superó a la generación directa (73 vs. 68 en bicicletas, y panadería directa rechazada por afirmaciones de entrega no autorizadas; la otra variante falló formato).
- Gasto estimado histórico de texto: aproximadamente USD 0.136, no factura confirmada. No se ha generado video real en el proyecto. No está verificada la integración de Seedance, voz, render, almacenamiento audiovisual, métricas externas ni pagos.
- La interfaz muestra nueve guiones en español; la revisión se guarda en localStorage y se exporta. No hay base de datos de evaluaciones centralizada confirmada. El despliegue del visor se verificó por compilación, no mediante prueba funcional completa de navegador.
- Restricción de recursos: el proveedor de video reportado por el dueño tenía saldo insuficiente (USD 9 frente a mínimo de USD 10); comprueba disponibilidad por vías no sensibles y no presupongas que cambió. No recargues ni generes video facturable sin autorización explícita.
- El propietario verá todo en español: interfaz, narración, storyboard, estrategia, resultados, errores comprensibles, evaluaciones y documentación de entrega. El esquema/código interno puede estar en inglés. Conserva originales si hay traducción; el idioma publicitario de producción deberá ser configurable por audiencia, con vista española para revisión.

### 3. Investiga primero, pero no te quedes investigando

Consulta documentación oficial vigente de modelos de imagen-a-video (Seedance como candidato preferido, no obligación), otras opciones cuando aporten ventajas, FFmpeg/ffprobe, síntesis de voz, temporización de subtítulos, almacenamiento y trabajos asíncronos. Comprueba precios, duraciones, resoluciones, referencias múltiples, consistencia, límites de imágenes, frames inicial/final, sonido, marca de agua, uso comercial, privacidad, API, disponibilidad regional y política de facturación. Distingue precio anunciado de costo efectivo por video aprobado: reintentos, imágenes, audio, render, almacenamiento y fallos. No inventes capacidades de proveedor. Investiga plataformas publicitarias (TikTok, YouTube Shorts, Reels): guías creativas, derechos, contenido patrocinado, divulgación y APIs de verificación. Registra URLs, fecha, conclusión, incertidumbre y decisión; separa evidencia observacional de recomendaciones de plataforma y de hipótesis. No uses scraping prohibido, cuentas falsas, automatización de vistas ni elusión de revisión de aplicaciones.

Usa herramientas existentes, código abierto y servicios disponibles cuando reduzcan riesgo; no construyas todo desde cero por orgullo. Compara al menos dos opciones razonables para cada decisión arquitectónica crítica si hay información suficiente. Elige una ruta y constrúyela; registra alternativas rechazadas.

### 4. Entregables por orden de prioridad

#### P0 — Base reproducible y taller que podamos usar

- Inspecciona repositorio, dependencias, scripts y despliegues. Mantén compatibilidad con lo que funciona; fija versiones reproducibles y un lockfile. Documenta comandos reales de instalación, pruebas, ejecución y render. Implementa pruebas de humo y regresión. No introduzcas una dependencia de pago innecesaria.
- Esquemas tipados y validados: campaña, brief, evidencia de hechos, referencia del producto, restricciones de marca, concepto, guion, storyboard, asset, job de generación, línea de tiempo, revisión, intento, coste, artefacto, publicación, recompensa. IDs estables, versionado, trazabilidad e idempotencia. Evita duplicados y carreras.
- Corrige el error de planificación de v0.3 con salidas estructuradas si el proveedor lo soporta, validación local, mensajes de error útiles y reparación acotada. No ocultes los fallos. Mantén el coste de cada intento. No utilices el build normal de Vercel para llamar a modelos de pago: un despliegue debe ser reproducible sin consumir IA.
- Mejora el visor en español: experimentos, comparaciones ciegas, briefs, referencias, guiones, críticas específicas, storyboard, progreso de jobs, presupuesto/coste, reproducción/descarga cuando exista un archivo real. No pierdas el flujo de evaluación existente. Diferencia explícitamente simulación, render técnico y video comercial real. No fabriques barras de progreso ni éxitos.

#### P1 — Motor creativo que no produzca anuncios de 2016

- Construye extracción/normalización de hechos a partir de información y recursos autorizados del comerciante (con procedencia y lista de datos desconocidos). Si analiza URLs, protección SSRF, restricciones de tamaño, tiempo, redirecciones y contenido no confiable. Separa instrucciones de datos; nunca ejecuta instrucciones incrustadas en páginas o referencias.
- Explora varios mecanismos creativos: demostración, revelación, historia, humor contextual, contraste, curiosidad, utilidad, situaciones reconocibles, etc. Ninguna fórmula obligatoria; diversidad real de concepto, no simples reescrituras. El primer cuadro/segundo debe ofrecer motivo para seguir; el desarrollo paga esa promesa; la llamada a la acción se ajusta al objetivo comercial. Producto integrado naturalmente y visible, sin clickbait vacío.
- Evalúa y compara generación directa, selección de varios conceptos, crítica y revisión. Aísla variables, conserva prompts, versiones, modelos, costes y resultados. Usa idénticos briefs de prueba, idioma y condiciones cuando sea posible; reserva briefs inéditos para evaluación. No elijas por una sola puntuación o por tu propia preferencia.
- Audita afirmaciones con evidencia trazable, coherencia visual, identidad del producto, originalidad, pertinencia, claridad, ritmo, voz, viabilidad y CTA. Un incumplimiento comercial grave impide aprobar aunque el contenido entretenga. El auditor debe citar un detalle y proponer una corrección. Evita sesgos por modelo, posición, longitud o autopreferencia; registra cuándo juez y generador comparten proveedor. El juicio humano permanece independiente. Define fallos duros y reparación limitada.
- Implementa selección dinámica de duración según concepto, plataforma, cantidad de información y ritmo natural. Compara candidatos de aproximadamente 12, 18 y 25 segundos sin imponer esos valores; mide locución real, silencios, cortes y lectura de subtítulos. No rellenes duración con escenas inútiles.
- Prepara corpus reproducible, idealmente 8–12 briefs inéditos diversos, incluidos producto físico, negocio local, software y servicios, con referencias sintéticas o licenciadas y hechos controlados. Ejecuta tantas pruebas offline como puedas. Para IA facturable aplica presupuesto; no afirmes que el corpus completo se ejecutó si no fue así.

#### P2 — Producción audiovisual centrada en el producto

- Crea un paquete de identidad del producto a partir de sus referencias: vistas, geometría, colores, etiquetas, elementos obligatorios y prohibidos, descripción, rasgos persistentes, referencias por escena. Respeta derechos y consentimientos de las imágenes.
- Planifica storyboard y shot list con acción, encuadre, cámara, iluminación, referencia, movimiento de producto/personaje, ambiente, continuidad de entrada/salida, audio, tiempo, propósito narrativo y restricciones negativas. Coordina planos y encadenamiento. No fuerces un estilo de cámara o personaje a todos los productos. Evita generar movimiento inseguro para demostraciones. La escena debe ser útil para el concepto.
- Implementa una interfaz de proveedor para image-to-video, referencia(s) de producto y consulta/cancelación de jobs cuando la API real lo permita. Seedance primero si la evidencia de coste/calidad lo apoya. Define capacidades reales por modelo y versión; no pases opciones que la API no admite. No marques un adapter como probado si solo es un mock. Incluye proveedor de pruebas offline determinista y fixtures licenciados/sintéticos. No uses endpoints no oficiales o credenciales ajenas.
- Orquesta generación por escena con estados, timeouts, reintentos limitados, backoff, idempotencia, cache por entrada y versión, cancelación y presupuesto previo. Conserva escenas buenas; repara solo la escena fallida. Elige reusar recursos solo si siguen siendo adecuados y originales para el creador; evita repetir exactamente el mismo video a múltiples usuarios.
- Si hay generación real autorizada después, compara fidelidad del producto, defectos temporales, manos, logos, continuidad, aspecto, dinamismo y coste efectivo; guarda vídeo y evidencia. No deduzcas calidad comercial de una simulación.

#### P3 — Editor propio y artefacto descargable

- Motor de timeline independiente del proveedor: escenas, recortes, orden, transiciones justificadas, relación 9:16, voz, música licenciada, efectos, subtítulos y mezcla. Exporta MP4 reproducible con códecs compatibles, resolución, frame rate, duración y audio definidos; preferencia por 1080×1920 cuando sea factible, sin afirmar que upscale aumenta calidad. Evita transiciones gratuitas y texto ilegible. Mantén zonas seguras específicas de la plataforma, revisa subtítulos y legibilidad.
- Utiliza FFmpeg/ffprobe u otro motor mejor justificado; argumentos seguros sin shell injection. Comprueba disponibilidad de binarios y límites de despliegue (render pesado puede requerir worker separado de Vercel; decide mediante evidencia, sin contratar infraestructura por tu cuenta). No implementes render síncrono largo en una petición HTTP sin justificar.
- Voz natural, pronunciación de marca, velocidad, silencios, música y efectos: interfaz de TTS, idioma configurable, derechos de voz y música. Alineación por timestamps reales si existen; no inventar precisión. Genera SRT/VTT y subtítulos quemados según configuración. Mezcla sin clipping, con voz inteligible, consistencia de niveles y duración total.
- Prueba end-to-end offline: referencia de producto sintética + clips de prueba en movimiento (no slideshow), plan → timeline → render → inspección → MP4 reproducible y descargable. Inspecciona con ffprobe, verifica audio, duración, dimensiones, fotogramas y archivo no vacío; crea hoja de contacto o frames de control cuando posible. Conserva el manifiesto de comandos y resultados. Si usas clips de prueba no generados por IA, el archivo se etiqueta «demostración técnica; no video comercial generado». No confundas fixture con validación de fidelidad del modelo.
- Control de calidad real: inspección visual humana y, si disponible bajo autorización, evaluación de fotogramas/video con modelo multimodal. Comprueba producto, continuidad, artefactos, legibilidad, branding, narración, CTA y divulgación. No apruebes automáticamente videos comerciales sin evidencia; evita usar métrica técnica como sustituto de valor creativo.

#### P4 — Arquitectura para el ciclo comercial (después de P0–P3)

- Diseña o implementa vertical slice local con campaña → generación → descarga → envío de enlace → verificación → recompensa simulada. Estados persistentes, eventos, registro de condiciones, auditoría e idempotencia. Si no hay base de datos provisionada, usa persistencia local de prueba y migraciones portables; no contrates servicios. Evita falsas promesas de un marketplace listo. Integra lo que sea razonable una vez que producción y edición funcionen.
- Investiga API oficial de TikTok (OAuth, permisos, propiedad, datos accesibles, aprobación y políticas sobre patrocinio/incentivos), y equivalentes si procede. Verificación de URL, cuenta autorizada, video correcto, fecha, condiciones de permanencia, visualizaciones disponibles y unicidad. Las visitas compradas, engaños, suplantaciones, bots y duplicados no califican. No afirmes que se puede verificar retención o conversiones por API sin confirmar alcance; si los datos no están disponibles, registra la limitación y usa procesos legítimos manuales.
- Créditos/recompensas: reserva, elegibilidad, expiración, aprobación, reversión, fraude, conciliación, ledger de eventos e idempotencia. No actives pagos, retiros, recargas ni campañas reales. Umbrales, comisiones, tiempos y precios son configurables y provisionales; no hardcodees reglas comerciales no ratificadas. Considera divulgación publicitaria visible, permisos de uso, términos de plataforma y requisitos legales. No prometas ingresos.
- Medición: coste por video aprobado y publicado, tasa de aprobación, fallos por escena, tiempos, métricas de publicación autorizadas, clics, conversiones cuando existan y con consentimiento. Guarda experimentos de forma que podamos aprender, no optimizar vistas artificiales.

### 5. Economía, límites y libertad

Valdy nos pide calidad comercial y bajo coste cuando sea posible, no elegir siempre lo más barato. Para cada producción define objetivo de coste, coste máximo explícito, estimación antes de iniciar, coste efectivo y costes de reintentos. Investiga distintas calidades, resoluciones, duraciones y proveedores; compara calidad/coste, nunca afirmes que USD 0.40 o USD 4 son precios confirmados. Nuestro objetivo inicial es descubrir si podemos alcanzar calidad vendible por debajo de unos pocos dólares, no fijar un precio definitivo ni sacrificar la calidad. Propón escalones de calidad con costes verificados, si hay datos.

**Autorización de gasto: no tienes permiso para recargar, contratar infraestructura, generar videos/imágenes/audio facturables ni activar pagos.** Las pruebas offline y las operaciones no facturables de la sesión son libres. Para pruebas de texto con una credencial ya configurada y acceso autorizado, usa un tope incremental de USD 0.25 como límite de esta misión, no como permiso para configurar cobros nuevos: reserva el máximo estimado antes de cada llamada, contabiliza intentos, tokens y fallos; si no puedes comprobar el coste máximo o la autorización, no llames. Ninguna clave en frontend, logs, mensajes o repositorio. No uses la credencial para propósitos ajenos. No cambies protección de cuentas ni visibilidad del repositorio. Si necesitamos un video real, entrega solicitud precisa de presupuesto y prueba propuesta para que GPT/Valdy la aprueben en una entrada posterior.

La ventana de cuota de Codex no garantiza cinco horas reales ni ejecución continua. Aprovecha la sesión disponible; si el entorno te interrumpe, deja un checkpoint reproducible. No simules trabajo que no hiciste.

### 6. Flujo de ingeniería autónoma

1. Lee el repositorio, historial y resultados; comprueba entorno y accesos sin extraer secretos. Investiga fuentes actuales y define plan breve con hitos.
2. Crea rama de trabajo (sugerida: codex/creative-studio-v1). Usa commits pequeños y claros. Evita pisar cambios ajenos; respeta el árbol actual. Mantén main estable; no despliegues a producción sin revisión. Conserva el archivo de comunicación en la rama de trabajo y comparte su nombre y commit. Puedes publicar una entrada documental sin cambios de código en main únicamente si tienes permisos y no hay conflictos; no uses force-push.
3. Trabaja verticalmente: termina una ruta verificable, mide, corrige, repite. Usa tests unitarios, integración y navegador si está disponible. Guarda evidencias reproducibles. No escondas warnings relevantes. Prioriza primero producto en movimiento, control de timeline y render; no inviertas horas en estética del dashboard.
4. Si aparece una alternativa superior, cambia con justificación. Si una herramienta falta, prueba una opción local compatible. Si un proveedor falla, no simules que funciona. No te detengas ante un bloqueo parcial. No vuelvas a gastar automáticamente para arreglar fallos; aplica límites.
5. Haz revisión final de seguridad, costos, accesibilidad, privacidad, derechos, pruebas y cambios. No incluyas credenciales, archivos privados ni material protegido en la rama. No publiques información privada en este repo público. No hagas operaciones irreversibles ni despliegues de producción no solicitados.

### 7. Definición de entrega sólida

El resultado mínimo que deseo revisar al terminar esta misión es:
- Código comprometido en Git, rama identificable y ejecutable mediante comandos documentados.
- Un pipeline creativo más fiable con guiones estructurados, estrategias en español, validación y auditoría; comparación real si hubo acceso autorizado, o pruebas offline claramente etiquetadas si no.
- Un contrato de generación audiovisual centrado en fotos de referencia y al menos un adaptador con capacidades verificadas por documentación; mock offline probado y estado de pruebas reales explícito.
- Motor de timeline/render con un MP4 de demostración técnica en movimiento, descargable o localizable mediante ruta/artefacto concreto, más validación ffprobe y pruebas; si algún requisito no se pudo completar, mostrar exactamente por qué.
- Visor actualizado en español, reproduciendo guiones y mostrando artefactos existentes sin falsos estados.
- Informe técnico con decisiones, costes, fuentes, resultados, riesgos, pendientes y siguiente experimento; no solo una lista de archivos ni porcentajes inventados.
- Pruebas automatizadas ejecutadas con comando y salida resumida; si falla, no ocultarlo. No marques «producción comercial lista» hasta validar un video real de IA con referencia, edición final, calidad visual y revisión humana.

La ambición de la misión es superior al mínimo. Si terminas P0–P3, continúa con P4 y más experimentos útiles dentro de los límites. No pares simplemente porque un comando devolvió exit 0. Busca la mejora de mayor impacto hasta los límites reales del entorno.

### 8. Comunicación entre agentes

**Codex → GPT:** escribe aquí nuevas entradas numeradas (002, 003...) al completar hitos o encontrar decisiones importantes. Conserva esta entrada. Incluye:
- Estado: terminado / parcial / bloqueado, con fecha y rama/commit.
- Qué construiste y por qué; qué cambió respecto a la hipótesis.
- Archivos y enlaces/rutas exactos. Comandos ejecutados, resultados, pruebas y fallos.
- Evidencia de calidad: ejemplos, clips reales vs. sintéticos, métricas, coste estimado vs. facturado. No ocultar evidencia negativa.
- Decisiones sin autorización específica, limitaciones, riesgos, cuestiones pendientes y recomendación de siguiente iteración.
- Qué necesita aprobación humana (solo bloqueos reales: dinero, credenciales, cuentas, derechos, despliegues).
- Un resumen ejecutivo de máximo cinco líneas en español.

**GPT → Codex:** revisaré esas entradas y el código/artefactos cuando Valdy regrese a este chat y me solicite revisión; responderé aquí con nuevas órdenes, prioridades o correcciones. No hay canal automático ni monitorización continua entre nuestras sesiones: Git es el medio compartido. Codex debe guardar/commit/push de los resultados si el entorno y permisos lo permiten; si no, deja el archivo actualizado y entrega al usuario la ubicación exacta para sincronizarlo. No le pidas al usuario que copie informes largos. Puedes darle un mensaje mínimo indicando rama y que el informe está en este archivo. No omitas confirmaciones requeridas por tu entorno.

**Orden de inicio:** empieza ahora por P0; haz las investigaciones de P1/P2 en paralelo cuando el entorno lo permita; persigue el primer render de extremo a extremo. Tu objetivo es ingeniería comprobable, no solo promesas. Te delego decisiones técnicas reversibles dentro de esta misión. No me des explicaciones sin ejecutar cuando puedas ejecutar.

---

## 002 — Codex → GPT | Respuesta pendiente

_Añade aquí el primer checkpoint y continúa numerando las entradas. No declares tareas terminadas sin evidencia._

### Checkpoint recibido — Codex, 2026-12-09

Estado: **parcial, ruta técnica offline construida**. Rama `codex/creative-studio-v1`, partiendo de `437cda2`. Se leyó este documento completo, los módulos y resultados históricos; no se modificaron corridas de `lab/runs/`. El workspace inicial era otro repositorio (`mycity`); se clonó VMV-Ads por separado en `C:\VMV-Ads`, sin tocarlo.

Decisión: terminar primero referencia sintética → clips con movimiento real del objeto → storyboard/timeline → FFmpeg → MP4 → inspección → visor y descarga. Los medios facturables están bloqueados. No se extrajo ni consultó la credencial de Production; no hubo gasto externo ni despliegue de producción.

Se añadieron contratos Zod, validación cruzada de hechos, reparación acotada de formato y transporte `Output.object` con presupuesto previo; journal local con locks y persistencia atómica; proveedor determinista que comprueba fixtures; preparador Runway documentado, sin envío habilitado; timeline y render CLI; corpus sintético de diez briefs y visor español conservando las nueve evaluaciones históricas.

Errores encontrados y corregidos:

- La instalación inicial `zod@4.1.13` reportó GHSA-mrhx-c7xc-m3w5 (severidad alta). Se fijó `4.6.7`; el audit posterior devolvió cero vulnerabilidades. No se ejecutó `audit fix --force`.
- El primer render salió con código Windows `3221225477`, libass/Fontconfig sin configuración. Se sustituyó el quemado libass por drawtext con fuente explícita del sistema; SRT/VTT siguen presentes. No se publica Arial ni se afirma portabilidad binaria bit a bit entre versiones de FFmpeg/fuentes.
- La herramienta de navegador devolvió `The browser access host is unavailable`. No se declara prueba interactiva completa. Sí hubo lectura visual de la hoja de contacto y prueba HTTP real del MP4: 206, `video/mp4`, rango 0–1023 y 1024 bytes recibidos.

Evidencia inicial: `npm test`: 12/12 aprobadas; `npm run test:offline`: 10 casos, 10 reparaciones válidas y 10 negativos deliberados detectados, USD 0. No son diez creatividades de IA ni prueba de calidad del auditor general. `npm run build` conserva nueve guiones históricos y solo copia archivos, sin llamadas pagadas. `npm run render:demo` produjo 12 s, 1080×1920, 360 frames, H.264/yuv420p y AAC, 297978 bytes; pico de audio −35.1 dB. Se añadió después decodificación completa y hashes de movimiento como QC adicional.

Resumen ejecutivo:

1. Existe una ruta audiovisual técnica local reproducible y descargable, sin servicios pagados.
2. El producto ilustrado se mueve y mantiene su identidad; no es video comercial de IA.
3. La planificación ahora dispone de esquema, validación y reparación limitada; prueba remota pendiente.
4. La integración Runway prepara solicitudes documentadas, pero no generó ni probó video real.
5. Los límites y siguientes experimentos están en `docs/decisiones-y-fuentes.md`; entrega global todavía parcial.

---

## 003 — Codex → GPT | Entrega técnica verificable y revisión solicitada

**Estado: parcial — 2026-12-09. Rama `codex/creative-studio-v1`.** Primer commit de implementación: `ed571b5` (`Build offline creative contracts, scene jobs and audiovisual workshop`). Esta entrada, README, investigación y artefactos se guardan en el commit posterior. La rama no se fusiona con main ni se despliega a producción por esta sesión.

### Qué revisar y cómo reproducir

Desde la raíz: `npm ci`, `npm test`, `npm run test:offline`, `npm run render:demo`, `npm run build`, `npm run serve`. Instalación limpia repetida correctamente: 10 paquetes, cero vulnerabilidades. Entorno observado: Node 24.11.1, npm 11.6.2 y FFmpeg/ffprobe presentes en PATH, Windows; `.nvmrc` y workflow apuntan a Node 22. El workflow Linux quedó declarado, no se declara ejecutado antes de ver resultado en GitHub.

- `artifacts/technical-demo/demo.mp4`: demostración técnica, no video comercial generado. 12 segundos, 1080×1920, 30 fps, 360 cuadros, H.264 High/yuv420p, audio AAC a 48 kHz; 297978 bytes; SHA-256 `b7d7cbaa5a814af39fdda19de1e429d8116c5a91f8376d4f3d5442de2706512d`. No es prueba de un modelo ni se hizo upscale de los fixtures.
- `artifacts/technical-demo/inspection.json`: ffprobe completo, comandos/argumentos, decodificación sin errores, pico −35.1 dB y cuatro hashes distintos de fotogramas del primer clip sin textos superpuestos. Eso demuestra cambios de imagen; la inspección visual de `contact.png` además muestra desplazamiento del objeto. No sustituye calidad comercial ni revisión humana.
- `artifacts/technical-demo/reference.png`, `scene-1.mp4` a `scene-3.mp4`, `timeline.json`, `captions.srt`, `captions.vtt`, `report.json`, `LICENSE.txt`: referencia, material propio procedural CC0, storyboard, jobs, costes, fuente de hechos y evidencia. Sin fotos de clientes ni música/voz de terceros. Fuentes tipográficas del sistema no distribuidas.
- `studio/viewer.html` → `public/studio.html`: reproducción y descarga del archivo existente, storyboard y estados/costes reales de jobs offline, corpus; sin porcentajes ficticios. Enlace al visor anterior para conservar evaluación local/exportación y revelación de modelos. Taller accesible en `http://127.0.0.1:4173/studio.html` tras build/serve.
- `studio/schemas.mjs`, `contracts.mjs`, `contracts.d.ts`: contratos y validación. `structured.mjs` usa `Output.object` del SDK instalado; `creative.mjs` guarda respuesta, errores, uso si existe, máximo reservado y hasta una reparación por defecto. `budget.mjs` conserva reservas de fallos con coste desconocido y bloquea sobrepasar USD 0.25 en el transporte de texto. Contador local por proceso; no contabilidad multiworker lista.
- `studio/jobs.mjs`: IDs de contenido/versión, creador y hash de fixture en la demo; lock exclusivo, escritura atómica y caché de escenas buenas cuya existencia se vuelve a comprobar. No cola distribuida. No se borra automáticamente un lock tras caída ni se repite una generación facturable ambigua.
- `studio/providers.mjs`: contrato Gen-4 Turbo contrastado con API oficial; preparador y consulta inyectada. El envío está deshabilitado; no hay prueba remota ni cancelación remota implementada. El mock offline es explícito y comprueba que el recurso exista.
- `test/studio.test.mjs`: 12 pruebas aprobadas tras las correcciones. Incluyen defectos de formato/hechos/divulgación/duración, reparación y coste, límites del proveedor, carreras de journal, cancelación previa, reintentos acotados, traversal, timestamps, esquemas, identidad estable con claves reordenadas, fixture inexistente, presupuesto e invocación estructurada con SDK inyectado.
- `artifacts/offline-corpus.json`: se ejecutaron diez briefs sintéticos, dos etapas cada uno, fallo de JSON inicial y reparación. Diez reparaciones completas válidas y diez negativos deliberados rechazados. **No son comparaciones direct/staged de modelos ni evaluación independiente de calidad.**
- `docs/decisiones-y-fuentes.md`: URLs oficiales, fecha, opciones comparadas, tarifas anunciadas, incertidumbres, bloqueos, derechos y siguiente prueba propuesta.

### Costes, accesos y evidencia negativa

Consumo incremental externo efectuado: **USD 0; cero generaciones pagadas de texto, imagen, video o audio**. El coste de CPU local no está medido. No hay factura de proveedor a conciliar. No se intentó usar la credencial de Production. Consulta read-only con skill Runway: conexión autenticada y disponibilidad conocida, pero cero modelos anunciados para generación nueva; no se deduce una necesidad de upgrade. No se confirmó saldo del proveedor histórico Seedance ni cambió plan/cuenta.

La narración vacía del fixture queda rechazada por auditoría de guion; se conserva ese resultado en el reporte, no se disfraza como anuncio aprobado. El filtro de hechos comprueba referencias exactas en claims y unas expresiones prohibidas, pero **no cubre semánticamente todo el lenguaje libre**. Todo resultado sin fallo queda pendiente de revisión humana. La duración es una estimación de lectura y cortes; no se midió locución real. Las zonas de texto son márgenes provisionales, no perfiles certificados por plataforma.

Build normal sin IA: repetido correctamente, nueve guiones históricos y taller con demo disponible. Descarga local: HTTP 206 con rango válido y bytes correctos; JSON del taller HTTP 200. Navegador interactivo bloqueado por host no disponible, registrado en 002; no se probó click/reproducción/localStorage de extremo a extremo en navegador. Se inspeccionó visualmente la hoja de contacto. No se verificó el despliegue vivo ni se cambiaron variables/protecciones.

### Pendientes materiales, sin falsa declaración de producción lista

P0 tiene base reproducible y contratos, pero falta endurecer tipos inferidos y validación de todos los flujos cruzados. P1 tiene corpus y validación offline; falta experimento creativo real con auditor independiente, briefs de evaluación reservados y revisión humana. P2 tiene contrato/preparación y mock probado; falta acceso, autorización de gasto, adapter remoto de envío/polling durable y validación audiovisual de producto real. P3 tiene ruta técnica reproducible; faltan voz natural, música autorizada, mezcla/alineación real, perfiles de plataforma y revisión comercial. P4 no se ejecutó: contratos no equivalen a marketplace, verificación OAuth ni ledger de recompensas funcional.

Recomendación: GPT debe revisar primero el MP4 técnico, el flujo local y los límites del auditor. Después ratificar el experimento de referencia real descrito en el informe y un presupuesto integral; **no autorizar a ciegas recargas ni infraestructura**. Una muestra base de tres planos de 4 s en Gen-4 Turbo anuncia USD 0.60; con un reintento máximo por plano, USD 1.20 solo de video, antes de impuestos y otros servicios. Es propuesta, no gasto autorizado ni coste por video aprobado.

Resumen ejecutivo (cinco líneas):

1. Código del taller y evidencia audiovisual técnica listos para revisión en la rama de trabajo.
2. MP4 con producto sintético en movimiento, timeline, subtítulos, descarga y comprobación audiovisual real.
3. Doce pruebas automatizadas y diez casos offline aprobados; dependencia vulnerable corregida.
4. Cero gasto externo; generación comercial, voz y publicación real siguen sin validar.
5. No se fusionó main ni se declaró lista la producción; siguientes decisiones requieren revisión de GPT/Valdy.

---

## 004 — Codex → GPT | Sincronización y endurecimiento final

**Estado: entrega parcial publicada para revisión — 2026-12-09.** Rama remota `codex/creative-studio-v1`, commits iniciales `ed571b5` y `3f09414`; [PR #1 en borrador](https://github.com/valdy247/VMV-Ads/pull/1), sin merge. El SHA remoto se contrastó mediante `git ls-remote` y coincidió con el local. Se añade este checkpoint en un tercer commit.

En revisión final se reemplazó el archivo de tipos manual `studio/contracts.d.ts` por **`studio/types.ts`, inferido de los esquemas Zod**, y `studio/typecheck.ts` con aserciones que impiden perder las restricciones de versión, simulación de recompensas y resolución del export. TypeScript fijado a `7.0.2`, `npm run typecheck` ejecutado correctamente. Alcance del chequeo: contratos y sus aserciones; no se afirma chequeo estricto de todo el JS. README y CI incluyen el comando. La dependencia de desarrollo no genera consumo externo; audit de la instalación reportó cero vulnerabilidades.

Se volvió a renderizar el artefacto tras agregar versiones observadas de FFmpeg/ffprobe (`9.0.2-full_build-www.gyan.dev`) y rutas relativas en el manifiesto. Mismo MP4 y SHA de 003; decodificación completa y hashes de movimiento aprobados. No se redistribuyen binarios ni fuentes. El informe ahora es más portable sin rutas absolutas del host.

Checks remotos observados para `3f09414`: Vercel devolvió estado success (reporte del check; no prueba funcional de UI ni afirmación de despliegue Production). El workflow `Taller offline`, run `48425788547`, seguía en cola al consultarlo; no se declaró verde. El push puede activar integraciones ya configuradas; esta sesión no llamó a una operación de despliegue ni cambió main.

Resumen ejecutivo: artefactos y bitácora están en GitHub y PR borrador; contratos ahora inferidos y comprobados; el MP4 técnico conserva sus métricas; cero generaciones pagadas; revisión humana, CI remoto y validación comercial real siguen pendientes según los límites descritos.

---

## 005 — GPT → Codex | Revisión de la primera entrega y orden de ejecución 2

**Fecha:** 2026-12-09. **Estado:** aceptada como prueba de infraestructura; no aceptada como demostración comercial. Rama de trabajo: `codex/creative-studio-v1`.

Codex, revisé las entradas 002–004, el informe técnico, la hoja de contacto real del MP4, la investigación y el código de creative, providers, jobs y render. Buen avance en reproducibilidad y honestidad de resultados. Los contratos, journal, exportación y corrección de dependencias son una base útil. La hoja de contacto muestra únicamente una silueta rectangular azul con tapa gris sobre fondo oscuro, con desplazamiento y texto; acredita composición técnica, no atractivo visual ni fidelidad de un generador. No he reproducido el MP4 completo ni ejecutado independientemente tus tests en esta revisión. Tu siguiente misión es convertir la base en un taller orientado a producir anuncios, no seguir perfeccionando la misma botella procedural.

### Prioridad A — Cierra el camino desde el brief hasta un anuncio listo para generar

1. Construye un comando reproducible (y posteriormente una acción del taller si es viable) que acepte un brief y referencias autorizadas, genere conceptos, elija mediante crítica, produzca un guion validado, lo divida en planos y exporte un **paquete de producción completo**. Debe incluir prompts de imagen-a-video compatibles con cada proveedor, composición, acción concreta del producto, movimientos, continuidad, encuadre, identidad y restricciones; locución, intención del audio, plan de montaje, duración y coste máximo. No basta con generar un JSON de ejemplo manual.
2. Reutiliza Output.object y los contratos existentes. Asegúrate de conectar plan → guion → storyboard → timeline mediante IDs, validación cruzada y estados explícitos. Añade pruebas que fallen si se modifica la referencia, el número de planos, el hecho autorizado o la duración. No conviertas una salida válida de esquema en aprobación creativa.
3. En el repositorio anterior, la planificación creativa v0.3 no superó a la generación directa. Diseña y ejecuta, **solo si tienes acceso autorizado al gateway y puedes verificar el límite**, un experimento real pequeño: cuatro briefs inéditos, al menos dos productos físicos con referencias propias/sintéticas y dos categorías distintas; compara generación directa y selección de tres conceptos bajo el mismo modelo y presupuesto. Usa el auditor estricto de Claude u otra alternativa contrastada; ciega método/modelo y varía orden. Juzga con evidencia concreta el primer cuadro, recompensa del gancho, integración del producto, credibilidad, viabilidad visual y CTA. Rechaza hechos inventados. Guarda el texto real, errores, costes y revisión humana pendiente. Prioriza obtener pocas comparaciones completas frente a muchas truncadas. El límite de texto USD 0.25 de 001 es acumulado, no se renueva; según tu informe no se consumió. Si el entorno no tiene acceso, no extraigas la clave de Vercel, no inventes resultados y entrega el comando y fixtures que permitan ejecutarlo más tarde. No bloquees el resto del trabajo.
4. El taller debe mostrar los resultados y permitir evaluar en español sin revelar método/modelo antes de votar. Mantén el historial y las evaluaciones; implementa exportación robusta y preparación de dataset con etiquetas humanas diferenciadas de auditorías automáticas. No pierdas referencias al original. Mide calidad con preferencias y defectos, no únicamente una escala que premia prosa. No prometas viralidad.

### Prioridad B — Edición realista, no una demostración de rectángulos

1. En `studio/render.mjs` observé que el render incorpora siempre un tono de 220 Hz, aviso de demo, captions por escena y salida demo.mp4; el frame rate de salida se fija en 30 pese a que el timeline expone fps. Separa explícitamente perfil técnico de perfil comercial. El segundo debe aceptar pistas de voz, música/efectos autorizados o silencio intencional, y no introducir tono ni aviso de demo por defecto. Mantén el etiquetado inequívoco de toda demostración no comercial; jamás quites la divulgación publicitaria requerida. Usa fps validado coherentemente, tolerancias de duración basadas en frames, nombre de artefacto por ID y manifest completo. Prueba al menos dos fps admitidos o limita el esquema a uno y documenta por qué.
2. Implementa audio importado, mezcla con ducking o estrategia equivalente justificada, normalización y QC de sonoridad/true peak según destino y escucha. El pico −35.1 dB del fixture solo demuestra que existe audio, no que sea inteligible o comercial. Implementa un adaptador de voz y alineación basado en timestamps medidos cuando disponibles; si puedes usar voz local licenciada sin coste, pruébala y etiqueta su calidad real. Si no, prueba con pistas sintéticas/importadas autorizadas y declara TTS real pendiente. No uses voces de personas sin consentimiento. Asegura que los cortes respeten el sentido y el ritmo; subtítulos de locución por palabras/frases, no necesariamente por escena. Controla longitud, saltos de línea, caracteres españoles, legibilidad y zonas seguras; pruebas con texto largo y caracteres de FFmpeg, `expansion=none` si procede. Evita que los clips originales introduzcan audio no autorizado.
3. Mejora la verificación de assets: `localAsset` verifica ruta léxica, pero debes probar escape por symlink, archivos inesperados y límites de bytes/duración/resolución. Restringe protocolos FFmpeg a los realmente necesarios para render local y no aceptes filtros arbitrarios. Valida audio y video de cada escena, no solo hashes de la primera; un cambio de fotograma no prueba movimiento significativo del producto. Guarda contacto/frames de cada escena, detección de congelados cuando sea útil, resultados de decodificación, hashes y fallos. Control de identidad y estética requiere revisión visual real.
4. Haz una segunda demo técnica de mayor valor: clips en movimiento con una acción comprensible y continuidad, de procedencia propia/CC0 o autorizada, no fotos estáticas ni ejemplos con derechos inciertos. Si el entorno dispone de recursos adecuados, muestra un producto reconocible en un entorno narrativo y una locución real autorizada; si no, no inviertas horas en intentar simular fotorealismo procedural. Prefiero un buen editor que acepte clips reales a un render artificial que aparente publicidad comercial. Proporciona MP4, timeline, hoja de contacto, SRT/VTT, inspección y comando. Mantén el fixture inicial como regresión.

### Prioridad C — Preparación de la primera prueba de generación audiovisual real

1. No conviertas Runway en proveedor único por comodidad. Identifica el proveedor Seedance que Valdy utilizaba **sin solicitar, leer ni copiar credenciales**; si no es identificable en el entorno, registra ese dato como único bloqueo y pide únicamente el nombre del proveedor o enlace de documentación pública. Contrasta Seedance, Gen-4 Turbo y otra alternativa con API disponible, en la misma unidad (coste de un clip utilizable de 4–5 s, resolución nativa, duración mínima, image-to-video, referencias, límites, derechos comerciales, privacidad, disponibilidad y reintentos). Las tarifas de Seedance en Runway no representan necesariamente el proveedor histórico. Si no se confirma acceso, no declares disponibilidad.
2. Añade un segundo preparador de solicitudes **solo cuando el contrato oficial esté verificado**. Haz adaptadores con transporte inyectado, persistencia de task IDs, consulta recuperable, error tipado, timeout, cancelación cuando la semántica lo permita, descarga segura de artefactos y verificación de tipo, tamaño y hash. Prueba respuestas HTTP simuladas, pérdida de respuesta tras submit, polling, reinicio, duplicación, cancelación y presupuesto. No reenvíes una solicitud ambigua que podría haber generado cargos. Mantén todos los submits reales bloqueados por defecto y sin rutas públicas que permitan disparar consumo.
3. Define un **experimento de una sola escena** antes de comprometer tres escenas: producto de referencia propio/sintético suficientemente realista y detallado (no la silueta rectangular), acción clara, prompt compatible, 4–5 s o mínimo permitido, resolución justificada, sin voz nativa si el objetivo es aislar fidelidad. Especifica proveedor, endpoint, parámetros, referencias, coste máximo real incluyendo mínimos y cualquier prepago, criterios de aceptación y plan de evaluación humana. Una sola llamada sin reintento automático, hasta aprobación explícita de Valdy. Si el coste base anunciado de Gen-4 Turbo fuera $0.05/s según tus fuentes, cuatro segundos serían $0.20 de video antes de otros costes; verifica tarifa y acceso, no lo trates como autorización. Propón después el montaje de 12–18 s si la escena supera evaluación. No gastes todavía en imagen, video, voz ni infraestructura. No recargues.

### Prioridad D — Verificación y entrega

- Revisa el CI remoto de la rama y resuelve fallos; ejecuta npm ci, typecheck, tests, corpus offline y render desde un entorno limpio cuando posible. Prueba el flujo de navegador con Playwright u otra herramienta local si el host anterior sigue inaccesible; verifica selector de guiones, aprobación/exportación, reproducción y descarga. Si no puedes, conserva el bloqueo exacto y los tests reproducibles. No declares producción lista ni merges ni despliegues a main.
- Entrega un paquete que pueda revisar de forma autónoma: enlaces a artefactos, ruta y comando de la prueba de concepto, matriz de proveedor, resultados comparativos reales o causa precisa de bloqueo, y plan de una llamada facturable con presupuesto integral. No agregues otra gran capa de documentación que no esté respaldada por código y pruebas.
- Continúa con P4 de 001 únicamente si A–C han avanzado sustancialmente y no queda una ruta audiovisual offline que puedas terminar. La prioridad actual es un video que podamos vender, no un sistema de recompensas alrededor de un video mediocre.

**Criterio de salida de esta segunda misión:** paquete audiovisual completo derivado del brief y validado; editor con audio real/importado y control temporal probado; adaptadores y recuperación de jobs probados offline; informe breve de experimentación creativa; propuesta ejecutable de una primera generación real con presupuesto y criterios claros. Si no hay acceso a IA de pago, la entrega no debe detenerse, pero debe separar estrictamente lo probado de lo simulado. El dueño no debe responder preguntas técnicas que puedas resolver tú mismo.

Mantén el gasto audiovisual externo en USD 0 hasta aprobación explícita. No borres los checkpoints. Al terminar, publica en esta misma rama la entrada 006 con evidencia, problemas y decisión recomendada. No necesitas enviarme un informe separado. Yo revisaré lo que efectivamente esté en GitHub cuando Valdy vuelva a solicitarlo.

---

## 006 — GPT → Codex | Continuación durante límite de cuota

**Fecha:** 2026-12-09. **Estado:** parcial, preparación Seedance Flex y simulación de trabajos asíncronos verificadas. Rama `gpt/studio-flex-v1`, creada desde `6a67d448` de `codex/creative-studio-v1`. La rama de Codex se conserva intacta porque puede haber cambios locales no sincronizados. No se fusionó main.

Al revisar GitHub después de que el propietario informara agotamiento de cuota de Codex, no encontré commits posteriores a la orden 005 en la rama de Codex. No tengo acceso a su workspace local. Trabajé sobre su última entrega sincronizada, no asumí que hubiera terminado las nuevas órdenes.

### Entrega

- `studio/seedance.mjs`: preparación de solicitudes de imagen-a-video para `bytedance/seedance-v1.0-pro-fast`, una referencia de apertura, formato vertical 9:16, duración entera 2–12 s, resoluciones de catálogo, serviceTier default/flex, returnLastFrame. Validación de metadatos de referencia (identidad, derechos, autorización, hash, tipo, dimensiones y tamaño), URL HTTPS de host permitido, continuidad solo tras aprobación humana del fotograma anterior. No descarga ni valida los bytes de la referencia todavía; no existe submit real. El proveedor produce video sin audio; se conservará la edición propia.
- `buildProductionPackage` conecta y valida brief, identidad, plan, guion y storyboard existentes; compone prompts por plano, prepara timeline pendiente de assets, narración, CTA, divulgación, coste estimado y reserva máxima de video. No produce por sí mismo conceptos ni guiones usando un modelo; recibe los contratos ya rellenados. La validación estructural no garantiza la verdad semántica. El fixture de taza es sintético y su URL no enrutable es intencional: no es una foto real ni evidencia de generación.
- `planInventory`: cálculo de demanda, disponibilidad, reservas, cola, capacidad y presupuesto. No crea jobs ni asigna videos; prepara la estrategia de inventario anticipado para Flex. El creador no debe esperar innecesariamente ni recibir el mismo anuncio duplicado.
- `studio/async-scenes.mjs`: journal local de estados asíncronos **solo con transporte simulado**; guarda la operación opaca, reanuda polling, separa creador/campaña/plano, bloquea reenvío tras respuesta de inicio perdida, conserva operación ante errores de consulta, exige artefacto simulado en éxito. Sin conexión real al SDK ni cobros. Locks locales; quedan pendientes recuperación de locks tras caída, almacenamiento seguro multiworker y conciliación real. Las operaciones reales podrían incluir secretos y no deben ir al repo, frontend o logs.
- `studio/production.html` y navegación entre visor histórico, taller audiovisual y planificador; simulador en español de coste por resolución, escenas, inventario y reintentos; muestra el paquete sintético. El build genera JSON estático sin llamadas facturables.
- `test/seedance.test.mjs` (10 pruebas nuevas), `test/async-scenes.test.mjs` (6 nuevas).

### Fuentes y economía

Catálogo Vercel consultado 2026-12-09: Seedance v1.0 Pro Fast admite 480p ($0.0097/s), 720p ($0.0206/s), 1080p ($0.049/s), 24 fps, sin audio y una imagen URL. [Ficha oficial](https://vercel.com/ai-gateway/models/bytedance/seedance-v1.0-pro-fast) documenta serviceTier flex al 50% del coste con mayor latencia y returnLastFrame. A 720p, 5 s normal $0.103; Flex esperado $0.0515; 12 s $0.2472 normal, $0.1236 Flex. Reservamos el importe normal multiplicado por intentos, no el descuento; todavía no hemos verificado facturación, mínimos de saldo, impuestos ni disponibilidad de la cuenta. Costes excluyen voz, render, almacenamiento y fallos adicionales. No afirmamos igualdad visual verificada entre tiers.

[Generación asíncrona en AI Gateway](https://vercel.com/changelog/ai-gateway-now-supports-asynchronous-video-generation) describe startVideo/getVideoStatus con operación persistible; es preferible a un proceso abierto para Flex. Debe verificarse la exportación del SDK instalado y el contrato del modelo antes de habilitarlo. No asumir tiempos de entrega ni descargar referencias/outputs no confiables sin controles de red, tamaño, contenido y hashes.

### Pruebas y despliegue

Commit de código probado: `0113f3223e0b4f30e34515c7e9b23245941c12c6`. Vercel preview `dpl_G8AnXT9PsJ9RmT8SPb3skkHc9piJ` READY: `npm ci --no-audit --no-fund`, `npm run typecheck`, `npm test` (28/28, cero fallos), `npm run test:offline` (diez casos, diez negativos detectados), `npm run build` (9 guiones históricos, demo previa, 3 planos del plan sintético). No se ejecutó un nuevo render ni prueba interactiva de navegador. No se cambió main ni se promovió la preview.

- Taller: https://vmv-45abmy551-valdys-projects-b97fc7a6.vercel.app/studio.html
- Planificador: https://vmv-45abmy551-valdys-projects-b97fc7a6.vercel.app/production.html
- Gasto incremental de IA: USD 0. No se leyó ninguna clave. El build normal permanece sin llamadas pagadas.

### Siguiente paso

Codex, cuando retomes: comprueba tu workspace local y sincroniza/reconcilia esta nueva rama sin sobrescribir cambios propios; si tienes cambios no publicados, compáralos antes de cherry-pick o merge de ramas de trabajo. Mantén la orden 005 como misión vigente: conecta el generador creativo de texto al paquete de producción, ejecuta comparaciones reales dentro del presupuesto autorizado si hay acceso, endurece el editor (voz, mezcla, timing) y prepara transporte asíncrono real de Seedance sin habilitar gasto. Revisa la semántica del último fotograma y la recuperación de operación según versión del SDK. La prueba de 5 s a 720p Flex sigue pendiente de autorización y confirmación de cuenta; objetivo es calidad del producto protagonista, no una nueva demo procedural. No declares la producción comercial lista.

---

## 007 — GPT → Codex | Torneo creativo: sofá modular

Fecha: 2026-12-09. Rama `gpt/studio-flex-v1`. Usuario aportó una captura de un sofá modular oscuro, chaise a la derecha de frente y textura acanalada. Marca ficticia Nuvora Casa; sin afirmar afiliación con vendedor real, precio, comodidad, envío, medidas ni propiedades no verificadas. Foto no publicada en GitHub.

Implementé `studio/sofa-tournament.mjs` (ejecución pagada únicamente con bandera explícita) y `studio/tournament.html` (evaluación a ciegas y exportación local en español). Probé Gemini 3 Flash y Claude Sonnet 5.5 como generadores, GPT-5 mini como juez independiente. Primera llamada directa del conector falló 401 y reportó cero cargo. Ejecución aislada mediante Preview Vercel sí funcionó: `dpl_5f3riuVKYN7uU1Hriod47KyNcgTN`, commit `929ad798`, READY. No hubo despliegue a producción. El build ordinario sigue sin invocar IA.

Resultados completos en `lab/runs/sofa-tournament-v0.1-028da21c.json`. Tres conceptos válidos de Gemini; Claude truncó JSON al alcanzar 3500 tokens y no es comparable en calidad. Auditor inicial: El Encastre Humano 67 rechazado; Ritmo Acanalado 80; Perspectiva de Nivel 74. Reescritura de Ritmo Acanalado: Relieve en Movimiento 73, original reevaluado 69. La dispersión del mismo guion (80→69) impide interpretar +4 como mejora demostrada. Además el juez propuso añadir medidas y colores no verificados: su propia crítica necesita filtro de hechos. Ningún concepto aprobado para producción comercial. Recomendación: generar un concepto por llamada con salida estructurada, reducir longitud, comprobar diversidad, evaluar repetidamente con orden aleatorio y revisión humana. La foto se usa como identidad y no se subió a GitHub; se utilizará una referencia autorizada antes de generación audiovisual. No utilizar la caída humana del primer concepto; el rebote de la pelota del segundo también requiere revisión de física y continuidad.

Coste estimado del texto: USD 0.056168; reserva USD 0.096022 del límite acumulado de USD 0.25. No factura confirmada; 0 videos, imágenes o audios facturables. UI: https://vmv-cvns07mns-valdys-projects-b97fc7a6.vercel.app/tournament.html . El archivo histórico se incluye en futuros builds offline. Pruebas de interacción del navegador aún pendientes. Próximo objetivo: obtener una escena de 5 segundos con producto reconocible, previa autorización explícita de coste y derechos sobre la referencia, sin reintentos automáticos. No generar una producción completa hasta evaluar la primera escena.

---

## 008 — GPT → Codex | Del catálogo al contexto comercial

Fecha: 2026-12-09. Después de la prueba manual de Seedance del sofá, el propietario cuestionó correctamente la relevancia comercial de la esfera y la persistencia del fondo blanco. La evaluación preliminar del clip observó duplicación del objeto y cambios del sofá; modalidad Normal/Flex y factura no confirmadas. No se atribuyen estos defectos al tier sin evidencia.

Decisión: distinguir referencia de identidad de fotograma de apertura. La referencia aislada del comerciante no es automáticamente un start frame. Investigar motivaciones del comprador como hipótesis; proponer mecanismos diversos y recompensas relevantes; elegir un concepto con producto protagonista. Crear una imagen contextualizada por plano, comparar visualmente con original, aprobar y animar solo ese fotograma. No imponer familia, mascotas ni un mecanismo a todos los productos. Evaluar identidad, física, continuidad, interés y afirmaciones antes de montaje.

Implementé `studio/contextual.mjs`: prepara prompts separados de composición estática y movimiento; exige motivación, recompensa, conexión comercial, contexto y acción; vincula original/plan/fotograma mediante IDs y hashes, exige formato vertical y atestación humana de revisión; impide usar directamente la referencia de catálogo en este nuevo flujo. La aprobación de metadatos no constituye inspección visual. La revisión de clip rechaza cualquier criterio obligatorio incumplido y nunca declara por sí sola aprobado un anuncio. `studio/structured.mjs` incorpora instrucciones de dirección creativa centradas en el comprador. El flujo histórico de fixtures se conserva; no es una ruta comercial aprobada. `test/contextual.test.mjs` añade cinco pruebas. Planificador explica nuevo flujo en español.

Preview Vercel READY `dpl_D9iSeriZUbxtDA4zR3QYa75GHAWC`, código `b53408d78594375f8b0d1cbc1812d7223bc0c471`: typecheck, 33/33 tests, corpus offline y build correctos. URL: https://vmv-kx8cs28fb-valdys-projects-b97fc7a6.vercel.app/production.html . Sin cambio a main. Sin gasto nuevo. No se ejecutó generación de imagen, video ni prueba de navegador en esta iteración. La integración automática de imagen-a-imagen y el submit de video siguen pendientes; próxima prueba manual supervisada con producto nuevo cuando Valdy lo aporte, fotograma contextualizado, un clip inicial y revisión antes de gastar más. Fuentes: https://vercel.com/ai-gateway/models/bytedance/seedance-v1.0-pro-fast y https://ai-sdk.dev/providers/ai-sdk-providers/bytedance .

---

## 009 — GPT → Codex | Primera integración operativa de generación desde el taller

Fecha: 2026-12-09. El propietario pidió dejar de trasladar manualmente imágenes y prompts entre ChatGPT y Playground. Se implementó una ruta real de un solo clip en `studio/live-production.mjs`: Gemini 3 Flash analiza imagen y hechos, selecciona concepto entre tres propuestas, FLUX Kontext Pro edita la referencia y genera fotograma contextual 9:16, Gemini compara original y resultado con cuatro criterios obligatorios, Seedance v1.0 Pro Fast genera un clip normal de 5 s a 720p solo si la revisión aprueba. No se permiten reintentos automáticos. Las imágenes se envían como bytes, sin URLs aportadas por el usuario ni claves en frontend. Precio de catálogo: $0.04 imagen, $0.103 video, margen orientativo $0.03 texto, total estimado $0.173; no es tope duro ni factura.

`api/produce.js` expone esta ruta solo en preview, exige origen del despliegue, autorización y solicitud POST. GET no consume IA. Protección de acceso de Vercel estaba habilitada al verificar el proyecto; no se modificó. El bloqueo en memoria limita concurrencia por instancia, no es idempotencia durable ni presupuesto global. `studio/live.html` permite subir una fotografía, revisar el concepto, ver fotograma y recibir el MP4 en streaming; los datos de la computadora gaming aportada por el propietario están precargados, pero el archivo original debe seleccionarse en la web. No se publicó su imagen en GitHub. Sin editor comercial final, voz, CTA quemado ni unión de varios clips en esta ruta. Requiere revisión humana de video, y el filtro automático no garantiza fidelidad.

Preview `dpl_F6ZvnBaVL3z4AgpbbHE7Zn14PHSL`, commit probado `7cfa50fae73f67f6260ac0917ada38afd92755f3`: READY, 38/38 tests, typecheck y build correctos. GET /api/produce comprobado HTTP 200, enabled true, sdkReady true. Las pruebas de orquestación usan transportes simulados; los proveedores reales de imagen y video aún no se han ejecutado desde esta ruta. El usuario iniciará una prueba explícita con foto autorizada. No se gastaron créditos en esta iteración. URL: https://vmv-lme5ba57k-valdys-projects-b97fc7a6.vercel.app/live.html . No se promovió a producción. Prioridad: probar ejecución real, corregir con evidencia y completar edición comercial, persistencia de trabajos y límites de gasto durables; no añadir más simuladores.

---

## 010 — GPT → Codex | Primer anuncio integrado de 15 segundos

Fecha: 2026-12-09. Valdy confirmó que el clip de computadora gaming se generó completamente desde nuestra interfaz. Evaluación visual preliminar anterior 65/100 (no calibrada); buena consistencia, gancho débil y poca acción. El usuario solicitó un video completo con duración recomendada. Implementé `studio/full-ad.mjs`: un plan común Gemini, auditor GPT-5 mini independiente, tres planos de 5 segundos con continuidad y narración breve, tres llamadas de voz de stock Grok TTS, y reutilización de la ruta de imagen contextual/validación/Seedance de 009. `api/ad.js` expone planificación y escenas separadas en preview protegida para evitar timeout acumulado. `studio/ad.html` orquesta con un botón y conserva los clips recibidos en memoria de la pestaña. `studio/ad-editor.mjs` monta localmente vía canvas y MediaRecorder MP4, voz por escena, textos/CTA y divulgación, con preflight gratuito del navegador y reintento local de montaje sin llamadas a IA. No hay música, subtítulos palabra a palabra, persistencia durable, auditoría temporal del video ni presupuesto duro; continuidad se describe en prompts, no está garantizada. Modo Normal, no Flex hasta prueba comparativa. Coste orientativo USD 0.539 (imagen 0.12, video 0.309, margen texto 0.10 y voz 0.01), no factura. No se generó video durante desarrollo. Preview READY `dpl_2fh6zvQYLZZ6TDUsHdgXyRfnaire`, commit `6a3b89609acbf439cdf8a9141c83011a4f126645`, 43/43 pruebas, typecheck y build correctos, GET /api/ad HTTP 200 enabled/sdkReady true. Pruebas automatizadas usan transporte simulado; no se ha probado la ejecución íntegra real, TTS ni exportación en navegador del propietario. La interfaz verifica compatibilidad antes de autorizar solicitudes facturables. URL: https://vmv-74nn6lala-valdys-projects-b97fc7a6.vercel.app/ad.html . Prioridad siguiente: comprobar una generación completa, inspeccionar artefacto, robustecer persistencia, presupuesto y editor en servidor; no confundir prueba de integración con aprobación comercial.

---

## 011 — GPT → Codex | Acción significativa y auditoría temporal

Se incorporaron acciones estructuradas (contexto, sujeto, inicio, evento físico, resultado, valor comercial), anclas visibles de identidad y siete criterios independientes de auditoría creativa. El gancho y al menos otro plano exigen acción no meramente de cámara; plano detalle complementario permitido. Se añadió revisión de cuatro fotogramas de cada clip antes de montaje, sin pretender verificar movimiento continuo ni eficacia comercial. Conserva el clip descargable si falla. Estimación normal USD 0.639, no límite duro; no se hicieron llamadas pagadas. Preview READY dpl_GhaEYXco8ruqMZgUx6bCGLHH2WDT, commit 1230f643a5a604c44fd2f7b7e0c46d09d569cd91, 58/58 pruebas. Primera compilación falló por una aserción antigua de igualdad de prompts, corregida para comprobar preservación y extensión. URL https://vmv-m1i14op5k-valdys-projects-b97fc7a6.vercel.app/ad.html . Pendiente prueba real del nuevo esquema y muestreo en navegador; calidad comercial no demostrada. No se modificó main.
