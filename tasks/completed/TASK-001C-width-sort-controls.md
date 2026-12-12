# TASK-001C — Compactar los controles de ancho y orden

- Estado: `completed`
- Dependencias: Ninguna

## Objetivo y comportamiento

- Actual: `WidthControl` y `SortOrderControl` muestran campo numérico y slider apilados; el slider de orden no representa bien una posición discreta.
- Esperado: ancho usa un único control compuesto horizontal y orden usa solo número/stepper, preservando normalización y valores.

## Contexto y archivos

- Lectura parcial de `src/features/cards/components/UserCardsEditorPanel.tsx`: `fieldClass`, `labelClass`, `getSafeWidth`, `getSafeSortOrder`, `WidthControl`, `SortOrderControl` y sus call sites obtenidos con `rg`. No leer `StyleOptionSelector`, handlers CRUD ni el archivo completo.
- `src/shared/i18n/translations.ts`: localizar únicamente `editorWidth` y `editorSortOrder` en EN/ES.
- Tipos relevantes: props locales de `WidthControl` y `SortOrderControl`; no es necesario abrir `userCard.types.ts`.

## Implementación y alcance

- Decisiones aprobadas:
  - Width: slider y campo numérico `%` en la misma fila, con label accesible y sincronización inmediata; rango 0–100.
  - Sort order: eliminar slider; usar input numérico/stepper compacto, entero no negativo y `max` actual.
  - Mantener nombres y callbacks para reducir impacto en `CardFields`/`BlockFields`.
- Pasos:
  1. Modificar exclusivamente ambos controles y, si es imprescindible, sus clases locales.
  2. Añadir `aria-label`/unidad visible sin duplicar labels.
  3. Verificar edge cases 0, 100, vacío transitorio y valores fuera de rango sin cambiar payloads.
- Cambios autorizados: ambos controles y traducciones solo si se necesita texto accesible nuevo.
- Fuera de alcance: templates, tipo, icono, layout de secciones, orden drag-and-drop, contratos o render de cards.
- Riesgos: `NaN` durante edición, clamping prematuro, desincronización y overflow a 320 px.

## Criterios de aceptación

- [x] Width conserva rango 0–100 y campo/slider permanecen sincronizados en una fila responsive.
- [x] Sort order acepta enteros no negativos y no renderiza slider.
- [x] Card y block drafts reciben exactamente valores numéricos mediante callbacks existentes.
- [x] Ambos controles tienen label, foco visible y uso por teclado.
- [x] No se modifica lógica ajena a estas funciones.

## Validación requerida

- Comandos: ESLint del panel; `npm run build`.
- Verificación funcional/visual: editar width y orden en card y block; probar 0/1/50/100 y límites; revisar desktop, 390 px y 320 px.
- Revisión manual: Ninguna salvo regresión visual.

## Reporte de implementación (completar al ejecutar)

- Archivos modificados y resumen: `StructuralControls.tsx` contiene `WidthControl` horizontal y `SortOrderControl` numérico; `UserCardsEditorPanel.tsx` conserva los callbacks originales.
- Validaciones exitosas: ESLint dirigido, bundle de Vite y revisión visual de card/block a 390 px y viewport mínimo; un solo range corresponde al ancho y orden no renderiza slider.
- Validaciones fallidas y origen (preexistente/introducido/desconocido): build y lint global bloqueados por tres props `currentUserId` sin uso fuera de cards.
- Validaciones no ejecutadas y motivo: ninguna requerida pendiente; width y sort se verificaron contra la API real durante TASK-001F.
- Revisión del diff: clamping 0–100 para ancho y entero no negativo para orden; los callbacks continúan recibiendo `number`.
- Desviaciones, bloqueos y riesgos pendientes: el input controlado conserva el comportamiento previo al vaciarse, normalizando a cero.
- Revisión manual pendiente: ninguna.

