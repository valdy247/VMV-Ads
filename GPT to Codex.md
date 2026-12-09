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
