# TASK-001 — Reorganizar el editor y sus controles estructurales

> Tarea derivada del plan UX aprobado para el panel de edición de cards y blocks. Ejecutar según `AGENTS.md` y mantener este archivo en `tasks/pending/` hasta cumplir todos los criterios.

- Estado: `completed`
- Tipo: `epic de referencia; no ejecutar directamente`
- Dependencias: Ninguna

## Descomposición ejecutable

Esta tarea conserva el objetivo, decisiones y criterios globales. La implementación se realiza exclusivamente mediante:

1. `TASK-001A-editor-accordion-primitive.md`: primitive accesible y feature-local.
2. `TASK-001B-editor-information-hierarchy.md`: jerarquía Contenido/Diseño/Personalización/Avanzado.
3. `TASK-001C-width-sort-controls.md`: ancho compuesto y orden sin slider.
4. `TASK-001D-template-controls.md`: selectores diferenciados de templates.
5. `TASK-001E-block-type-icon-pickers.md`: pickers de tipo e icono.
6. `TASK-001F-editor-integration-validation.md`: integración, regresiones y validación global.

TASK-001A, TASK-001C, TASK-001D y TASK-001E son técnicamente independientes y deben ejecutarse una por vez para evitar conflictos de edición sobre `UserCardsEditorPanel.tsx`. TASK-001B depende de TASK-001A. TASK-001F depende de todas las anteriores.

No cargar todos los archivos listados en esta épica para ejecutar una subtarea: seguir únicamente el contexto y las lecturas parciales indicadas en el archivo asignado.

## Objetivo y comportamiento

- Actual: `UserCardsEditorPanel.tsx` presenta secciones extensas y trata decisiones diferentes con patrones poco específicos. `width` y `sortOrder` duplican un campo numérico y un slider; templates, tipo e icono usan selects sin orientación visual; estilos básicos y avanzados compiten en el mismo scroll.
- Esperado: el editor usa divulgación progresiva y controles apropiados para cada decisión, conserva el preview en vivo y reduce densidad visual sin cambiar drafts, payloads ni persistencia.

## Contexto y archivos

- Documentación: `docs/ARCHITECTURE.md` (estructura y convenciones), `docs/FRONTEND_MAP.md` (feature cards), `docs/DESIGN_SYSTEM.md` (layout, responsive, accesibilidad y cards).
- `src/features/cards/components/UserCardsEditorPanel.tsx`: formulario, drafts y controles actuales.
- `src/features/cards/components/FloatingEditorWindow.tsx`: contenedor desktop/móvil y área scrollable.
- `src/features/cards/constants/cardEditorOptions.ts`: tipos de opción, templates e iconos disponibles.
- `src/features/cards/types/userCard.types.ts`: contratos que deben preservarse.
- `src/shared/i18n/translations.ts`: textos EN/ES.
- Archivos nuevos permitidos: primitives feature-local bajo `src/features/cards/components/editor/` cuando reduzcan responsabilidades del panel.

## Implementación y alcance

- Decisiones aprobadas:
  - Organizar el formulario en `Contenido`, `Diseño`, `Personalización` y `Avanzado` mediante accordions accesibles. Contenido y Diseño se muestran inicialmente; las demás secciones presentan un resumen al cerrarse.
  - Mantener preview en vivo, editor flotante/full-screen móvil y acciones Guardar/Cancelar sticky.
  - Card templates (3 opciones): selector de radio cards compacto con orientación visual.
  - Block templates (12 opciones): select compacto con descripción o preview del valor seleccionado; no renderizar doce botones simultáneos.
  - Tipo de block: selector desplegable accesible con icono, nombre y descripción breve.
  - Icono: picker desplegable en grilla, incluyendo Automático y Sin icono.
  - Ancho: slider y campo `%` integrados en una sola fila/control compuesto.
  - Orden: campo numérico/stepper; eliminar su slider.
  - Sin dependencias nuevas. Los primitives permanecen dentro de cards mientras no exista reutilización real.
- Pasos:
  1. Extraer únicamente los primitives necesarios para secciones colapsables y controles estructurales, manteniendo el estado en el componente coordinador.
  2. Reorganizar `CardFields` y `BlockFields` en la nueva jerarquía sin alterar sus valores ni callbacks.
  3. Reemplazar los controles de tipo, template, icono, ancho y orden según las decisiones aprobadas.
  4. Añadir textos y descripciones nuevas a ambos idiomas; no generar labels ingleses a partir de IDs para la UI nueva.
  5. Conservar temporalmente `HexColorControls`, `StyleOptionSelector` y edición de `styleText`; TASK-002 los reemplazará.
- Cambios autorizados: presentación y composición interna del editor, nuevos primitives de cards y traducciones necesarias.
- Fuera de alcance: APIs, hooks, payloads, tokens `styleText`, templates disponibles, CRUD, lógica de guardado, campos contextuales por tipo y confirmación de cierre.
- Riesgos: pérdida de foco al colapsar, controles desplegables inaccesibles, cambio accidental del valor al abrir el editor, overflow móvil y conflictos con el footer sticky.

## Criterios de aceptación

- [x] Card y block editors muestran las cuatro áreas con divulgación progresiva y estado accesible mediante `aria-expanded`.
- [x] Los nuevos selectores reflejan correctamente valores existentes y solo actualizan el draft tras una selección explícita.
- [x] Width conserva valores 0–100 y sincroniza slider/campo sin duplicar el control verticalmente.
- [x] Sort order conserva enteros no negativos y ya no tiene slider.
- [x] Guardar, cancelar, preview en vivo y apertura/cierre conservan el comportamiento actual.
- [x] Toda UI nueva tiene textos EN/ES, labels accesibles, foco visible y operación por teclado.
- [x] No se modifican contratos, opciones persistidas ni código fuera del alcance.

## Validación requerida

- Comandos: ESLint sobre archivos afectados; `npm run build`. Separar cualquier fallo preexistente de uno introducido.
- Verificación funcional/visual: abrir creación y edición de card y block en `/portfolio`; cambiar tipo, template, icono, width y orden; cerrar sin guardar; revisar desktop, 390 px y 320 px. Verificar navegación completa por teclado.
- Revisión manual: aprobación visual del usuario para jerarquía, densidad y claridad de los nuevos controles. Si queda pendiente, usar `ready-for-review`.

## Reporte de implementación (completar al ejecutar)

- Archivos modificados y resumen: `UserCardsEditorPanel.tsx` reorganiza los campos; `EditorSection.tsx` aporta divulgación accesible; `StructuralControls.tsx` contiene controles estructurales; `translations.ts` añade UI EN/ES. Los reportes TASK-001A…F quedaron actualizados.
- Validaciones exitosas: ESLint dirigido, bundle Vite, diff check, consola y revisión visual/funcional con datos mock en desktop, 390 px y emulación mínima.
- Validaciones fallidas y origen (preexistente/introducido/desconocido): build y lint global fallan por tres `currentUserId` sin uso en features no modificadas.
- Validaciones no ejecutadas y motivo: ninguna requerida pendiente.
- Revisión del diff: no hay cambios en contratos, APIs, hooks, templates disponibles, tokens persistidos ni render público/privado.
- Desviaciones, bloqueos y riesgos pendientes: el browser integrado funcionó en modo degradado; no impidió las verificaciones. Persisten tres fallos globales ajenos a TASK-001 documentados arriba.
- Revisión manual pendiente: ninguna; el usuario solicitó completar la validación para continuar con TASK-002.

Actualizar los checkboxes solo tras verificar cada criterio. Usar `blocked` si un impedimento evita avanzar; `ready-for-review` si la implementación espera verificaciones; `completed` únicamente cuando todos los criterios y validaciones requeridas estén verificados. Mantener la tarea en `tasks/pending/` hasta completarla y entonces moverla a `tasks/completed/`.

