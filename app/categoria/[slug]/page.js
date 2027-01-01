"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import styles from "../../page.module.css";
import { SiteHeader, SiteFooter } from "../../SiteChrome";
import {
  asignarPortadas,
  CATEGORY_CIRCLES,
  galeriaDesde,
  interpretarBusqueda,
  PRODUCT_CATALOG,
  PRODUCT_CATEGORIES,
  PROVIDERS,
  SERVICE_LISTINGS,
  SERVICIOS_CATEGORIAS,
} from "../../comunidadData";

export default function CategoriaPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") || "").trim();
  const zonaParam = (searchParams.get("zona") || "").trim();
  const desdeHome = searchParams.get("desde") === "home";
  const interpretada = q ? interpretarBusqueda(q) : null;
  const slug = interpretada ? interpretada.slug : String(params.slug || "");
  const categoria = CATEGORY_CIRCLES.find((c) => c.cat === slug);
  const sinResultado = Boolean(q) && !interpretada;
  const esNegocios = slug === "negocios";
  const esServicio = SERVICIOS_CATEGORIAS.has(slug) || esNegocios;
  const servicioId = searchParams.get("servicio");
  const detalle =
    esServicio && servicioId
      ? SERVICE_LISTINGS.find((p) => p.id === servicioId)
      : null;
  const esProductos = slug === "productos";
  const productoId = searchParams.get("producto");
  const productoDetalle =
    esProductos && productoId
      ? PRODUCT_CATALOG.find((p) => p.id === productoId)
      : null;

  const base = useMemo(() => {
    const enZona = (p) =>
      !zonaParam || zonaParam === "todas" || p.zona === zonaParam;
    if (esNegocios) return SERVICE_LISTINGS.filter(enZona);
    if (esServicio)
      return SERVICE_LISTINGS.filter(
        (p) => p.categoria === slug && enZona(p)
      );
    const lista =
      slug === "todas"
        ? PROVIDERS
        : PROVIDERS.filter((p) => p.categorias.includes(slug));
    return lista.filter(enZona);
  }, [slug, esServicio, zonaParam]);

  const serviciosDisponibles = useMemo(() => {
    const nombres = new Set();
    base.forEach((p) =>
      p.servicios.forEach((s) => nombres.add(s.nombre))
    );
    return Array.from(nombres);
  }, [base]);

  const [buscar, setBuscar] = useState("");
  const [servicio, setServicio] = useState("todos");
  const [horario, setHorario] = useState("todos");
  const [disponibilidad, setDisponibilidad] = useState("todas");
  const [orden, setOrden] = useState("relevancia");
  const [continuacion, setContinuacion] = useState(null);
  const [agendado, setAgendado] = useState(false);
  const [zonaProducto, setZonaProducto] = useState(() =>
    zonaParam && PRODUCT_CATALOG.some((p) => p.zona === zonaParam)
      ? zonaParam
      : "todas"
  );
  const [mascotaProducto, setMascotaProducto] = useState("Todos");
  const [categoriaSubcategoria, setCategoriaSubcategoria] = useState("todas");
  const [buscarProducto, setBuscarProducto] = useState("");
  const [comprado, setComprado] = useState(false);
  const [fotoActiva, setFotoActiva] = useState(0);

  useEffect(() => {
    if (detalle || productoDetalle) return;
    const y = sessionStorage.getItem("detalleScroll");
    if (y === null) return;
    sessionStorage.removeItem("detalleScroll");
    requestAnimationFrame(() => window.scrollTo(0, Number(y)));
  }, [detalle, productoDetalle]);

  const zonasProductos = useMemo(
    () => Array.from(new Set(PRODUCT_CATALOG.map((p) => p.zona))),
    []
  );

  function limpiarProductos() {
    setZonaProducto("todas");
    setMascotaProducto("Todos");
    setCategoriaSubcategoria("todas");
    setBuscarProducto("");
  }

  function abrirDetalleProducto(producto) {
    sessionStorage.setItem("detalleScroll", String(window.scrollY));
    sessionStorage.setItem("detalleDesdeLista", "1");
    setComprado(false);
    setFotoActiva(0);
    router.push(`/categoria/productos?producto=${producto.id}`);
  }

  const productosFiltrados = useMemo(() => {
    const coincide = (p, usarZona) =>
      (usarZona ? zonaProducto === "todas" || p.zona === zonaProducto : true) &&
      (mascotaProducto === "Todos" || p.mascota === mascotaProducto) &&
      (categoriaSubcategoria === "todas" ||
        p.categoria === categoriaSubcategoria ||
        p.subcategoria === categoriaSubcategoria) &&
      (!buscarProducto.trim() ||
        `${p.nombre} ${p.descripcion} ${p.tienda} ${p.zona} ${p.subcategoria}`
          .toLowerCase()
          .includes(buscarProducto.trim().toLowerCase()));

    let lista = PRODUCT_CATALOG.filter((p) => coincide(p, true));
    let avisoZona = "";
    if (lista.length === 0 && zonaProducto !== "todas") {
      lista = PRODUCT_CATALOG.filter((p) => coincide(p, false));
      avisoZona = `Sin resultados en ${zonaProducto}. Mostramos productos de Ciudad de Panamá.`;
    }

    return {
      lista: [...lista].sort(
        (a, b) => Number(b.recomendado) - Number(a.recomendado)
      ),
      avisoZona,
    };
  }, [zonaProducto, mascotaProducto, categoriaSubcategoria, buscarProducto]);

  function abrirDetalle(provider) {
    sessionStorage.setItem("detalleScroll", String(window.scrollY));
    sessionStorage.setItem("detalleDesdeLista", "1");
    setAgendado(false);
    router.push(
      `/categoria/${slug}?servicio=${provider.id}${q ? `&q=${encodeURIComponent(q)}` : ""}`
    );
  }

  function volverLista() {
    if (desdeHome) {
      router.push("/");
      return;
    }
    if (sessionStorage.getItem("detalleDesdeLista") === "1") {
      sessionStorage.removeItem("detalleDesdeLista");
      router.back();
      return;
    }
    router.push(`/categoria/${slug}${q ? `?q=${encodeURIComponent(q)}` : ""}`);
  }

  function volver() {
    sessionStorage.setItem("comunidadRestore", "1");
    router.push("/");
  }

  function abrirContinuacion(negocio, destino) {
    setContinuacion({ negocio, destino });
  }

  const lista = useMemo(() => {
    const filtrados = base.filter((p) => {
      const coincideTexto =
        !buscar.trim() ||
        `${p.nombre} ${p.zona} ${p.direccion || ""} ${p.descripcion || ""} ${p.servicios
          .map((s) => s.nombre)
          .join(" ")} ${(p.productos || []).map((pr) => pr.nombre).join(" ")}`
          .toLowerCase()
          .includes(buscar.trim().toLowerCase());
      const coincideServicio =
        servicio === "todos" ||
        p.servicios.some((s) => s.nombre === servicio);
      const coincideHorario = horario === "todos" || p.horario === horario;
      const coincideDisponibilidad =
        disponibilidad === "todas" || p.disponibilidad === disponibilidad;
      return (
        coincideTexto &&
        coincideServicio &&
        coincideHorario &&
        coincideDisponibilidad
      );
    });

    if (orden === "precio-asc")
      return [...filtrados].sort((a, b) => a.precioNum - b.precioNum);
    if (orden === "precio-desc")
      return [...filtrados].sort((a, b) => b.precioNum - a.precioNum);
    if (orden === "zona")
      return [...filtrados].sort((a, b) => a.zona.localeCompare(b.zona, "es"));
    return filtrados;
  }, [base, buscar, servicio, horario, disponibilidad, orden]);

  const portadasServicios = asignarPortadas("negocios", lista);

  const chips = [
    buscar.trim() && { label: buscar.trim(), clear: () => setBuscar("") },
    servicio !== "todos" && {
      label: servicio,
      clear: () => setServicio("todos"),
    },
    horario !== "todos" && {
      label: horario,
      clear: () => setHorario("todos"),
    },
    disponibilidad !== "todas" && {
      label: disponibilidad,
      clear: () => setDisponibilidad("todas"),
    },
  ].filter(Boolean);

  function limpiar() {
    setBuscar("");
    setServicio("todos");
    setHorario("todos");
    setDisponibilidad("todas");
    setOrden("relevancia");
  }

  if (productoDetalle) {
    return (
      <div className={styles.page}>
        <SiteHeader />

        <div className={styles.backBar}>
          <div className={styles.backInner}>
            <button
              type="button"
              className={styles.backLink}
              onClick={volverLista}
            >
              Volver
            </button>
          </div>
        </div>

        <main>
          <section className={styles.sectionBlock}>
            <div className={styles.siteContainer}>
              <div className={styles.detailCard}>
                <div className={styles.detailGrid}>
                  <div className={styles.detailMedia}>
                    <img
                      src={productoDetalle.fotos[fotoActiva]}
                      alt={productoDetalle.nombre}
                      className={styles.detailMainPhoto}
                    />
                    <div className={styles.detailThumbs}>
                      {productoDetalle.fotos.map((foto, i) => (
                        <button
                          key={i}
                          type="button"
                          className={styles.detailThumbBtn}
                          aria-label={`Foto ${i + 1} de ${productoDetalle.nombre}`}
                          onClick={() => setFotoActiva(i)}
                        >
                          <img
                            src={foto}
                            alt=""
                            className={styles.detailThumb}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className={styles.detailBody}>
                    <p className={styles.eyebrowGreen}>
                      {productoDetalle.categoria} · {productoDetalle.subcategoria}
                    </p>
                    <h1 className={styles.virtualTitle}>
                      {productoDetalle.nombre}
                    </h1>
                    <p className={styles.serviceName}>{productoDetalle.tienda}</p>
                    <p className={styles.providerMeta}>
                      {productoDetalle.descripcion}
                    </p>
                    <p className={styles.providerMeta}>
                      {productoDetalle.zona} · Ciudad de Panamá
                    </p>
                    {productoDetalle.oferta && (
                      <div className={styles.brandFilterRow} style={{ marginBottom: 0 }}>
                        <span className={styles.cardPill}>Oferta</span>
                      </div>
                    )}
                    <p className={styles.servicePrice}>
                      {productoDetalle.precio}
                    </p>
                    <div
                      className={styles.modalActions}
                      style={{ justifyContent: "flex-start" }}
                    >
                      {productoDetalle.requiereReceta && (
                        <span className={styles.eyebrowOrange}>
                          Requiere receta
                        </span>
                      )}
                      {productoDetalle.sinCompra ? (
                        <span className={styles.eyebrowGreen}>
                          Se aplica en la veterinaria
                        </span>
                      ) : (
                        <button
                          type="button"
                          className={styles.actionGreen}
                          onClick={() => setComprado(true)}
                        >
                          {comprado ? "Próximamente" : "Comprar"}
                        </button>
                      )}
                      <a
                        className={styles.actionOutline}
                        href={productoDetalle.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver más de este negocio
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    );
  }

  if (esProductos) {
    const { lista, avisoZona } = productosFiltrados;
    const portadasProductos = asignarPortadas("productos", lista);
    const chipsProductos = [
      categoriaSubcategoria !== "todas" && {
        label: categoriaSubcategoria,
        clear: () => setCategoriaSubcategoria("todas"),
      },
      zonaProducto !== "todas" && {
        label: zonaProducto,
        clear: () => setZonaProducto("todas"),
      },
      mascotaProducto !== "Todos" && {
        label: mascotaProducto,
        clear: () => setMascotaProducto("Todos"),
      },
      buscarProducto.trim() && {
        label: buscarProducto.trim(),
        clear: () => setBuscarProducto(""),
      },
    ].filter(Boolean);

    return (
      <div className={styles.page}>
        <SiteHeader />

        <div className={styles.backBar}>
          <div className={styles.backInner}>
            <button
              type="button"
              className={styles.backLink}
              onClick={volver}
            >
              ← Volver a Comunidad
            </button>
          </div>
        </div>

        <main>
          <section className={styles.categoryHead}>
            <div className={styles.siteContainer}>
              <h1 className={styles.categoryTitle}>Productos</h1>
              <p className={styles.categoryNote}>
                {lista.length} producto{lista.length === 1 ? "" : "s"} disponible
                {lista.length === 1 ? "" : "s"} · Explora, filtra y elige sin
                salir de Pikety
              </p>
            </div>
          </section>

          <section
            className={styles.sectionBlock}
            style={{ paddingTop: 0, paddingBottom: 48 }}
          >
            <div className={styles.siteContainer}>
              <div className={styles.productFiltersTop}>
                <div className={styles.productSearchWrap}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className={styles.productSearchIcon}
                    aria-hidden="true"
                  >
                    <path
                      d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <input
                    id="prodBuscar"
                    type="search"
                    className={`${styles.fieldSelect} ${styles.productSearchInput}`}
                    placeholder="Encuentra un producto"
                    value={buscarProducto}
                    onChange={(e) => setBuscarProducto(e.target.value)}
                  />
                </div>
                <div className={styles.productFiltersLeft}>
                  <select
                    id="prodCat"
                    className={styles.fieldSelect}
                    aria-label="Todas las categorías"
                    value={categoriaSubcategoria}
                    onChange={(e) => setCategoriaSubcategoria(e.target.value)}
                  >
                    <option value="todas">Todas las categorías</option>
                    {Object.entries(PRODUCT_CATEGORIES).map(([cat, items]) => (
                      <optgroup key={cat} label={cat}>
                        <option value={cat}>{cat}</option>
                        {items.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <select
                    id="prodZona"
                    className={styles.fieldSelect}
                    aria-label="Todas las zonas"
                    value={zonaProducto}
                    onChange={(e) => setZonaProducto(e.target.value)}
                  >
                    <option value="todas">Todas las zonas</option>
                    {zonasProductos.map((zona) => (
                      <option key={zona} value={zona}>
                        {zona}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.brandFilterRow} style={{ marginTop: 16 }}>
                {["Todos", "Perros", "Gatos", "Otros"].map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={
                      mascotaProducto === m
                        ? styles.actionGreen
                        : styles.actionOutline
                    }
                    aria-pressed={mascotaProducto === m}
                    onClick={() => setMascotaProducto(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {avisoZona && (
                <p className={styles.categoryNote} style={{ marginBottom: 16 }}>
                  {avisoZona}
                </p>
              )}

              {chipsProductos.length > 0 && (
                <div className={styles.filterChips}>
                  {chipsProductos.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      className={styles.filterChip}
                      onClick={chip.clear}
                    >
                      {chip.label}
                      <span className={styles.chipClose} aria-hidden="true">
                        ×
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className={styles.verTodasBtn}
                    onClick={limpiarProductos}
                  >
                    Limpiar
                  </button>
                </div>
              )}

              {lista.length === 0 ? (
                <div className={styles.emptyState} style={{ marginTop: 24 }}>
                  <p>No encontramos productos con esos filtros.</p>
                  <button
                    type="button"
                    className={styles.verTodasBtn}
                    onClick={limpiarProductos}
                  >
                    Limpiar filtros
                  </button>
                </div>
              ) : (
                <div className={styles.businessGrid} style={{ marginTop: 24 }}>
                  {lista.map((producto, idx) => {
                    const conFoto = {
                      ...producto,
                      fotos: galeriaDesde(
                        "productos",
                        portadasProductos[idx],
                        producto.categoria
                      ),
                    };
                    return (
                    <button
                      key={conFoto.id}
                      type="button"
                      className={styles.serviceListingCard}
                      onClick={() => abrirDetalleProducto(conFoto)}
                    >
                      <span className={styles.productOfferWrap}>
                        <img
                          src={portadasProductos[idx]}
                          alt={producto.nombre}
                          className={styles.serviceListingImage}
                        />
                        {producto.oferta && (
                          <span className={styles.productOfferBadge}>Oferta</span>
                        )}
                      </span>
                      <span className={styles.serviceListingBody}>
                        <span className={styles.serviceListingName}>
                          {producto.nombre}
                        </span>
                        <span className={styles.serviceListingMeta}>
                          {producto.descripcion}
                        </span>
                        <span className={styles.serviceListingMeta}>
                          {producto.tienda} · {producto.zona}
                        </span>
                        <span className={styles.serviceListingPrice}>
                          {producto.precio}
                        </span>
                      </span>
                    </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    );
  }

  if (detalle) {
    return (
      <div className={styles.page}>
        <SiteHeader />

        <div className={styles.backBar}>
          <div className={styles.backInner}>
            <button
              type="button"
              className={styles.backLink}
              onClick={volverLista}
            >
              Volver
            </button>
          </div>
        </div>

        <main>
          <section className={styles.sectionBlock}>
            <div className={styles.siteContainer}>
              <div className={styles.detailCard}>
                <div className={styles.detailGallery}>
                  {detalle.fotos.map((foto, i) => (
                    <img
                      key={i}
                      src={foto}
                      alt={detalle.nombre}
                      className={styles.detailPhoto}
                    />
                  ))}
                </div>
                <div className={styles.detailBody}>
                  <p className={styles.eyebrowGreen}>{categoria?.label}</p>
                  <h1 className={styles.virtualTitle}>
                    {detalle.servicios[0]?.nombre}
                  </h1>
                  <p className={styles.serviceName}>{detalle.nombre}</p>
                  <p className={styles.providerMeta}>
                    {detalle.direccion} · {detalle.distancia}
                  </p>
                  <p className={styles.serviceListingRating}>
                    <span className={styles.serviceListingStars}>★★★★★</span>{" "}
                    {detalle.opiniones} opiniones
                  </p>
                  <div className={styles.serviceList}>
                    {detalle.precios.map((precio) => (
                      <div key={precio.etiqueta} className={styles.serviceCard}>
                        <span className={styles.serviceName}>
                          {precio.etiqueta}
                        </span>
                        <span className={styles.servicePrice}>
                          {precio.valor}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className={styles.modalActions}>
                    <button
                      type="button"
                      className={styles.actionGreen}
                      onClick={() => setAgendado(true)}
                    >
                      {agendado ? "Próximamente" : "Agendar este servicio"}
                    </button>
                    <a
                      className={styles.actionOutline}
                      href={detalle.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver más de este negocio
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <SiteHeader />

      <div className={styles.backBar}>
        <div className={styles.backInner}>
          <button
            type="button"
            className={styles.backLink}
            onClick={detalle ? volverLista : volver}
          >
            {detalle ? "Volver" : "← Volver a Comunidad"}
          </button>
        </div>
      </div>

      <main>
        <section className={styles.categoryHead}>
          <div className={styles.siteContainer}>
            <h1 className={styles.categoryTitle}>
              {sinResultado
                ? "Categorías"
                : esNegocios
                  ? "Negocios"
                  : categoria
                    ? categoria.label
                    : "Categoría"}
            </h1>
            <p className={styles.categoryNote}>
              {sinResultado
                ? "Elige una categoría"
                : `${lista.length} negocio${lista.length === 1 ? "" : "s"} disponible${lista.length === 1 ? "" : "s"} · Explora, filtra y elige sin salir de Pikety`}
            </p>
          </div>
        </section>

        <section className={styles.sectionBlock} style={{ paddingTop: 0 }}>
          <div className={styles.siteContainer}>
            <div className={styles.categoryFilterBar}>
              <div>
                <label htmlFor="catBuscar" className={styles.fieldLabel}>
                  Buscar
                </label>
                <input
                  id="catBuscar"
                  aria-label="Buscar"
                  type="search"
                  className={styles.fieldSelect}
                  placeholder="Negocio, servicio o zona"
                  value={buscar}
                  onChange={(e) => setBuscar(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="catServicio" className={styles.fieldLabel}>
                  Servicio
                </label>
                <select
                  id="catServicio"
                  className={styles.fieldSelect}
                  value={servicio}
                  onChange={(e) => setServicio(e.target.value)}
                >
                  <option value="todos">Todos</option>
                  {serviciosDisponibles.map((nombre) => (
                    <option key={nombre} value={nombre}>
                      {nombre}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="catHorario" className={styles.fieldLabel}>
                  Horario
                </label>
                <select
                  id="catHorario"
                  className={styles.fieldSelect}
                  value={horario}
                  onChange={(e) => setHorario(e.target.value)}
                >
                  <option value="todos">Todos</option>
                  <option value="Diurno">Diurno</option>
                  <option value="Diurna y nocturna">Diurna y nocturna</option>
                </select>
              </div>
              <div>
                <label htmlFor="catDisponibilidad" className={styles.fieldLabel}>
                  Disponibilidad
                </label>
                <select
                  id="catDisponibilidad"
                  className={styles.fieldSelect}
                  value={disponibilidad}
                  onChange={(e) => setDisponibilidad(e.target.value)}
                >
                  <option value="todas">Todas</option>
                  <option value="Abierto">Abierto</option>
                </select>
              </div>
              <div>
                <label htmlFor="catOrden" className={styles.fieldLabel}>
                  Ordenar por
                </label>
                <select
                  id="catOrden"
                  className={styles.fieldSelect}
                  value={orden}
                  onChange={(e) => setOrden(e.target.value)}
                >
                  <option value="relevancia">Relevancia</option>
                  <option value="precio-asc">Precio: menor a mayor</option>
                  <option value="precio-desc">Precio: mayor a menor</option>
                  <option value="zona">Zona: A–Z</option>
                </select>
              </div>
            </div>

            {chips.length > 0 && (
              <div className={styles.filterChips}>
                {chips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    className={styles.filterChip}
                    onClick={chip.clear}
                  >
                    {chip.label}
                    <span className={styles.chipClose} aria-hidden="true">
                      ×
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  className={styles.verTodasBtn}
                  onClick={limpiar}
                >
                  Limpiar
                </button>
              </div>
            )}

            {sinResultado && (
              <div className={styles.brandFilterRow}>
                {CATEGORY_CIRCLES.map((circle) => (
                  <button
                    key={circle.cat}
                    type="button"
                    className={styles.actionOutline}
                    onClick={() => router.push(`/categoria/${circle.cat}`)}
                  >
                    {circle.label}
                  </button>
                ))}
              </div>
            )}

            {lista.length === 0 ? (
              <div className={styles.emptyState} style={{ marginTop: 24 }}>
                <p>No encontramos negocios con esos filtros.</p>
                <button
                  type="button"
                  className={styles.verTodasBtn}
                  onClick={limpiar}
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div
                className={styles.businessGrid}
                style={{ marginTop: 28 }}
                aria-label="Negocios de la categoría"
              >
                {lista.map((provider, idx) =>
                  esServicio ? (
                    <button
                      key={provider.id}
                      type="button"
                      className={styles.serviceListingCard}
                      onClick={() =>
                        abrirDetalle({
                          ...provider,
                          foto: portadasServicios[idx],
                          fotos: galeriaDesde("negocios", portadasServicios[idx]),
                        })
                      }
                    >
                      <img
                        src={portadasServicios[idx]}
                        alt={provider.nombre}
                        className={styles.serviceListingImage}
                      />
                      <span className={styles.serviceListingBody}>
                        <span className={styles.serviceListingName}>
                          {provider.nombre}
                        </span>
                        <span className={styles.serviceListingMeta}>
                          {provider.horario}
                        </span>
                        <span className={styles.serviceListingMeta}>
                          {provider.direccion}
                        </span>
                        <span className={styles.serviceListingMeta}>
                          {provider.distancia}
                        </span>
                        <span className={styles.serviceListingRating}>
                          <span className={styles.serviceListingStars}>★★★★★</span>{" "}
                          {provider.opiniones} opiniones
                        </span>
                        <span className={styles.serviceListingPrice}>
                          {provider.precio}
                        </span>
                      </span>
                    </button>
                  ) : (
                  <article key={provider.id} className={styles.businessCard}>
                    <div className={styles.cardImageWrap}>
                      <img
                        src={provider.foto}
                        alt={provider.nombre}
                        className={styles.cardImage}
                      />
                    </div>
                    <div className={styles.cardBody}>
                      <div>
                        <div className={styles.providerHead}>
                          <span
                            className={`${styles.providerLogo} ${
                              styles[
                                provider.logoColor === "green"
                                  ? "logoGreen"
                                  : provider.logoColor === "orange"
                                    ? "logoOrange"
                                    : "logoLight"
                              ]
                            }`}
                            aria-hidden="true"
                          >
                            {provider.iniciales}
                          </span>
                          <div>
                            <h2 className={styles.providerName}>
                              {provider.nombre}
                            </h2>
                            <p className={styles.providerMeta}>
                              {provider.zona} · {provider.distancia} ·{" "}
                              {provider.opiniones} opiniones
                            </p>
                          </div>
                        </div>
                        <span className={styles.cardPill}>{provider.precio}</span>
                      </div>
                      <div className={styles.cardActions}>
                        <button
                          type="button"
                          className={styles.pillOrange}
                          onClick={() =>
                            abrirContinuacion(
                              provider.nombre,
                              provider.servicios[0]?.nombre ||
                                provider.productos[0]?.nombre ||
                                categoria?.label ||
                                "su categoría"
                            )
                          }
                        >
                          Ver detalles
                        </button>
                        <button
                          type="button"
                          className={styles.actionOutline}
                          onClick={() =>
                            abrirContinuacion(
                              provider.nombre,
                              categoria?.label || "su negocio"
                            )
                          }
                        >
                          Ver más de este negocio
                        </button>
                      </div>
                    </div>
                  </article>
                  )
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />

      {continuacion && (
        <div
          className={styles.modalOverlay}
          onClick={() => setContinuacion(null)}
          role="presentation"
        >
          <div
            className={styles.modalCard}
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalBody}>
              <p className={styles.modalSubtitle}>Ir al sitio del proveedor</p>
              <p className={styles.modalDesc}>
                {continuacion.negocio} · Vista de ejemplo
              </p>
              <div className={styles.modalActions}>
                <button
                  type="button"
                  className={styles.pillOrange}
                  onClick={() => setContinuacion(null)}
                >
                  Volver a Comunidad
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
