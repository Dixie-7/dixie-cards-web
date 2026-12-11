# TASK-003 — Añadir campos contextuales y protección de cambios sin guardar

> Tarea derivada del plan UX aprobado para el panel de edición de cards y blocks. Ejecutar según `AGENTS.md` después de completar TASK-002.

- Estado: `pending`
- Dependencias: `TASK-002`

## Objetivo y comportamiento

- Actual: el editor de blocks muestra título, URL, contenido y caption para todos los tipos, aunque varias combinaciones no son relevantes. Cerrar el editor descarta el draft sin indicar si fue modificado.
- Esperado: el formulario prioriza campos según el tipo de block, conserva cualquier dato existente que quede oculto y avisa antes de descartar cambios reales, sin interferir con guardado, feedback ni preview.

## Contexto y archivos

- Documentación: `docs/ARCHITECTURE.md`, `docs/FRONTEND_MAP.md` (cards) y `docs/DESIGN_SYSTEM.md` (feedback, accesibilidad y contenido configurable).
- Tarea previa: `tasks/completed/TASK-002-semantic-style-controls.md`. No empezar mientras TASK-002 permanezca en `tasks/pending/`, incluido el estado `ready-for-review`.
- `src/features/cards/components/UserCardsEditorPanel.tsx`: drafts, apertura/cierre, fields y guardado.
- `src/features/cards/components/FloatingEditorWindow.tsx`: cierre desde header y comportamiento responsive.
- `src/features/cards/components/editor/`: controles creados por tareas anteriores.
- `src/features/cards/types/userCard.types.ts`: tipos de block y payloads.
- `src/features/cards/components/UserCardBlock.tsx`: uso real de campos por tipo; inspeccionar solo las ramas necesarias.
- `src/shared/i18n/translations.ts`: textos EN/ES.

## Implementación y alcance

- Decisiones aprobadas:
  - `text`, `quote`, `list`, `highlight`: priorizar título y contenido.
  - `image`, `media`: título, URL, caption y controles de imagen.
  - `video`: título, URL y caption.
  - `file`: título, URL externa y descripción/contenido.
  - `imageText`: contenido, imagen y caption.
  - Los valores ocultos nunca se limpian automáticamente. Si una entidad existente contiene datos adicionales, ofrecer acceso mediante `Campos adicionales`.
  - Mostrar un indicador discreto de cambios sin guardar.
  - Pedir confirmación solo al cerrar/cancelar un draft modificado. Guardado exitoso y cierre de un draft intacto no deben pedir confirmación.
  - Mantener feedback, validación de URL de archivos, cierre en éxito y refresh actuales.
- Pasos:
  1. Derivar una configuración de visibilidad/relevancia por `UserCardBlockType`, contrastándola con las ramas reales de `UserCardBlock`.
  2. Renderizar campos prioritarios y sección de campos adicionales sin mutar valores ocultos al cambiar de tipo.
  3. Conservar un snapshot inicial normalizado para creación/edición y calcular dirty state sin depender de identidad de objetos.
  4. Centralizar la solicitud de cierre para header, Cancelar y cualquier transición interna de editor; evitar doble confirmación.
  5. Añadir indicador, diálogo/confirmación y traducciones accesibles EN/ES utilizando patrones existentes; no agregar dependencias.
  6. Ejecutar una revisión integral de los tres cambios UX y corregir solo regresiones dentro de este alcance.
- Cambios autorizados: presentación contextual de campos, estado dirty, flujo de descarte y traducciones. Ajustes mínimos en primitives previos o `FloatingEditorWindow` para canalizar el cierre.
- Fuera de alcance: autosave, recuperación persistente de drafts, drag-and-drop, cambios en validación/backend, eliminación de campos del payload, rediseño de cards renderizadas o refactors de CRUD.
- Riesgos: falsos positivos por normalización, pérdida silenciosa al cambiar tipo, confirmación después de guardar, bloqueo del cierre en móvil, datos históricos inaccesibles y divergencia entre campos visibles y renderer.

## Criterios de aceptación

- [ ] Cada tipo de block muestra primero sus campos relevantes y permite acceder a datos adicionales existentes.
- [ ] Cambiar de tipo no borra valores del draft ni del payload salvo acción explícita del usuario.
- [ ] Cerrar o cancelar sin cambios no muestra confirmación.
- [ ] Cerrar o cancelar con cambios muestra una única confirmación y respeta continuar/descartar.
- [ ] Guardar con éxito cierra sin confirmación adicional y mantiene feedback/refresh actuales.
- [ ] Errores de guardado conservan el editor y el draft.
- [ ] Indicador, confirmación y `Campos adicionales` funcionan con teclado, tienen labels EN/ES y son usables en móvil.
- [ ] No se alteran contratos, API, render público ni lógica de privacidad.

## Validación requerida

- Comandos: ESLint sobre archivos afectados; `npm run build`. Distinguir fallos preexistentes.
- Verificación funcional/visual: crear y editar los nueve tipos de block; completar campos, cambiar de tipo y regresar; probar cierre intacto/modificado, cancelar confirmación, descartar y guardar con éxito/error. Revisar desktop, 390 px y 320 px, navegación por teclado y consola. Tras guardar ejemplos representativos, comprobar portfolio personal y público para detectar regresiones de render.
- Revisión manual: aprobación final del usuario sobre el flujo completo del panel, claridad de campos contextuales y confirmación de descarte. Si está pendiente, usar `ready-for-review`.

## Reporte de implementación (completar al ejecutar)

- Archivos modificados y resumen:
- Validaciones exitosas:
- Validaciones fallidas y origen (preexistente/introducido/desconocido):
- Validaciones no ejecutadas y motivo:
- Revisión del diff:
- Desviaciones, bloqueos y riesgos pendientes:
- Revisión manual pendiente:

Actualizar los checkboxes solo tras verificar cada criterio. Usar `blocked` si un impedimento evita avanzar; `ready-for-review` si la implementación espera verificaciones; `completed` únicamente cuando todos los criterios y validaciones requeridas estén verificados. Mantener la tarea en `tasks/pending/` hasta completarla y entonces moverla a `tasks/completed/`.

