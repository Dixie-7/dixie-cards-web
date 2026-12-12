# TASK-001B — Aplicar la jerarquía progresiva al editor

- Estado: `completed`
- Dependencias: `TASK-001A`

## Objetivo y comportamiento

- Actual: los campos se distribuyen en secciones técnicas extensas y todas permanecen abiertas.
- Esperado: card y block presentan `Contenido`, `Diseño`, `Personalización` y `Avanzado`; las dos primeras abren inicialmente y las demás permanecen cerradas con un resumen breve.

## Contexto y archivos

- Documentación: `docs/DESIGN_SYSTEM.md`, secciones de layout, estados y cards.
- `src/features/cards/components/editor/EditorSection.tsx`: leer completo; es pequeño y proviene de TASK-001A.
- Lectura parcial de `src/features/cards/components/UserCardsEditorPanel.tsx`: imports iniciales; funciones `CardFields` y `BlockFields`; nombres de `HexColorControls`, `StyleOptionSelector` e `ImageDisplayControls`. No leer APIs, handlers CRUD ni el componente completo.
- `src/shared/i18n/translations.ts`: localizar solo las claves listadas abajo y sus bloques EN/ES.
- Claves existentes relevantes: `cardContent`, `cardContentDescription`, `cardStyles`, `cardStylesDescription`, `blockStructure`, `blockStructureDescription`, `blockContent`, `blockContentDescription`, `blockStyles`, `blockStylesDescription`, `advancedStyles`, `advancedStylesDescription`, `editorSelected`, `editorCollapsed`.
- Claves nuevas previstas: `editorSectionContent`, `editorSectionDesign`, `editorSectionCustomization`, `editorSectionAdvanced`, `editorSectionConfigured` y sus descripciones necesarias, siempre EN/ES.

## Implementación y alcance

- Decisiones aprobadas:
  - Contenido y Diseño: abiertos inicialmente.
  - Personalización y Avanzado: cerrados inicialmente y con resumen cuando `styleText` tenga configuración.
  - Card: título/descripción en Contenido; template/width/order en Diseño; colores/opciones actuales en Personalización; textarea `styleText` en Avanzado.
  - Block: campos de contenido en Contenido; tipo/template/icono/width/order e imagen en Diseño; colores/opciones actuales en Personalización; textarea en Avanzado.
- Pasos:
  1. Reordenar únicamente el JSX de `CardFields` y `BlockFields` usando `EditorSection`.
  2. Mantener todos los controles actuales y sus callbacks sin reescribirlos.
  3. Añadir claves EN/ES y resúmenes no técnicos.
- Cambios autorizados: composición de ambas funciones y traducciones indicadas.
- Fuera de alcance: modificar controles, fields contextuales, `StyleOptionSelector`, dirty state, handlers, API o `FloatingEditorWindow`.
- Riesgos: mover un campo al draft incorrecto, alterar required/rows, desmontar campos cerrados o perder el preview live.

## Criterios de aceptación

- [x] Ambos editores muestran las cuatro áreas en el orden aprobado.
- [x] Contenido/Diseño inician abiertos; Personalización/Avanzado cerrados.
- [x] Cada trigger tiene `aria-expanded`; las secciones cerradas muestran resumen útil.
- [x] Todos los campos originales siguen presentes y conectados al mismo draft/callback.
- [x] Preview, guardar, cancelar y footer sticky mantienen su comportamiento.
- [x] Textos nuevos existen en EN/ES sin IDs técnicos visibles.

## Validación requerida

- Comandos: ESLint sobre archivos afectados; `npm run build`.
- Verificación funcional/visual: card create/edit y block create/edit en desktop, 390 px y 320 px; abrir/cerrar todas las áreas y editar un valor de cada una.
- Revisión manual: jerarquía y densidad visual. Usar `ready-for-review` si el usuario aún no la verificó.

## Reporte de implementación (completar al ejecutar)

- Archivos modificados y resumen: reorganizados `CardFields` y `BlockFields` en `UserCardsEditorPanel.tsx`; añadidas claves EN/ES en `translations.ts`.
- Validaciones exitosas: secciones y estados iniciales comprobados en card/block; targets ARIA existentes aun cerrados; footer sticky accesible y sin overflow en 390 px y viewport mínimo.
- Validaciones fallidas y origen (preexistente/introducido/desconocido): build/lint global fallan por tres variables sin uso ajenas a cards.
- Validaciones no ejecutadas y motivo: ninguna requerida pendiente; guardado y reapertura fueron verificados contra la API real.
- Revisión del diff: todos los campos originales conservan draft y callback; no se alteraron handlers CRUD ni `FloatingEditorWindow`.
- Desviaciones, bloqueos y riesgos pendientes: ninguna desviación detectada.
- Revisión manual pendiente: ninguna.

