# TASK-002 — Reemplazar la matriz de botones por controles semánticos de estilo

> Tarea derivada del plan UX aprobado para el panel de edición de cards y blocks. Ejecutar según `AGENTS.md` después de completar la descomposición de TASK-001.

- Estado: `ready-for-review`
- Dependencias: `TASK-001F`

## Objetivo y comportamiento

- Actual: `StyleOptionSelector` representa decenas de opciones de más de treinta grupos como botones/pills anidados. `HexColorControls` ocupa cuatro tarjetas y repite acciones de limpieza. El `styleText` técnico permanece visible junto a los controles de uso habitual.
- Esperado: cada grupo usa un control acorde a su significado, las selecciones activas son fáciles de reconocer y la personalización avanzada queda separada, conservando exactamente los tokens persistidos actuales.

## Contexto y archivos

- Documentación: `docs/ARCHITECTURE.md`, `docs/FRONTEND_MAP.md` (cards) y `docs/DESIGN_SYSTEM.md` (identidad, estados y accesibilidad).
- Tarea previa: `tasks/completed/TASK-001F-editor-integration-validation.md`. No empezar mientras TASK-001F permanezca en `tasks/pending/`, incluido el estado `ready-for-review`. TASK-001 se conserva como referencia del objetivo global.
- `src/features/cards/components/UserCardsEditorPanel.tsx`: selector y colores actuales.
- `src/features/cards/components/editor/`: primitives creados por TASK-001; verificar nombres reales antes de usarlos.
- `src/features/cards/constants/cardEditorOptions.ts`: opciones y tokens persistidos.
- `src/features/cards/services/styleText.ts`: detección, exclusión por grupo, colores y actualización de tokens.
- `src/features/cards/components/UserCard.tsx`, `MainCard.tsx` y `UserCardBlock.tsx`: consumidores de `styleText`; lectura dirigida para verificar compatibilidad, no para refactorizarlos.
- `src/shared/i18n/translations.ts`: textos EN/ES.

## Implementación y alcance

- Decisiones aprobadas:
  - Crear metadatos de presentación por grupo sin cambiar `StyleOption.styleText` ni los IDs existentes.
  - Alineación, posición y pesos con pocas opciones: segmented controls, preferentemente con iconos.
  - Tamaño, spacing, radius y opacity: escala compacta o select semántico según cantidad de valores.
  - Surface y accent: swatches/tiles visuales.
  - Shadow, overflow y grupos extensos: select compacto.
  - Colores custom: resumen mediante muestras; picker y hexadecimal se abren al editar. Ofrecer una acción contextual de restauración por grupo en vez de múltiples botones Limpiar visibles.
  - `styleText`: textarea solo dentro de Avanzado, cerrado inicialmente y acompañado por advertencia técnica.
  - Categorías cerradas muestran un resumen de selecciones activas. No renderizar una nube de botones como fallback habitual.
- Pasos:
  1. Inventariar los grupos reales de `cardStyleOptions` y `blockStyleOptions` y asignarles un tipo de control, orden y etiqueta; todo grupo debe tener representación explícita o un fallback compacto documentado.
  2. Implementar un renderer semántico feature-local que reutilice `styleTextIncludes`, `toggleStyleOption` y `upsertHexColorStyle`.
  3. Reemplazar `StyleOptionSelector` y compactar `HexColorControls` sin modificar la semántica de exclusión por grupo.
  4. Integrar Personalización y Avanzado en la estructura creada por TASK-001.
  5. Añadir traducciones para toda UI nueva y revisar que no aparezcan IDs técnicos o spanglish.
- Cambios autorizados: controles de estilo del editor, metadatos UI feature-local, traducciones y ajustes mínimos de primitives de TASK-001.
- Fuera de alcance: añadir/eliminar tokens, migrar datos, cambiar templates, modificar render público/privado, alterar APIs/payloads o incorporar un sistema de theming nuevo.
- Riesgos: perder tokens desconocidos al cambiar una opción, marcar incorrectamente selecciones compuestas, resetear más de un grupo, discrepancias entre preview y datos guardados, y controles difíciles de usar con teclado.

## Criterios de aceptación

- [x] Cada grupo existente de card/block styles se edita mediante un control semántico o fallback compacto explícito.
- [x] Seleccionar/restaurar un grupo modifica solo sus tokens y conserva tokens desconocidos y grupos no relacionados.
- [x] Cards/blocks existentes se cargan con el control correcto seleccionado, incluidas opciones compuestas.
- [x] Colores custom pueden aplicarse, editarse y restaurarse sin cuatro tarjetas permanentes ni acciones repetidas.
- [x] `styleText` permanece editable, pero solo en Avanzado y con advertencia.
- [x] Preview y datos reabiertos tras guardar reflejan la misma configuración.
- [x] La interfaz nueva funciona con teclado, tiene labels EN/ES y no expone nombres técnicos innecesarios.
- [x] No se cambia ningún contrato ni valor persistido existente.

## Validación requerida

- Comandos: ESLint sobre archivos afectados; `npm run build`. Documentar por separado fallos preexistentes.
- Verificación funcional/visual: en `/portfolio`, abrir una card y blocks representativos; probar al menos un grupo de tipografía, layout, spacing, sizing, appearance y behavior; guardar, cerrar y reabrir. Comparar preview personal y visualización pública para confirmar que los estilos persistidos se renderizan igual. Revisar desktop, 390 px y 320 px, foco y teclado.
- Revisión manual: aprobación del usuario sobre legibilidad de escalas, swatches, resúmenes y densidad. Si está pendiente, usar `ready-for-review`.

## Reporte de implementación (completar al ejecutar)

- Archivos modificados y resumen: nuevo `SemanticStyleControls.tsx`; integración en `UserCardsEditorPanel.tsx`; helper `clearStyleOptionGroup` en `styleText.ts`; traducciones EN/ES; fixes de integración de TASK-001; picker de iconos adaptativo en `StructuralControls.tsx`; panel desktop redimensionable en `FloatingEditorWindow.tsx`.
- Validaciones exitosas: inventario automático de 34/34 grupos con metadata; ESLint dirigido; bundle Vite; card y block guardados/reabiertos contra API real; colores custom, opciones compuestas, resumen por categoría y restauración por grupo; token desconocido `backdrop-blur-sm` conservado; datos de prueba restaurados exactamente; portfolio público y personal renderizan `justify-around`; consola sin errores; desktop, 390 px y emulación de 320 px sin overflow. El picker abre arriba/abajo según espacio, usa tiles legibles de 352 px en desktop y dos columnas en móvil. Resize verificado mediante puntero y teclado; móvil permanece full-screen sin handle.
- Validaciones fallidas y origen (preexistente/introducido/desconocido): `npm run build` y `npm run lint` fallan por `currentUserId` sin uso en ContactEditorPanel, LanguagesEditorPanel y SkillsEditorPanel; son fallos preexistentes y fuera del diff de TASK-002.
- Validaciones no ejecutadas y motivo: ninguna técnica requerida pendiente; falta únicamente aprobación visual del usuario.
- Revisión del diff: no se modificaron arrays de opciones, IDs, `StyleOption.styleText`, renderers, contratos, APIs ni payloads. `git diff --check` correcto salvo avisos LF/CRLF.
- Desviaciones, bloqueos y riesgos pendientes: el bridge integrado funcionó en modo degradado con viewport efectivo de 336 px al solicitar 320 px. El modelo de tokens existente comparte `overflow-hidden` entre algunos grupos compuestos; se preservó la semántica previa sin migraciones.
- Revisión manual pendiente: legibilidad de escalas, swatches, resúmenes y densidad. Mantener en `ready-for-review` hasta aprobación.

Actualizar los checkboxes solo tras verificar cada criterio. Usar `blocked` si un impedimento evita avanzar; `ready-for-review` si la implementación espera verificaciones; `completed` únicamente cuando todos los criterios y validaciones requeridas estén verificados. Mantener la tarea en `tasks/pending/` hasta completarla y entonces moverla a `tasks/completed/`.

