# Reglas de Diseño y Trabajo — Pikety

## Regla Principal

- **No cambies ni inventes** colores, tipografías, logo, espaciados ni estilos.
- **Cambia solo lo que el usuario pida.**
- **Si crees que algo debe cambiar, pregunta primero** antes de modificarlo.
- **Al terminar cada cambio, indica exactamente qué archivos tocaste.**
- **Antes de cualquier tarea**, lee `AGENTS.md`, `docs` y `marca`.
- **Presenta un plan y espera mi aprobación.**
- **No inventes:** si falta un dato, pregunta.
- **Usa solo datos inventados.**
- **Pregunta antes de instalar o borrar.**
- **Al terminar, revisa el checklist y dime qué archivos tocaste.**

---

## Paleta de Colores Exacta

Fuente: [Colores y estilo de texto.svg](file:///D:/QA-Xentraly/pikety-comunidad/marca/Colores%20y%20estilo%20de%20texto.svg)

| Rol | Código Hex | Uso |
|---|---|---|
| Color fondo 1 | `#2E2E2E` | Fondo oscuro |
| Color primario | `#759359` | Color principal de marca |
| Color secundario | `#CC6633` | Acento / secundario |
| Color terciario | `#D8E5C0` | Acento suave / terciario |
| Color fondo 2 | `#FAF7F0` | Fondo claro |
| Color fuente primaria | `#3C4257` | Texto principal |
| Color fuente secundaria | `#5C5F55` | Texto secundario |

---

## Tipografía

Fuente: [Colores y estilo de texto.svg](file:///D:/QA-Xentraly/pikety-comunidad/marca/Colores%20y%20estilo%20de%20texto.svg)

- **Familia:** `Poppins`

| Estilo | Tamaño | Peso visual en guía |
|---|---|---|
| Títulos 34 | `34px` | Bold |
| Subtítulos 28 | `28px` | Bold / SemiBold |
| Subtítulos 24 | `24px` | Bold / SemiBold |
| Subtítulos 18 | `18px` | Bold / SemiBold |
| Cuerpo de texto 18 | `18px` | Regular |
| Notificaciones 15 | `15px` | Regular |

---

## Logo e Isotipo

- **Logo completo:** [Pikety-Logo 1.svg](file:///D:/QA-Xentraly/pikety-comunidad/marca/Pikety-Logo%201.svg) (`800×241`, imagen embebida `3292×993`, fondo transparente).
  - Colores: `#759359` (isotipo y wordmark `pikety`) y `#CC6633` (huella).
- **Isotipo:** [PIkety Isotipo.svg](file:///D:/QA-Xentraly/pikety-comunidad/marca/PIkety%20Isotipo.svg) (`viewBox 0 0 567.74 567.74`, vectorial, fondo transparente).
  - Colores: `#759359` (anillo) y `#CC6633` (`#c63`, huella).
- **Regla:** Usar los archivos de `marca/` tal cual están, sin alterar proporciones, colores ni trazos.

---

## Componentes

- La carpeta `marca/` **no define componentes, espaciados, radios de borde ni sombras**.
- No inventar estilos ni componentes por cuenta propia; si se necesitan definiciones nuevas, preguntar al usuario primero.

### Valores aproximados (tomados de `maquetas/home-comunidad.png`)

- **Contenedor principal:** ancho máximo `~1200px`, relleno lateral `~24px` (`~16px` en celular).
- **Header:** altura `~72px`, enlace activo con radio de borde `~8px` y relleno `~8px 18px`.
- **Tarjetas del Home:** fondo `#FFFFFF`, radio de borde `~12px`, sombra `0 4px 16px rgba(46, 46, 46, 0.06)`, relleno interno `~24px`, separación entre tarjetas `~20px`.
- **Grilla de tarjetas:** 4 columnas en escritorio, 2 columnas en tablet, 1 columna en celular.
- **Footer:** relleno vertical `~48px` arriba y `~24px` abajo, separación entre columnas `~32px`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
