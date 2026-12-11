# Sistema visual y convenciones UX/UI

Este documento describe patrones existentes; no es una autorización para rediseñar. Ante diferencias, prevalecen los componentes y estilos actuales.

## Identidad

- Experiencia dark-first: fondo global `#09090b`; landing y Learn usan `#07080b`.
- Superficies: zinc casi negro (`#0d0f14`, `#12151c`) con bordes blancos/cyan/violet de baja opacidad.
- Acentos principales: violet/purple (`#9b87f5`, `#7c5cff`), cyan (`#65d9e8`, Tailwind cyan), emerald y lime (`#c9f67b`).
- Texto: blanco/lavanda claro; secundarios en zinc/gris frío.
- Gradientes cyan-violet y sombras suaves refuerzan CTAs, marca y previews.
- Tipografía global: system UI, Segoe UI, Roboto, Helvetica, Arial. No hay webfont externa.

No introducir una paleta paralela. Dentro del portfolio, preferir las escalas Tailwind ya usadas (`zinc`, `cyan`, `emerald`, `violet`, `red`, `amber`). En landing/learn, reutilizar sus variables y clases CSS existentes.

## Layout y responsive

- El portfolio usa `.app-shell` y ancho máximo `--app-content-max-width: 76.8rem`.
- Navbar fija: 72 px de alto, fondo translúcido y blur; el shell reserva 84 px arriba.
- Secciones reutilizan `max-w-5xl`, padding horizontal y anchors de `App.css`.
- `body` soporta desde 320 px.
- Los breakpoints existentes varían por superficie: 900/640 px en `App.css`; 1080/860/640 y otros ajustes específicos en landing; 900/620 en Learn.
- Cards y blocks ocupan ancho completo debajo de `md`; desde `md` respetan `width` configurado.
- El editor flotante es arrastrable en escritorio y ocupa el viewport con margen en móvil; Guardar/Cancelar quedan sticky.

No fijar anchos que produzcan scroll horizontal. Validar al menos escritorio, 390 px y 320 px cuando el cambio afecte cards, modales, navbar o formularios.

## Forma y superficies

- Radio predominante: `rounded-lg`/8 px; `rounded-xl` se reserva para énfasis o previews activos.
- Bordes: 1 px, bajo contraste; cyan/violet para selección/foco.
- Inputs: fondo blanco/zinc-950 según tema, borde zinc, foco cyan con ring.
- Botón primario de portfolio: fondo cyan/zinc contrastante; landing usa gradiente violet.
- Destructivos: rojo, con confirmación cuando elimina contenido.
- Panels de edición: secciones con borde, fondo zinc suave, icono de color y jerarquía título/descripción.

## Componentes reutilizables

| Necesidad | Componente existente |
| --- | --- |
| Navegación | `shared/components/FloatingNavbar.tsx` |
| Idioma | `shared/components/LanguageSwitcher.tsx` |
| Modal accesible | `shared/components/Modal/BaseModal.tsx` y `ModalHeader.tsx` |
| Carga | `shared/components/LoadingState.tsx` |
| Feedback | `shared/components/StatusToast.tsx` |
| Fondo | `shared/components/Background/ParticlesBackground.tsx` |
| Cards | `MainCard`, `UserCard`, `UserCardBlock`, `UserCardsSection` |
| Proyectos | `ProjectsCarousel` y `Technologies` |
| Skills/idiomas/contacto | Secciones dentro de cada feature |
| Música | `features/music-player/components/MusicPlayer.tsx` |
| Landing | `LandingPrimitives.tsx` y componentes de sección existentes |

Antes de crear un spinner, toast, modal, navbar, selector de idioma o card, adaptar el componente existente.

## Cards y contenido configurable

- `template` elige una composición conocida; `styleText` almacena clases/opciones visuales.
- `width` es un entero 0–100 para cards y blocks.
- `sortOrder` define orden visual.
- Los metadatos técnicos (tipo, template, orden) son para edición y no deben mostrarse en el portfolio público.
- Imágenes admiten cubrir, contener, tamaño original y estirar, además de posición cuando tiene efecto. Estirar debe advertir que puede deformar.
- Blocks `file` representan enlaces externos, normalmente PDFs; no inventar uploads para este tipo.
- Cambios en opciones persistidas deben ser compatibles con valores existentes y centralizarse en `cardEditorOptions.ts`/`styleText.ts`.

## Estados y feedback

- Loading: usar `LoadingState`, no texto suelto “Cargando…”. Incluye animación y respeta reduced motion.
- Mutaciones: deshabilitar acciones mientras guardan, cerrar editor/modal en éxito cuando el flujo lo espera y mostrar `StatusToast` o feedback equivalente.
- Errores: mensaje visible, accionable cuando sea posible; distinguir error general y 404.
- Vacíos: usar estados neutros/bordes dashed existentes; no simular datos.
- Login desde portfolios públicos: modal; tras autenticarse, la acción principal lleva al portfolio personal.
- Música: nunca autoplay en portfolios; en edición puede mostrarse compacta para no tapar contenido.

## Accesibilidad e interacción

- Mantener labels/`aria-label`, `aria-pressed`, titles y foco visible.
- Modales deben conservar cierre por teclado, focus trap y restauración del foco de `BaseModal`.
- Botones de icono necesitan nombre accesible.
- Motion debe respetar `prefers-reduced-motion`/`useReducedMotion`.
- No depender solo de color para comunicar selección, éxito o error.
- Mantener áreas táctiles cómodas y acciones primarias visibles en móvil.

## Idioma y contenido

- Textos de producto: `shared/i18n/translations.ts`, claves iguales en inglés y español.
- Inglés es fallback; español se selecciona desde navegador o selector y se persiste localmente.
- No traducir contenido creado por el dueño del portfolio.
- Evitar strings UI hardcodeados y spanglish. Los nombres técnicos persistidos (`styleText`, templates, tipos API) no se traducen.

## Checklist visual mínimo

- Jerarquía, spacing, bordes y paleta coinciden con la superficie afectada.
- Loading, vacío, éxito y error conservan el patrón existente.
- Foco/teclado y labels siguen funcionando.
- Sin overflow, solapamientos ni controles fuera de viewport en escritorio/390/320 px.
- Portfolio público no expone controles o metadatos de edición. Si se modifica un componente compartido con el portfolio privado, validar ambos contextos cuando puedan verse afectados.
- Revisar consola y realizar captura/inspección visual cuando la tarea cambie layout o estilos.

