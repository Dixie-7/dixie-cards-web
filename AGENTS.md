# Guía para agentes locales

Este archivo aplica a todo el repositorio. El código fuente es la fuente de verdad; la documentación orienta, pero debe verificarse contra los archivos afectados antes de cambiar comportamiento.

## Gestión del contexto

1. Leer la solicitud o tarea asignada y determinar el rol: planificador o ejecutor.
2. Consultar solo la documentación necesaria: `docs/ARCHITECTURE.md`, `docs/FRONTEND_MAP.md` y/o `docs/DESIGN_SYSTEM.md`.
3. Planificador: localizar e inspeccionar el código necesario para evaluar la solicitud y sus efectos. Ejecutor: empezar por los archivos indicados en la tarea y sus dependencias relevantes. Ampliar la exploración solo si hace falta verificar una premisa o evitar una regresión.
4. Reutilizar el contexto disponible. No recorrer todo el repositorio salvo necesidad justificada, releer archivos no relacionados ni asumir que la documentación está más actualizada que el código.
5. Priorizar clean code, tipado estricto, responsabilidades claras y soluciones con criterio senior, sin sobreingeniería.

## Roles

### Planificador

- Realizar exploración dirigida y presentar un plan sin modificar código.
- Esperar aprobación del plan y autorización explícita para implementar. Aprobar un plan o pedir su delegación no autoriza modificar código funcional.
- Si se solicita delegación, convertir el plan ya aprobado en una o más tareas autocontenidas usando `tasks/TASK_TEMPLATE.md`; no implementarlas.
- Guardar tareas nuevas en `tasks/pending/` con nombres `TASK-<id>-<slug>.md`.
- Dividir por cohesión, dependencias y complejidad. No fragmentar cambios que deban validarse juntos.

### Ejecutor

- Leer la tarea asignada explícitamente por el usuario, sus decisiones aprobadas y sus dependencias. Comprobar que las tareas previas estén completadas; si no, informar el bloqueo antes de empezar.
- Verificar premisas en el código relevante y ejecutar el alcance autorizado sin volver a planificar ni pedir una segunda aprobación.
- Detenerse e informar antes de realizar cambios fuera del alcance, alterar contratos o resolver una contradicción no contemplada.
- Implementar, validar, revisar el diff y completar el reporte de la tarea.
- Actualizar el estado y el reporte de la tarea según los criterios de entrega siguientes.

## Reglas de implementación

- Preservar la arquitectura feature-based descrita en `docs/ARCHITECTURE.md`.
- Reutilizar componentes, hooks, tipos, estilos y utilidades existentes antes de crear otros.
- Los componentes no deben realizar HTTP. Las APIs de feature usan `src/shared/api/apiClient.ts`; los hooks coordinan React y esas APIs.
- Crear `services/` solo para lógica frontend real. No crear wrappers que solo deleguen en un API.
- Mantener edición y operaciones privadas separadas de la visualización pública.
- No inventar endpoints, payloads, respuestas, flags, rutas ni reglas de privacidad.
- No agregar dependencias, modificar backend o contratos, ni introducir un store global sin autorización.
- No hacer refactors, cambios de formato masivos o correcciones ajenas a la tarea.
- No sobrescribir cambios del usuario. Revisar `git status` y el diff; trabajar alrededor de modificaciones existentes.
- Usar el alias `@/` para imports internos y `import type` cuando corresponda.
- Mantener TypeScript estricto y las convenciones de i18n, accesibilidad, feedback y responsive existentes.

## Validación y entrega

Comandos disponibles en `package.json`:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

No existe un script de tests automatizados. Elegir validaciones proporcionales al cambio:

- lógica/tipos: lint y build;
- UI: validación funcional y visual en los estados afectados;
- layout: escritorio y viewports móviles relevantes (mínimo soportado por CSS: 320 px);
- flujos de red: loading, éxito, error y 404 cuando aplique;
- accesibilidad: teclado, foco visible, labels y reducción de movimiento cuando aplique.

El reporte debe separar claramente validaciones exitosas, fallidas y no ejecutadas. No ocultar fallos preexistentes ni afirmar verificaciones no realizadas. Incluir archivos modificados, comportamiento resultante, riesgos pendientes y revisión del diff. Si se modifica un componente compartido por los portfolios público y privado, validar ambos contextos cuando puedan verse afectados.

### Estados de tareas

- `pending`: pendiente de implementación.
- `blocked`: existe un impedimento que requiere resolución; registrar motivo y siguiente paso.
- `ready-for-review`: implementación realizada, sin fallos conocidos del cambio, pero con criterios de aceptación pendientes de verificación (por ejemplo, revisión visual manual).
- `completed`: todos los criterios de aceptación y validaciones requeridas están verificados, incluida la revisión del usuario cuando corresponda.

Mantener `pending`, `blocked` y `ready-for-review` en `tasks/pending/`. Solo mover a `tasks/completed/` cuando el estado sea `completed`. Conservar el alcance y los criterios originales; actualizar el reporte con los resultados reales. No marcar como cumplido un criterio que no se pudo verificar.

