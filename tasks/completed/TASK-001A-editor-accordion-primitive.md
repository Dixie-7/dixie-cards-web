# TASK-001A — Crear el primitive accesible de secciones del editor

- Estado: `completed`
- Dependencias: Ninguna

## Objetivo y comportamiento

- Actual: `EditorSection` está definido dentro de `UserCardsEditorPanel.tsx` y siempre muestra todo su contenido.
- Esperado: existe un primitive feature-local que conserva la apariencia actual y permite secciones estáticas o colapsables con estado accesible. Esta subtarea no reorganiza todavía `CardFields` ni `BlockFields`.

## Contexto y archivos

- Documentación: `docs/DESIGN_SYSTEM.md`, solo secciones “Forma y superficies” y “Accesibilidad e interacción”.
- Lectura parcial de `src/features/cards/components/UserCardsEditorPanel.tsx`: imports de React/tipos; constantes `fieldClass`/`labelClass`; función `EditorSection`. Localizar con `rg` y leer solo esos rangos, no el archivo completo.
- Crear `src/features/cards/components/editor/EditorSection.tsx`.
- `src/shared/i18n/translations.ts`: localizar únicamente `editorCollapsed`/`editorSelected` y el bloque equivalente ES; no cargar el catálogo completo.

## Implementación y alcance

- Decisiones aprobadas: mantener estilo visual; soportar `title`, `description`, `icon`, `children`, modo colapsable, `defaultOpen`, `summary` e identificadores ARIA estables. El trigger debe exponer `aria-expanded` y `aria-controls` y funcionar con teclado nativo.
- Pasos:
  1. Extraer `EditorSection` al archivo feature-local conservando markup y clases actuales.
  2. Añadir colapso opcional sin estado global ni dependencia externa.
  3. Reimportarlo en `UserCardsEditorPanel.tsx` y eliminar solo la definición local.
- Cambios autorizados: el nuevo primitive, imports y eliminación de la función local.
- Fuera de alcance: cambiar `CardFields`, `BlockFields`, controles, orden de secciones, drafts, traducciones generales o estilos de cards.
- Riesgos: IDs duplicados, contenido desmontado inesperadamente, pérdida de foco y cambios visuales involuntarios.

## Criterios de aceptación

- [x] El editor compila usando el componente extraído y las secciones existentes no cambian visualmente.
- [x] El modo colapsable expone relaciones ARIA correctas y se opera con Enter/Espacio.
- [x] El modo no colapsable conserva el comportamiento anterior.
- [x] No cambia ningún draft, callback, payload ni token de estilos.

## Validación requerida

- Comandos: ESLint sobre ambos componentes; `npm run build` y clasificación de fallos preexistentes.
- Verificación funcional/visual: abrir un editor de card y block en `/portfolio` y confirmar que las secciones actuales siguen visibles y el footer sticky no cambia.
- Revisión manual: Ninguna si no hay cambio visual; si lo hay, usar `ready-for-review`.

## Reporte de implementación (completar al ejecutar)

- Archivos modificados y resumen: creado `src/features/cards/components/editor/EditorSection.tsx`; el panel importa el primitive y elimina la implementación local.
- Validaciones exitosas: ESLint dirigido; bundle de Vite; apertura/cierre con relaciones ARIA; Escape y foco se validaron en los pickers integrados; footer sticky sin regresión visual en 390 px y viewport mínimo.
- Validaciones fallidas y origen (preexistente/introducido/desconocido): `npm run build` y lint global fallan por `currentUserId` sin uso en Contact, Languages y Skills; fallos preexistentes y fuera de alcance.
- Validaciones no ejecutadas y motivo: ninguna requerida pendiente; la persistencia se verificó durante TASK-001F.
- Revisión del diff: el primitive mantiene hijos montados mediante `hidden`, usa IDs derivados de `useId` y no toca drafts ni contratos.
- Desviaciones, bloqueos y riesgos pendientes: ninguna desviación funcional identificada.
- Revisión manual pendiente: ninguna.

