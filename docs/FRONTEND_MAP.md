# Mapa del frontend

Índice operativo para localizar responsabilidades sin explorar el repositorio completo. Verificar siempre el archivo antes de modificarlo.

## Entrada y configuración

| Ruta | Responsabilidad |
| --- | --- |
| `package.json` | Dependencias y scripts disponibles. |
| `vite.config.ts` | Plugins React/Tailwind y alias `@`. |
| `tsconfig.app.json` | TypeScript estricto, paths y target ES2023. |
| `eslint.config.js` | Reglas ESLint para TS/React/hooks/refresh. |
| `.env.example` | Variables de API, mocks y música. |
| `src/main.tsx` | Monta React, `StrictMode` y `LanguageProvider`. |
| `src/App.tsx` | Router, lazy loading, protección de `/portfolio` y ruta pública `/:username`. |
| `src/index.css` | Reset, tipografía base y dark canvas global. |
| `src/App.css` | Shell del portfolio, navbar, anchors y responsive global del portfolio. |

## Shared

| Ruta | Responsabilidad |
| --- | --- |
| `src/shared/api/apiClient.ts` | Axios común: base URL, JSON, JWT, respuestas y errores generales. |
| `src/shared/components/FloatingNavbar.tsx` | Navegación pública/privada, idioma, login, edición, settings y logout. |
| `src/shared/components/LoadingState.tsx` | Loading animado accesible en variantes compact/content/overlay/screen. |
| `src/shared/components/StatusToast.tsx` | Feedback temporal de éxito/error. |
| `src/shared/components/LanguageSwitcher.tsx` | Selector EN/ES. |
| `src/shared/components/Modal/BaseModal.tsx` | Shell accesible de modal, foco, teclado y portal. |
| `src/shared/components/Modal/ModalHeader.tsx` | Header reutilizable de modal. |
| `src/shared/components/Modal/modal.types.ts` | Props del modal base. |
| `src/shared/components/Modal/modal.utils.ts` | Elementos focusables y soporte de focus management. |
| `src/shared/components/Background/ParticlesBackground.tsx` | Render de tsParticles a partir de configuración de usuario. |
| `src/shared/components/Background/ParticlesBackground.css` | Capas y canvas del fondo de partículas. |
| `src/shared/i18n/LanguageProvider.tsx` | Selección inicial, persistencia y función `t`. |
| `src/shared/i18n/LanguageContext.ts` | Context y contrato de traducción. |
| `src/shared/i18n/useLanguage.ts` | Acceso tipado al contexto. |
| `src/shared/i18n/translations.ts` | Catálogo inglés/español y `TranslationKey`. |
| `src/shared/i18n/i18n.types.ts` | Tipo `AppLanguage`. |
| `src/shared/iconsManager.tsx` | Resolución de iconos locales para tecnologías. |

## Features

Las rutas de cada feature son relativas a `src/features/<feature>/`, salvo indicación contraria.

### `auth`

- `api/authApi.ts`: register, login, verify-email y resend-verification; soporta mock por flag.
- `context/AuthContext.ts` y `context/AuthProvider.tsx`: contrato y estado global de sesión.
- `hooks/useAuth.ts`: acceso seguro al contexto.
- `components/LoginModal.tsx`: UI de login, registro y verificación.
- `services/authSession.ts`: persistencia/expiración de sesión JWT.
- `services/authValidation.ts`: validaciones frontend de credenciales.
- `types/auth.types.ts`: requests, responses, errores y sesión.
- `mocks/auth.mock.ts`: usuarios/credenciales mock.

### `cards`

- `api/cardApi.ts`: CRUD de user cards y blocks.
- `hooks/useUserCards.ts`: carga, mutaciones, estado local y refresh posterior.
- `components/MainCard.tsx`: card principal del portfolio.
- `components/UserCard.tsx`: card de portfolio reutilizable.
- `components/UserCardBlock.tsx`: render por tipo de block (`text`, `image`, `imageText`, `quote`, `list`, `media`, `highlight`, `video`, `file`).
- `components/UserCardsSection.tsx`: grilla de lectura pública/privada.
- `components/UserCardsEditSection.tsx`: grilla con controles CRUD.
- `components/UserCardsEditorPanel.tsx`: formularios, previews, feedback y edición de estilos.
- `components/FloatingEditorWindow.tsx`: ventana arrastrable en escritorio y editor full-screen móvil.
- `constants/cardEditorOptions.ts`: templates, iconos, fit/posición de imagen y opciones de `styleText`.
- `services/styleText.ts`: parseo, selección y colores de estilos persistidos.
- `types/userCard.types.ts`: DTOs/payloads actuales; `types/dixieCard.types.ts`: tipos DixieCard separados.
- `mocks/userCards.mock.ts`: cards locales para modo mock/demo.

### `projects`

- `api/projectApi.ts`: CRUD de proyectos y display settings.
- `hooks/useProjects.ts`: carga y mutaciones.
- `components/ProjectsCarousel.tsx`: visualización, imágenes y navegación.
- `components/ProjectsEditorPanel.tsx`: administración de proyectos.
- `components/Technologies.tsx`: presentación de tecnologías/iconos.
- `types/project.types.ts`: proyecto, imágenes, settings y payloads.
- `mocks/projects.mock.ts`: datos mock.

### `skills`

- `api/skillApi.ts`, `hooks/useSkills.ts`: HTTP y coordinación de skills.
- `components/SkillsSection.tsx`: visualización.
- `components/SkillsEditorPanel.tsx`: CRUD visual.
- `components/skillUi.ts`: helpers de presentación.
- `types/skill.types.ts`, `mocks/skills.mock.ts`: contratos y datos mock.

### `languages`

- `api/languageApi.ts`, `hooks/useLanguages.ts`: HTTP y coordinación de idiomas.
- `components/LanguagesSection.tsx`: nivel/porcentaje según configuración.
- `components/LanguagesEditorPanel.tsx`: CRUD visual.
- `components/languageUi.ts`: porcentaje seguro y color de acento.
- `types/language.types.ts`, `mocks/languages.mock.ts`: contratos y mock.

### `contact`

- `api/contactApi.ts`, `hooks/useContact.ts`: GET/PUT/operaciones y estado de contacto.
- `components/ContactSection.tsx`: datos visibles y formulario de contacto.
- `components/ContactEditorPanel.tsx`: edición privada.
- `types/contact.types.ts`, `mocks/contact.mock.ts`: contratos y mock.

### `files`

- `api/fileApi.ts`: CRUD de archivos y helper para detectar imágenes.
- `hooks/useUserFiles.ts`: carga/mutaciones.
- `types/userFile.types.ts`, `mocks/userFiles.mock.ts`: contratos y mock.
- No tiene UI propia; CV público se renderiza desde `public-portfolio`.

### `user-config`

- `api/userConfigApi.ts`, `hooks/useUserConfig.ts`: configuración GET/PUT y refresh.
- `components/UserConfigModal.tsx`: visibilidad de secciones/contacto, canción y configuración general.
- `components/ParticlesConfigModal.tsx` + `.css`: edición visual de partículas.
- `hooks/useParticlesConfigDraft.ts`: draft del editor de partículas.
- `mappers/particlesConfig.mapper.ts`: configuración de dominio a opciones tsParticles.
- `services/particlesConfigNormalizer.ts`: clone/defaults/normalización.
- `types/userConfig.types.ts`, `mocks/userConfig.mock.ts`: contratos, defaults y mock.

### `portfolio`

- `pages/PortfolioPage.tsx`: composición del portfolio personal, modo edición, secciones, settings, música y feedback. Es ruta protegida.

### `public-portfolio`

- `api/publicPortfolioApi.ts`: request público único y normalización tolerante camel/Pascal case.
- `hooks/usePublicPortfolio.ts`: loading/error/404 por username.
- `pages/PublicPortfolioPage.tsx`: composición read-only y login/navegación.
- `components/CvSection.tsx`: descarga/visualización del CV público.
- `types/publicPortfolio.types.ts`: agregado `PublicPortfolio` y lenguaje público.

### `music-player`

- `api/musicPlayerApi.ts`: fuente fallback desde `VITE_MUSIC_PLAYER_URL`.
- `components/MusicPlayer.tsx` + `.css`: reproducción sin autoplay, seek, volumen y modo compacto.
- `types/musicPlayer.types.ts`: fuente musical.

### `landing`

- `pages/LandingPage.tsx`: composición y entrada al modal de auth.
- `components/HeroSection.tsx`, `HowItWorksSection.tsx`, `CustomizationSection.tsx`, `PossibilitiesSection.tsx`, `PortfolioPreviewSection.tsx`, `LearnDixieSection.tsx`, `FinalCtaSection.tsx`: secciones de marketing/demo.
- `components/LandingHeader.tsx`, `LandingFooter.tsx`, `LandingPrimitives.tsx`: navegación y primitives propias.
- `landingContent.ts`, `landing.types.ts`: contenido EN/ES y contratos.
- `landingDemoData.ts`: portfolio de demostración usando tipos reales.
- `landingParticlesConfig.ts`: partículas propias de la landing.
- `styles/landing.css`: identidad y responsive específicos.

### `learn`

- `pages/LearnDixiePage.tsx`: índice/reproductor de tutoriales.
- `learnVideos.ts`: catálogo EN/ES.
- `styles/learn.css`: layout, identidad y responsive de Learn Dixie.

## Stores y servicios

- Stores dedicados: ninguno.
- Contextos globales: auth e idioma.
- Services con lógica real: sesión/validación de auth, `styleText` y normalización de partículas.
- Estado remoto: hooks por feature; no duplicar esta responsabilidad en componentes.

## Índice de estilos

| Archivo | Alcance |
| --- | --- |
| `src/index.css` | Base global. |
| `src/App.css` | Portfolio y navbar. |
| `src/features/landing/styles/landing.css` | Landing. |
| `src/features/learn/styles/learn.css` | Learn. |
| `src/features/music-player/components/MusicPlayer.css` | Player fijo. |
| `src/features/user-config/components/ParticlesConfigModal.css` | Sliders de partículas. |
| `src/shared/components/Background/ParticlesBackground.css` | Fondo tsParticles. |
| Clases Tailwind en TSX | Componentes y estados locales. |

