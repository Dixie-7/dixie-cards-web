# TASK-001D — Diferenciar los selectores de templates

- Estado: `completed`
- Dependencias: Ninguna

## Objetivo y comportamiento

- Actual: `TemplateSelect` representa igual las 3 plantillas de card y las 12 de block mediante un select nativo sin orientación visual.
- Esperado: cards usan radio cards compactas; blocks conservan un select compacto con preview visual del valor seleccionado, sin mostrar doce botones.

## Contexto y archivos

- Lectura parcial de `src/features/cards/components/UserCardsEditorPanel.tsx`: imports de iconos/tipos solo si son necesarios; función `TemplateSelect`; call sites dentro de `CardFields` y `BlockFields`. No leer el resto de ambas funciones.
- Lectura parcial de `src/features/cards/constants/cardEditorOptions.ts`: interfaces `TemplateOption`, `cardTemplateOptions` y `blockTemplateOptions`; no cargar `cardStyleOptions`/`blockStyleOptions`.
- `src/shared/i18n/translations.ts`: localizar `cardTemplate` y `blockTemplate` en EN/ES. Si se agregan instrucciones, crear pares EN/ES con prefijo `cardTemplate*`/`blockTemplate*`.
- Renderers relevantes solo como referencia visual opcional: localizar maps de templates en `UserCard.tsx`/`UserCardBlock.tsx`; leer únicamente las definiciones de estilos si el preview las necesita, sin refactorizarlas.

## Implementación y alcance

- Decisiones aprobadas:
  - Card templates `default`, `feature`, `editorial`: radio cards compactas, selección visible por texto y no solo color, navegación por teclado y preview conceptual liviano.
  - Block templates: select compacto más preview/descripcion del seleccionado; no desplegar una grilla permanente de 12 opciones.
  - Reutilizar los valores actuales sin renombrarlos ni elegir un default distinto.
- Pasos:
  1. Separar el control genérico en `CardTemplateControl` y `BlockTemplateControl`, localmente o bajo `components/editor/` si reduce el panel.
  2. Reemplazar únicamente los dos call sites.
  3. Asegurar que abrir/renderizar no dispare `onChange`.
- Cambios autorizados: controles de template, call sites y traducciones específicas.
- Fuera de alcance: modificar arrays de templates, estilos persistidos, renderers, tipo/icono, secciones o APIs.
- Riesgos: valor existente no reconocido, preview divergente y radio cards demasiado anchas en móvil.

## Criterios de aceptación

- [x] Las tres card templates aparecen como radio cards accesibles y reflejan el valor existente.
- [x] Las block templates se eligen en un select compacto y el seleccionado tiene orientación visual.
- [x] Solo una selección explícita llama a `onChange` con un valor original de las constantes.
- [x] Los controles funcionan con teclado, foco visible y a 320 px.
- [x] No cambian templates, payloads ni render público/privado.

## Validación requerida

- Comandos: ESLint sobre archivos afectados; `npm run build`.
- Verificación funcional/visual: abrir cards/blocks con distintos templates, cambiar, guardar y reabrir; revisar desktop, 390 px y 320 px.
- Revisión manual: previews y claridad de selección. Usar `ready-for-review` si falta aprobación.

## Reporte de implementación (completar al ejecutar)

- Archivos modificados y resumen: creados `CardTemplateControl` y `BlockTemplateControl` en `StructuralControls.tsx`; call sites reemplazados y labels EN/ES añadidos.
- Validaciones exitosas: radio group de tres opciones y select de doce valores inspeccionados; preview conceptual visible; layout compacto sin overflow en viewport mínimo; ESLint y bundle correctos.
- Validaciones fallidas y origen (preexistente/introducido/desconocido): build/lint global fallan únicamente en Contact, Languages y Skills por código preexistente.
- Validaciones no ejecutadas y motivo: ninguna requerida pendiente; guardar y reabrir se verificaron contra la API real durante TASK-001F.
- Revisión del diff: los values provienen de las constantes existentes y ningún renderer público/privado fue modificado.
- Desviaciones, bloqueos y riesgos pendientes: ninguna desviación detectada.
- Revisión manual pendiente: ninguna.

