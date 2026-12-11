# Arquitectura del frontend

## Propósito

Dixie Cards es un creador de portfolios. Ofrece una landing, autenticación, un manager privado y portfolios públicos por username. El frontend consume una API ASP.NET mediante HTTP; este repositorio no contiene el backend.

## Stack verificado

Versiones declaradas en `package.json`:

| Área | Tecnología |
| --- | --- |
| UI | React `^19.2.4`, React DOM `^19.2.4` |
| Lenguaje | TypeScript `~5.9.3`, modo `strict` |
| Build | Vite `^8.0.1`, plugin React `^6.0.1` |
| Estilos | Tailwind CSS `^4.2.2`, CSS por feature |
| Routing | React Router DOM `^7.15.0` |
| HTTP | Axios `^1.20.0` detrás de `apiClient` |
| Movimiento | Motion `^12.38.0` |
| Media | React Player `^3.4.0` |
| Fondo | tsParticles React/engine `^3.0.0`/`^3.9.1` |
| Iconos | Heroicons React `^2.2.0` y assets locales |
| Calidad | ESLint `^9.39.4`, typescript-eslint `^8.57.0` |

El alias `@/*` apunta a `src/*` en Vite y TypeScript. El target de la aplicación es ES2023.

## Estructura y responsabilidades

```text
src/
  features/<feature>/
    api/          HTTP específico de la feature
    hooks/        estado y coordinación React/API
    components/   UI y editores de la feature
    pages/        composición de pantalla
    types/        DTOs, payloads y tipos propios
    services/     lógica frontend real, cuando existe
    mocks/        datos locales activados por flags
  shared/
    api/          cliente HTTP común
    components/   primitives reutilizables
    i18n/         idioma y traducciones globales
  App.tsx         routing y protección de rutas
  main.tsx        providers raíz
  index.css       reset y base global
  App.css         shell y navegación de portfolio
```

No todas las features necesitan todas las carpetas. No crear capas vacías ni un `service` que solamente llame a `api/`.

### Flujo de datos privado

1. La página obtiene sesión y token mediante `AuthProvider`/`useAuth`.
2. Un hook de feature mantiene `data`, `isLoading`, `error` y mutaciones.
3. El hook llama al API específico de la feature.
4. El API usa `src/shared/api/apiClient.ts` y añade el Bearer token recibido.
5. Después de mutaciones, los hooks actualizan estado y, cuando está implementado, refrescan desde el servidor.
6. La página compone secciones y editores; los componentes no gestionan infraestructura HTTP.

### Flujo público

`PublicPortfolioPage` obtiene `username` desde la ruta y `usePublicPortfolio` realiza una única carga pública a `/api/public/portfolios/{username}`. La normalización se realiza en `publicPortfolioApi.ts`; la página reutiliza componentes de cards, proyectos, skills, idiomas, contacto, CV y música. El frontend no reconstruye reglas de privacidad del backend. `AuthProvider` está presente en esta ruta para conocer la sesión de navegación, no para autenticar el request público.

## Estado global y persistencia

No hay Redux, Zustand ni otro store dedicado.

- `AuthContext`/`AuthProvider`: sesión, acciones de auth y token. Persiste `dixie.auth.session` en `localStorage` y descarta sesiones vencidas.
- `LanguageContext`/`LanguageProvider`: `en`/`es`, traducciones e idioma activo. Persiste `dixie-cards-language`; si no existe, usa el navegador cuando detecta español y usa inglés en los demás casos.
- Hooks de feature: estado remoto local a la pantalla.
- Estado de UI: `useState`/`useRef` en páginas, modales y editores.

## Routing

Rutas verificadas en `src/App.tsx`:

| Ruta | Acceso | Composición |
| --- | --- | --- |
| `/` | público | Landing con `AuthProvider` |
| `/learn` | público | Página educativa |
| `/portfolio` | autenticado | Manager/portfolio personal; redirige a `/` con intención de login si no hay sesión |
| `/:username` | público | Portfolio público; los nombres reservados redirigen a `/` |
| `*` | público | Redirección a `/` |

Nombres reservados: `dashboard`, `login`, `learn`, `portfolio`, `settings`, `verify-email`. Las rutas del sistema deben declararse antes de `/:username`.

## HTTP, autenticación y configuración

- `apiClient` configura base URL, headers JSON, Bearer token, errores HTTP y errores de red.
- La base por defecto es `https://localhost:7140`, sin `/api` final.
- Cada API conserva su path `/api/...`; los paths pueden configurarse con variables Vite.
- `.env.example` enumera `VITE_API_BASE_URL`, endpoints por feature, flags `VITE_USE_MOCK_*` y `VITE_MUSIC_PLAYER_URL`.
- Auth, APIs privadas y endpoint público tienen módulos separados. No acceder a Axios directamente desde componentes.
- Los tipos aceptan la forma requerida por cada feature; no modificar contratos sin confirmación del backend.

## Convenciones

- Componentes y páginas: PascalCase; hooks: `useX`; APIs: `<feature>Api.ts`; tipos: `<feature>.types.ts`.
- Payloads y DTOs viven en `types/`; UI reutilizable de dominio vive dentro de su feature.
- `PortfolioPage` compone el flujo privado; `PublicPortfolioPage` es solo lectura.
- `sortOrder` ordena entidades visuales. `width` representa 0–100; cards y blocks se apilan en móvil y aplican el ancho configurado desde `md`.
- Cards y blocks permiten `template` y `styleText`; `styleText.ts` centraliza normalización, opciones y colores custom.
- Los textos de interfaz deben salir de `shared/i18n/translations.ts`. El contenido creado por usuarios no se traduce.
- Loading, feedback, modal y navegación reutilizan primitives compartidas.

## Comandos y validación

```bash
npm run dev      # servidor Vite
npm run build    # tsc -b && vite build
npm run lint     # eslint .
npm run preview  # preview del build
```

No hay framework ni script de tests configurado. Para cambios visuales se requiere además revisión funcional, visual y responsive; para requests, revisar estados de carga/error y consola/red cuando corresponda.

## Caveats verificadas en el código actual

- `showCardNumber` permanece intencionalmente comentado con `TODO(showCardNumber)` en configuración, cards y páginas. No activarlo como efecto lateral de otra tarea.
- Varios hooks aceptan `currentUserId = 7` y `PortfolioPage` conserva fallbacks equivalentes para componentes de edición. Es comportamiento heredado/mock; no usarlo como prueba de que un contrato nuevo deba enviar `userId`.
- `App.tsx` reserva usernames como `login`, `settings`, `dashboard` y `verify-email`, aunque actualmente no declara páginas independientes para esas rutas; el login visible es modal.

