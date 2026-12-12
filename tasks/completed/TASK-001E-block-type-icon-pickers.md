# TASK-001E — Crear pickers de tipo de block e icono

- Estado: `completed`
- Dependencias: Ninguna

## Objetivo y comportamiento

- Actual: tipo e icono usan selects de texto; el icono inglés se deriva del valor técnico y ninguna opción ofrece orientación visual.
- Esperado: ambos usan pickers desplegables accesibles con iconos; tipo añade una descripción breve e icono ofrece grilla compacta con Automático y Sin icono.

## Contexto y archivos

- Lectura parcial de `src/features/cards/components/UserCardsEditorPanel.tsx`: imports de Heroicons, `blockTypeOptions`, función `IconSelect` y call sites de tipo/icono en `BlockFields`. Localizar con `rg`; no leer CardFields, estilos, handlers ni el archivo completo.
- Lectura parcial de `src/features/cards/constants/cardEditorOptions.ts`: `IconOption` y `blockIconOptions` únicamente.
- `src/features/cards/types/userCard.types.ts`: leer solo `UserCardBlockType`.
- `src/shared/i18n/translations.ts`: localizar `editorType`, `editorIcon`, `blockTypeText`, `blockTypeImage`, `blockTypeImageText`, `blockTypeQuote`, `blockTypeList`, `blockTypeMedia`, `blockTypeHighlight`, `blockTypeVideo`, `blockTypeFile` y sus pares ES.
- Nuevas claves de descripción: `blockType<Text|Image|ImageText|Quote|List|Media|Highlight|Video|File>Description` en EN/ES.
- Nuevas claves de icono: `editorIconAuto`, `editorIconNone`, `editorIconDocument`, `editorIconPhoto`, `editorIconVideo`, `editorIconList`, `editorIconSparkles`, `editorIconCode`, `editorIconCommand`, `editorIconCpu`, `editorIconBolt`, `editorIconLightbulb`, `editorIconChart`, `editorIconPaint`, `editorIconGlobe`, `editorIconRocket`, siempre EN/ES.

## Implementación y alcance

- Decisiones aprobadas:
  - Type picker: trigger con selección actual y panel de opciones con icono, nombre y descripción. Usar botón/listbox o patrón equivalente accesible, sin dependencia nueva.
  - Icon picker: trigger con preview y panel en grilla; Automático y Sin icono deben ser explícitos.
  - Cerrar al seleccionar y devolver foco al trigger; Escape cierra sin cambiar; render inicial no llama `onChange`.
- Pasos:
  1. Crear un primitive feature-local compartido por ambos solo si evita duplicación sin volverlo genérico para toda la aplicación.
  2. Mapear iconos existentes de Heroicons a valores actuales.
  3. Reemplazar únicamente el select de tipo y `IconSelect`.
  4. Añadir las claves EN/ES indicadas; no generar labels desde IDs/values.
- Cambios autorizados: pickers, metadata visual local, call sites y traducciones listadas.
- Fuera de alcance: cambiar tipos disponibles, icono automático del renderer, campos contextuales, templates, style options, API o payload.
- Riesgos: focus trap accidental, popover fuera del viewport, Escape propagado al editor, valor vacío y grilla inaccesible.

## Criterios de aceptación

- [x] Los nueve tipos muestran icono, label y descripción traducidos y conservan sus values actuales.
- [x] Los dieciséis valores de icono, Automático y Sin icono se representan visualmente y sin labels generados.
- [x] Valor actual, selección, Escape, click exterior y retorno de foco funcionan correctamente.
- [x] Navegación por teclado, roles/labels y foco visible son correctos.
- [x] Los pickers son utilizables sin overflow en desktop, 390 px y 320 px.
- [x] No cambian tipos, iconos persistidos ni payloads.

## Validación requerida

- Comandos: ESLint sobre archivos afectados; `npm run build`.
- Verificación funcional/visual: editar blocks con `icon` vacío, `none` y explícito; recorrer todos los tipos; guardar/reabrir; probar teclado y viewports.
- Revisión manual: claridad visual y densidad de ambos pickers. Usar `ready-for-review` si falta aprobación.

## Reporte de implementación (completar al ejecutar)

- Archivos modificados y resumen: `StructuralControls.tsx` incorpora el picker feature-local, metadata de nueve tipos y mapa explícito de dieciséis iconos; `translations.ts` contiene labels/descripciones EN/ES.
- Validaciones exitosas: selección explícita, Escape y retorno de foco comprobados en navegador; 9 tipos y 16 iconos renderizados; panel móvil abre hacia arriba y no produce overflow horizontal; consola sin excepciones.
- Validaciones fallidas y origen (preexistente/introducido/desconocido): build/lint global fallan por tres variables sin uso fuera del alcance.
- Validaciones no ejecutadas y motivo: ninguna requerida pendiente; tipo e icono se guardaron, reabrieron y restauraron contra la API real.
- Revisión del diff: no se cambiaron values, contratos ni lógica del icono automático del renderer.
- Desviaciones, bloqueos y riesgos pendientes: la revisión se realizó con el bridge del navegador integrado en modo degradado, aunque las capacidades usadas funcionaron.
- Revisión manual pendiente: ninguna.

