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
- **No cambiar ni crear colores, tipografías, tamaños ni componentes.**
- **Reutilizar los componentes y estilos existentes.**
- **Si algo no está definido, detenerse y preguntar.**
- **En componentes que ya existen, mandan los valores reales documentados. No los ajustes a la tabla de tipografía ni crees tamaños nuevos.**

### Valores reales del código actual

Todos los estilos viven en `app/page.module.css`; los tokens de color en `app/globals.css` y la fuente en `app/layout.js` (`Poppins` `400/500/600/700/800`). Se documenta **solo lo que se usa**.

| Elemento | Valores reales | Archivo que lo usa |
|---|---|---|
| Contenedor `.siteContainer` | máx. `1440px`, padding lateral `40px` (≥1024), `24px` (640–1023), `16px` (<640) | `app/ComunidadHome.js`, `app/SiteChrome.js`, `app/seguros/page.js`, `app/categoria/[slug]/page.js`, `app/negocio/[id]/page.js` |
| Header `.siteHeader` / `.headerInner` | fondo `#2E2E2E`, alto `80px`, sticky `top 0`, `z-index 40`, borde inferior `1px rgba(250,247,240,0.1)`, padding lateral `40/24/16px`, gap `16px`; logo `44px` (base), `34px` (768–1023), `36px` (<640) | `app/SiteChrome.js` |
| Menú `.desktopNav`, `.navItem`, `.navActiveText`, `.tooltipBadge`, `.entrarBtn`, `.menuBtn`, `.mobileNav` | nav gap `8px` (`24px` ≥1024; `4px` en 768–1023); ítem `15px/500`, padding `8px 12px`, radio `12px` (`13px`, `6px 8px` en 768–1023); activo: texto `#759359`, peso `600`, subrayado `2px #759359`, sin relleno; tooltip `11px/600`, radio `999px`, padding `2px 10px`; «Entrar» `15px/600`, borde `2px #FAF7F0`, radio `999px`, padding `9px 20px`; «Menú» radio `8px`, padding `8px 12px` | `app/SiteChrome.js` |
| Buscador `.singleSearchBar`, `.singleSearchInput`, `.searchSubmitBtn` | barra radio `24px`, borde `2px #D8E5C0`, fondo `#FFFFFF`, sombra `0 4px 16px rgba(46,46,46,0.06)`, padding `16px`, gap `12px`, margen superior `24px`; input `15px/400`, radio `16px`, borde `1px #D8E5C0`, padding `12px 16px`; botón `#CC6633`, `15px/700`, radio `16px`, padding `12px 24px`, sombra `0 4px 6px -1px rgba(46,46,46,0.1)` | `app/ComunidadHome.js` |
| Botones de categoría `.categoryChipsRow`, `.categoryChip`, `.categoryChipsArrow` | fila única `gap 8px`, deslizable, sin barra visible; botón solo texto `15px/500`, radio `999px`, padding `8px 16px`, borde `1px #D8E5C0`, fondo `#FFFFFF`; flecha de texto `18px/700`, radio `8px`, padding `8px 16px` (solo ≥1024 si desborda) | `app/ComunidadHome.js` |
| 3 tarjetas de acceso `.desktopAccessGrid`, `.desktopAccessCard`, `.accessIconBox`, `.desktopAccessTitle`, `.desktopAccessDesc` | grilla `3` columnas (≥1024) / `2` (640–1023), `gap 20px`, padding `32px 0 16px`; tarjeta fondo `#FAF7F0`, borde `2px #D8E5C0`, radio `24px`, padding `20px`, gap `16px`, sombra `0 8px 24px -6px rgba(46,46,46,0.08)`; ícono `48×48`, radio `16px`, fondo `#D8E5C0`; título `16px/700`, desc `12px` (`14px` ≥640) | `app/ComunidadHome.js` |
| Botones `.pillOrange`, `.pillOrangeSmall`, `.actionGreen`, `.actionOutline`, `.fullOrangeBtn`, `.fullGreenBtn`, `.insuranceBtn` | todos radio `999px`, peso `700`; naranja `#CC6633` o verde `#759359` con texto `#FAF7F0`. Valores reales: `12px` `10px 16px`; `11px` `8px 14px`; `12px` `10px 16px` con borde `2px` en `.actionOutline`; `12px` ancho completo `10px 16px`; crema `#FAF7F0` `15px` `10px 22px` con texto `#3C4257` en `.insuranceBtn` | `app/page.module.css`; usados en `app/ComunidadHome.js`, `app/seguros/page.js`, `app/categoria/[slug]/page.js`, `app/negocio/[id]/page.js` |
| Campos y filtros `.fieldSelect`, `.categoryFilterBar`, `.filterChip`, `.brandFilterRow`, `.cardActions` | select `14px/500`, radio `16px`, padding `12px 16px`, borde `1px #D8E5C0`, foco `2px #759359`; barra radio `24px`, borde `2px #D8E5C0`, fondo `#FFFFFF`, sombra `0 4px 16px rgba(46,46,46,0.06)`, grilla `1/2/10` columnas, padding `16/20px`, gap `12/16px`; chip `12px/600`, radio `999px`, padding `6px 12px`; acciones `gap 8px`, botones `flex 1` / `flex 2` | `app/categoria/[slug]/page.js`, `app/seguros/page.js`, `app/negocio/[id]/page.js` |
| Tarjetas de resultados `.businessGrid`, `.productGrid`, `.packageGrid`, `.businessCard`, `.ticketCard` | grillas `1/2/4` (negocios y productos) y `1/2/3` (paquetes, seguros, próximamente, accesos), `gap 24px`; tarjeta fondo `#FAF7F0`, borde `1px #D8E5C0`, radio `24px`, sombra `0 8px 24px -6px rgba(46,46,46,0.08)`, hover `translateY(-4px)` y `0 14px 30px -8px rgba(46,46,46,0.14)`; fotos `176px`, productos `160px`, cuerpo `padding 20px`; ticket radio `16px`, borde izq. `6px #759359`, padding `24px` | `app/ComunidadHome.js`, `app/categoria/[slug]/page.js`, `app/seguros/page.js` |
| Tarjetas de servicios `.serviceListingCard`, `.serviceListingImage`, `.serviceListingBody`, `.serviceListingName`, `.serviceListingMeta`, `.serviceListingRating`, `.serviceListingStars`, `.serviceListingPrice` | fondo `#FFFFFF`, radio `8px`, borde `0.5px #D8E5C0`, sin sombra; grilla `1/2/4`, `gap 24px`; foto `176px`; cuerpo `padding 16px`, `gap 4px`; orden: nombre `18px/700`, horario, dirección y distancia `12px/400`, estrellas `12px #759359` + opiniones `12px`, precio `15px/700`; toda la tarjeta abre «Aquí continúa en el link de [negocio]» | `app/categoria/[slug]/page.js` (solo `guarderias`, `bano`, `entrenamiento`, `veterinarias`) |
| Barra de retorno `.backBar`, `.backLink` | sticky `top 80px`, fondo `#D8E5C0`, borde inferior `1px rgba(117,147,89,0.25)`, padding `12px 40/16px`; enlace `15px/600`, color `#759359` | `app/seguros/page.js`, `app/categoria/[slug]/page.js`, `app/negocio/[id]/page.js` |
| Banner de seguros `.insuranceBanner`, `.insuranceTitle`, `.insuranceSubtitle`, `.insuranceBtn` | fondo `#CC6633`, radio `24px`, alto mín. `300/320/240px`, padding `28/32/20px`; título `24/28px` `800`, subtítulo `15/18px`, formas orgánicas en `#759359`/`#D8E5C0`/`#FAF7F0`; botón crema `15px/700` radio `999px` | `app/ComunidadHome.js` |
| Footer `.siteFooter`, `.footerGrid`, `.footerLogo`, `.footerColTitle`, `.footerBottom` | fondo `#D8E5C0`, padding `48px 0 24px`, margen superior `16px`; grilla `1/2/1.6fr 1fr 1fr 1fr`, `gap 32px`, `margin-bottom 40px`; logo `40px`; títulos `14px/700`, texto `14px`, pie `12px`, borde superior `1px rgba(117,147,89,0.25)` | `app/SiteChrome.js` |
| Modal `.modalOverlay`, `.modalCard`, `.modalBody`, `.modalTitle`, `.toast` | overlay `rgba(46,46,46,0.7)` + `blur(4px)`; tarjeta radio `24px`, máx. `512px`, fondo `#FAF7F0`, sombra `0 25px 50px -12px rgba(46,46,46,0.25)`; cuerpo `padding 24px`; título `20/24px/700`; toast radio `16px`, `14px/500`, sombra `0 20px 25px -5px rgba(46,46,46,0.2)` | `app/ComunidadHome.js`, `app/seguros/page.js`, `app/categoria/[slug]/page.js`, `app/negocio/[id]/page.js`, `app/SiteChrome.js` |
| Escala real completa | tamaños `10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 28, 30, 34, 36, 42px`; radios `8, 12, 16, 24, 999px` y formas orgánicas; 10 sombras; gaps `4, 6, 8, 10, 12, 16, 20, 24, 32px`; 50 variantes de padding | `app/page.module.css` |

### No usar

Clases definidas en `app/page.module.css` que ya no se usan: `.navActive`, `.heroSubtitle`, `.desktopFilterBar`, `.filterColCategory`, `.filterColTipo`, `.filterColZona`, `.filterColSubmit`, `.filterField`, `.mobileSearchWrap`, `.mobileSearchBtn`, `.mobileSearchAction`, `.mobileFilterPanel`, `.applyBtn`, `.categorySection`, `.circleRow`, `.catCircle`, `.catRing`, `.catRingActive`, `.ringGreen`, `.ringLight`, `.catImg`, `.catLabel`, `.catLabelActive`, `.cardSoft`.

### Por decidir (diferencias entre `AGENTS.md` y `app/`)

1. Tipografía: la tabla lista 6 tamaños (`34/28/24/18/18/15`); `app/page.module.css` usa 16 (`10–42px`).
2. Contenedor: `~1200px` y `~24/16px` vs `1440px` y `40/24/16px`.
3. Header: `~72px` y radio `~8px` vs `80px`, `.navItem` radio `12px` y activo con texto verde + subrayado `2px` (sin relleno).
4. Tarjetas: `#FFFFFF`, radio `~12px`, sombra `0 4px 16px rgba(46,46,46,0.06)`, padding `~24px`, gap `~20px` vs `#FAF7F0`/`#FFFFFF`, radios `16/24px`, sombra `0 8px 24px -6px rgba(46,46,46,0.08)`, padding `20/24px`, gap `24px`.
5. Botones: conviven 4 botones naranja con `11/12/15px` y radios `16/999px`, además de `.actionGreen`, `.actionOutline`, `.fullOrangeBtn`, `.fullGreenBtn` e `.insuranceBtn`.
6. Sombras: 10 variantes en `app/page.module.css` frente a 1 valor aproximado en la tabla.
7. Filtros: una sola caja de búsqueda en Home, barra de 5 campos en `/categoria/[slug]` y píldoras de marca en `/seguros`.
8. Retorno: «← Volver a Comunidad» en `.backBar` y «Volver a Comunidad» sin flecha en modales de continuación.
9. Logo del header: 3 alturas (`44/34/36px`) frente a una sola medida en la guía.
10. Fotos provisionales de Unsplash en `app/comunidadData.js`, fuera de `marca/` y `maquetas/`.
11. Reutilización cruzada: `app/seguros/page.js` usa `.ticketCard`, `.ticketTag`, `.ticketTitle` y `.footerColTitle` (este último como rótulo de listas en el modal).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
