# Definición de Producto — Pikety Comunidad

> Documento de definición del producto Pikety Comunidad.

## 1. Propósito y Descripción General

- **Contexto:** Pikety es un SaaS ya existente y en producción que reúne en un solo lugar la industria de mascotas:
  - **Proveedores** (veterinarias, guarderías, hoteles, baños, entrenamiento): gestionan servicios, agenda, cupos, cobros, historial de clientes y avisos al dueño (comidas, medicamentos, avance del servicio).
  - **Dueños:** llevan el historial de sus mascotas (compras, vacunas, desparasitaciones, historia clínica) y compran paquetes de servicios para usarlos cuando quieran.
  - **Refugios y ONG:** controlan las mascotas en adopción y les hacen seguimiento.
  - **Tiendas:** cargan su inventario y stock.
- **Pikety Comunidad (este proyecto):** Producto de Comunidad completo, construido por partes empezando por el **Home**. Muestra el panorama de la zona o país del visitante (en este prototipo, Panamá): servicios de proveedores, productos, mascotas en adopción de refugios, mascotas perdidas y sitios pet friendly. Incluye listas con filtros; al hacer clic se abre el detalle y desde ahí un enlace a la landing page del proveedor o refugio (por ahora, de ejemplo).
- **Principio de integración con producción:** Se respetan el diseño y la marca actuales. No se rehacen las landing pages ni los flujos de agenda, hospitalización o gestión que ya funcionan en producción; la Comunidad construye sus propias listas con filtros y vistas de detalle y enlaza hacia las landing pages existentes.

## 2. Usuarios y Roles

- **Dueño o visitante (sin iniciar sesión):**
  - Puede explorar, filtrar y ver detalles.
  - No publica, no chatea y no paga.

## 3. Funcionalidades Principales

- **Comportamiento general de exploración:**
  - Listas con filtros y vistas de detalle para proveedores y servicios, productos, adopción, mascotas perdidas y sitios pet friendly, con el diseño actual.
  - Desde el detalle se enlaza a la landing page del proveedor o refugio (por ahora, enlace de ejemplo).
  - Mientras se construye por partes, las secciones que aún no estén listas muestran **"Próximamente"**.
- **Navegación y Home (basado en `maquetas/home-comunidad.png` e íconos en `maquetas/`):**
  - **Menú superior:** **Comunidad** lleva al Home y aparece activo en verde. **Inicio** no se marca como activo. **Inicio**, **Servicios**, **Especialistas**, **Productos** y **Entrar** se muestran igual que en la maqueta, pero por ahora dicen **"Próximamente"**.
  - **Ruta (breadcrumb):** Se muestra `Inicio > Comunidad`.
  - **Barra de eventos:** Queda fuera de esta versión (anotada como pendiente).
- **Orden de construcción por partes:**
  1. **Home** (primera parte a construir, con sus 7 tarjetas e íconos en `maquetas/`).
  2. **Sitios pet friendly**
  3. **Adopción** (la tarjeta "Adopción y padrinazgo" abre la lista de mascotas en adopción; el padrinazgo muestra **"Próximamente"**).
  4. **Proveedores y productos**
  5. **Mascotas perdidas**
  6. **Voluntariado**
  7. **TINDOG**
  8. **Programas**
  9. **Pikety Lovers** (de último)

## 4. Reglas de Negocio y Datos

- **Datos:** Todos los negocios, refugios, eventos, precios y zonas serán inventados.
- **Recursos gráficos:** Los íconos de las tarjetas se quedan en `maquetas/`.
- **Ubicación, idioma y moneda (prototipo):**
  - Ambientado en **Panamá** (zonas inventadas dentro de Ciudad de Panamá).
  - Interfaz en **español** y precios en **dólares (USD)**.
- **Escalabilidad multipaís:**
  - Pikety funcionará en varios países, donde cada país muestra sus propios datos (moneda, impuesto y documentos de identidad).
  - Para **Panamá**: ITBMS, cédula y RUC.
  - El diseño debe permitir agregar países después, pero en este prototipo solo está Panamá.
  - Como el visitante no inicia sesión ni paga en esta versión, no se piden documentos ni se calculan impuestos todavía.
- **Enlaces a landing pages de producción pendientes (usar enlaces de ejemplo por ahora):**
  - Landings de proveedores / servicios — _enlace real pendiente_
  - Landings de clínicas / especialistas — _enlace real pendiente_
  - Landings de refugios / adopción — _enlace real pendiente_
  - Landings de mascotas perdidas — _enlace real pendiente_
- **Pendientes fuera de esta versión:**
  - Barra de eventos en la parte superior del Home.

## 5. Alcance y Fuera de Alcance

- **En alcance:**
  - Comunidad como producto completo, construido por partes empezando únicamente por el **Home**.
  - Listas con filtros y vistas de detalle para proveedores y servicios, adopción, mascotas perdidas, sitios pet friendly y productos; además de Voluntariado, TINDOG, Programas y Pikety Lovers.
  - Enlaces de ejemplo desde el detalle hacia las landing pages de producción.
  - Uso exclusivo de datos inventados.
- **Fuera de alcance:**
  - Rehacer las landing pages, agenda, hospitalización o gestión que ya funcionan en producción.
  - Barra de eventos (pendiente para una versión posterior).
  - Inicio de sesión / autenticación.
  - Publicar contenido, chatear o realizar pagos.
