"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { SiteHeader, SiteFooter } from "./SiteChrome";
import {
  ADOPT_DATA,
  asignarPortadas,
  BIZ_DATA,
  CATEGORY_CIRCLES,
  DESKTOP_ACCESS,
  FRIENDLY_DATA,
  galeriaDesde,
  INSURANCE_BANNER,
  buscarHome,
  interpretarBusqueda,
  LOST_DATA,
  PACKAGES,
  PROD_DATA,
  SOON_ITEMS,
  VETS_DATA,
} from "./comunidadData";

const PLACEHOLDERS_HOME = [
  "Baño para mi perro",
  "Comida para gato",
  "Guardería en San Francisco",
];

const ESPECIALES_LABEL = {
  adopcion: "Adopción",
  perdidas: "Mascotas perdidas",
  petfriendly: "Sitios pet friendly",
};

function IconoAcceso({ kind }) {
  if (kind === "green") {
    return (
      <svg className={styles.accessSvg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 12l9-8 9 8M5 10v10h14V10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "orange") {
    return (
      <svg className={styles.accessSvg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className={styles.accessSvg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconoSeguro({ name }) {
  if (name === "shield") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={styles.insuranceIconSvg} aria-hidden="true">
        <path d="M12 2l8 3.5v6c0 5.2-3.4 9.2-8 10.5-4.6-1.3-8-5.3-8-10.5v-6L12 2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="12" cy="11.5" r="2.5" fill="currentColor" />
        <circle cx="8.8" cy="8.8" r="1.1" fill="currentColor" />
        <circle cx="15.2" cy="8.8" r="1.1" fill="currentColor" />
        <circle cx="9.3" cy="14.3" r="1.1" fill="currentColor" />
        <circle cx="14.7" cy="14.3" r="1.1" fill="currentColor" />
      </svg>
    );
  }
  if (name === "paw") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={styles.insuranceIconSvg} aria-hidden="true">
        <ellipse cx="12" cy="15.5" rx="4.5" ry="3.5" />
        <ellipse cx="6.5" cy="10" rx="1.8" ry="2.3" />
        <ellipse cx="10" cy="7.5" rx="1.8" ry="2.3" />
        <ellipse cx="14" cy="7.5" rx="1.8" ry="2.3" />
        <ellipse cx="17.5" cy="10" rx="1.8" ry="2.3" />
      </svg>
    );
  }
  if (name === "plus") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={styles.insuranceIconSvg} aria-hidden="true">
        <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "umbrella") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={styles.insuranceIconSvg} aria-hidden="true">
        <path d="M3 12a9 9 0 0118 0H3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M12 12v7a2.5 2.5 0 005 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "heart") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={styles.insuranceIconSvg} aria-hidden="true">
        <path d="M12 21s-8-5.1-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.9-8 11-8 11z" />
      </svg>
    );
  }
  if (name === "ecg") {
    return (
      <svg viewBox="0 0 64 24" fill="none" className={styles.insuranceEcgSvg} aria-hidden="true">
        <path d="M2 12h12l4-8 6 16 5-12 4 4h29" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return null;
}

export default function ComunidadHome() {
  const router = useRouter();
  const [busqueda, setBusqueda] = useState("");
  const [resultadosVisibles, setResultadosVisibles] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [bizLista, setBizLista] = useState(BIZ_DATA);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState(null);
  const [continuacion, setContinuacion] = useState(null);
  const chipsRef = useRef(null);
  const [mostrarFlecha, setMostrarFlecha] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (sessionStorage.getItem("comunidadRestore") !== "1") return;
    sessionStorage.removeItem("comunidadRestore");
    const y = Number(sessionStorage.getItem("comunidadScroll") || 0);
    sessionStorage.removeItem("comunidadScroll");
    requestAnimationFrame(() => window.scrollTo(0, y));
    return;
  }, []);

  useEffect(() => {
    if (busqueda.trim()) return;
    const id = setInterval(
      () => setPlaceholderIdx((i) => (i + 1) % PLACEHOLDERS_HOME.length),
      3000
    );
    return () => clearInterval(id);
  }, [busqueda]);

  useEffect(() => {
    const guardado = sessionStorage.getItem("homeBusqueda");
    if (!guardado) return;
    sessionStorage.removeItem("homeBusqueda");
    try {
      const { q, scroll } = JSON.parse(guardado);
      if (q) {
        setBusqueda(q);
        setResultadosVisibles(true);
      }
      requestAnimationFrame(() => window.scrollTo(0, Number(scroll || 0)));
    } catch {
      return;
    }
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#sec-negocios" || hash === "#sec-productos") {
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" })
      );
    }
  }, []);

  useEffect(() => {
    function medir() {
      const el = chipsRef.current;
      if (!el) return;
      setMostrarFlecha(
        window.innerWidth >= 1024 && el.scrollWidth > el.clientWidth + 4
      );
    }
    medir();
    window.addEventListener("resize", medir);
    document.fonts?.ready?.then(medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  function avanzarChips() {
    chipsRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  }

  function handleSeguros() {
    sessionStorage.setItem("comunidadScroll", String(window.scrollY));
    router.push("/seguros");
  }

  const resultados = useMemo(
    () =>
      resultadosVisibles && busqueda.trim() ? buscarHome(busqueda) : null,
    [busqueda, resultadosVisibles]
  );
  const portadasServicios = resultados
    ? asignarPortadas("negocios", resultados.servicios)
    : [];
  const portadasProductos = resultados
    ? asignarPortadas("productos", resultados.productos)
    : [];

  function handleBusquedaChange(valor) {
    setBusqueda(valor);
    if (!valor.trim()) setResultadosVisibles(false);
  }

  function handleSearch(event) {
    event.preventDefault();
    if (!busqueda.trim()) {
      setResultadosVisibles(false);
      return;
    }
    setResultadosVisibles(true);
  }

  function abrirResultado(item, grupo) {
    sessionStorage.setItem(
      "homeBusqueda",
      JSON.stringify({ q: busqueda, scroll: window.scrollY })
    );
    const slug = grupo === "servicios" ? item.categoria : "productos";
    const param = grupo === "servicios" ? "servicio" : "producto";
    router.push(`/categoria/${slug}?${param}=${item.id}&desde=home`);
  }

  function verTodosHome(grupo) {
    const slug =
      grupo === "productos"
        ? "productos"
        : interpretarBusqueda(busqueda)?.slug ||
          resultados?.servicios[0]?.categoria ||
          "negocios";
    const zona = resultados?.zona ? `&zona=${encodeURIComponent(resultados.zona)}` : "";
    router.push(
      `/categoria/${slug}?q=${encodeURIComponent(busqueda.trim())}${zona}`
    );
  }

  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  function showToast(message) {
    setToast(message);
  }

  function openModal({ title, subtitle, img, desc, badge, action }) {
    setModal({ title, subtitle, img, desc, badge, action });
  }

  function closeModal() {
    setModal(null);
  }

  function abrirContinuacion(negocio, destino) {
    setContinuacion({ negocio, destino });
  }

  function goToAccess(item) {
    scrollToSection(item.target);
  }

  function handleFooter(label) {
    if (label === "Paquetes destacados") return scrollToSection("sec-paquetes");
    if (label === "Negocios y servicios") return scrollToSection("sec-negocios");
    if (label === "Veterinarias") return scrollToSection("sec-veterinarias");
    if (label === "Productos") return scrollToSection("sec-productos");
    if (label === "Adopción" || label === "Sitios pet friendly")
      return scrollToSection("sec-comunidad");
    if (label === "Mascotas perdidas") return scrollToSection("sec-perdidas");
    if (label === "Próximamente") return scrollToSection("sec-proximamente");
    showToast(`${label}: Próximamente`);
  }

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main>
        <section className={styles.heroSection}>
          <div className={styles.siteContainer}>
            <div className={styles.heroCopy}>
              <h1 className={styles.heroTitle}>¿Qué necesita hoy tu mascota?</h1>
              <p className={styles.categoryNote}>
                Agenda servicios o compra productos en tu zona.
              </p>
            </div>

            <form className={styles.singleSearchBar} onSubmit={handleSearch}>
              <input
                type="search"
                className={styles.singleSearchInput}
                placeholder={PLACEHOLDERS_HOME[placeholderIdx]}
                aria-label="Buscar en Comunidad"
                value={busqueda}
                onChange={(e) => handleBusquedaChange(e.target.value)}
              />
              <button type="submit" className={styles.searchSubmitBtn}>
                <svg viewBox="0 0 24 24" fill="none" className={styles.searchSvg} aria-hidden="true">
                  <path d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Buscar
              </button>
            </form>

            {resultados && (
              <section className={styles.homeResults} aria-label="Resultados de búsqueda">
                {resultados.especial ? (
                  <button
                    type="button"
                    className={styles.actionGreen}
                    onClick={() =>
                      router.push(
                        `/categoria/${resultados.especial}${
                          resultados.zona
                            ? `?zona=${encodeURIComponent(resultados.zona)}`
                            : ""
                        }`
                      )
                    }
                  >
                    Ver categoría: {ESPECIALES_LABEL[resultados.especial]}
                  </button>
                ) : resultados.servicios.length === 0 &&
                  resultados.productos.length === 0 ? (
                  <p className={styles.categoryNote}>
                    No encontramos eso. Prueba con una categoría.
                  </p>
                ) : (
                  <>
                    {resultados.servicios.length > 0 && (
                      <div>
                        <div className={styles.homeResultsHead}>
                          <h2 className={styles.subSectionTitle}>Servicios</h2>
                          <button
                            type="button"
                            className={styles.verTodasBtn}
                            onClick={() => verTodosHome("servicios")}
                          >
                            Ver todos
                          </button>
                        </div>
                        <div className={styles.businessGrid}>
                          {resultados.servicios.map((item, idx) => (
                            <button
                              key={item.id}
                              type="button"
                              className={styles.serviceListingCard}
                              onClick={() =>
                                abrirResultado(
                                  {
                                    ...item,
                                    foto: portadasServicios[idx],
                                    fotos: galeriaDesde(
                                      "negocios",
                                      portadasServicios[idx]
                                    ),
                                  },
                                  "servicios"
                                )
                              }
                            >
                              <img
                                src={portadasServicios[idx]}
                                alt={item.nombre}
                                className={styles.serviceListingImage}
                              />
                              <span className={styles.serviceListingBody}>
                                <span className={styles.serviceListingName}>
                                  {item.nombre}
                                </span>
                                <span className={styles.serviceListingMeta}>
                                  {item.zona} · {item.distancia}
                                </span>
                                <span className={styles.serviceListingPrice}>
                                  {item.precio}
                                </span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {resultados.productos.length > 0 && (
                      <div>
                        <div className={styles.homeResultsHead}>
                          <h2 className={styles.subSectionTitle}>Productos</h2>
                          <button
                            type="button"
                            className={styles.verTodasBtn}
                            onClick={() => verTodosHome("productos")}
                          >
                            Ver todos
                          </button>
                        </div>
                        <div className={styles.businessGrid}>
                          {resultados.productos.map((item, idx) => (
                            <button
                              key={item.id}
                              type="button"
                              className={styles.serviceListingCard}
                              onClick={() =>
                                abrirResultado(
                                  {
                                    ...item,
                                    fotos: galeriaDesde(
                                      "productos",
                                      portadasProductos[idx],
                                      item.categoria
                                    ),
                                  },
                                  "productos"
                                )
                              }
                            >
                              <img
                                src={portadasProductos[idx]}
                                alt={item.nombre}
                                className={styles.serviceListingImage}
                              />
                              <span className={styles.serviceListingBody}>
                                <span className={styles.serviceListingName}>
                                  {item.nombre}
                                </span>
                                <span className={styles.serviceListingMeta}>
                                  {item.tienda} · {item.zona} · {item.distancia}
                                </span>
                                <span className={styles.serviceListingPrice}>
                                  {item.precio}
                                </span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </section>
            )}
          </div>
        </section>

        <nav className={styles.categoryChipsWrap} aria-label="Categorías">
          <div className={styles.categoryChipsRow} ref={chipsRef}>
            {CATEGORY_CIRCLES.map((circle) => (
              <button
                key={circle.cat}
                type="button"
                className={styles.categoryChip}
                onClick={() => router.push(`/categoria/${circle.cat}`)}
              >
                {circle.label}
              </button>
            ))}
          </div>
          {mostrarFlecha && (
            <button
              type="button"
              className={styles.categoryChipsArrow}
              aria-label="Avanzar categorías"
              onClick={avanzarChips}
            >
              →
            </button>
          )}
        </nav>

        {/* Escritorio: 3 accesos de la guía */}
        <section className={styles.accessSection}>
          <div className={styles.siteContainer}>
            <div className={styles.desktopAccessGrid}>
              {DESKTOP_ACCESS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={styles.desktopAccessCard}
                  onClick={() => goToAccess(item)}
                >
                  <span className={`${styles.accessIconBox} ${styles[`icon${item.iconColor}`]}`}>
                    <IconoAcceso kind={item.iconColor} />
                  </span>
                  <span className={styles.desktopAccessCopy}>
                    <span className={styles.desktopAccessTitle}>{item.title}</span>
                    <span className={styles.desktopAccessDesc}>{item.description}</span>
                  </span>
                </button>
              ))}
            </div>

          </div>
        </section>

        <section id="sec-paquetes" className={styles.packagesSection}>
          <div className={styles.siteContainer}>
            <div className={styles.packagesInner}>
              <div className={styles.packagesHead}>
                <h2 className={styles.sectionTitle}>Paquetes destacados</h2>
                <p className={styles.packagesDesc}>
                  Planes con vigencia mensual gestionados por negocios locales en
                  Panamá. Consulta condiciones en la landing de cada proveedor.
                </p>
              </div>
              <div className={styles.packageGrid}>
                {PACKAGES.map((pack) => (
                  <article key={pack.id} className={styles.ticketCard}>
                    <div>
                      <div className={styles.ticketBadgeRow}>
                        <span className={styles.ticketTag}>{pack.tag}</span>
                        <span className={styles.ticketZone}>{pack.zone}</span>
                      </div>
                      <h3 className={styles.ticketTitle}>{pack.title}</h3>
                      <p className={styles.ticketDesc}>{pack.description}</p>
                    </div>
                    <div className={styles.ticketFooter}>
                      <div>
                        <span className={styles.priceLabel}>Referencia</span>
                        <span className={styles.ticketPrice}>{pack.price}</span>
                      </div>
                      <button
                        type="button"
                        className={styles.pillOrange}
                        onClick={() =>
                          abrirContinuacion(pack.subtitle, pack.title)
                        }
                      >
                        Ver detalles
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="sec-negocios" className={styles.businessSection}>
          <div className={styles.siteContainer}>
            <div className={styles.sectionHeadRow}>
              <div>
                <span className={styles.eyebrowGreen}>
                  Guarderías, hoteles, grooming y entrenamiento
                </span>
                <h2 className={styles.sectionTitle}>Negocios y servicios cerca de ti</h2>
              </div>
              <p className={styles.sectionNote}>
                {bizLista.length} negocio{bizLista.length === 1 ? "" : "s"} disponible
                {bizLista.length === 1 ? "" : "s"}
              </p>
            </div>
            <div className={styles.businessGrid}>
              {bizLista.length === 0 ? (
                <div className={styles.emptyState}>
                  <p>No encontramos negocios con ese filtro.</p>
                  <button type="button" className={styles.verTodasBtn} onClick={() => setBizLista(BIZ_DATA)}>
                    Mostrar todos
                  </button>
                </div>
              ) : (
                bizLista.map((b) => (
                  <article key={b.id} className={styles.businessCard}>
                    <div className={styles.cardImageWrap}>
                      <img src={b.img} alt={b.nombre} className={styles.cardImage} />
                    </div>
                    <div className={styles.cardBody}>
                      <div>
                        <span className={styles.cardPill}>
                          {b.categoria} · {b.zona}
                        </span>
                        <h3 className={styles.cardHeading}>{b.nombre}</h3>
                      </div>
                      <div className={styles.cardFooter}>
                        <div>
                          <span className={styles.priceLabel}>Tarifa</span>
                          <span className={styles.priceText}>{b.precio}</span>
                        </div>
                        <button
                          type="button"
                          className={styles.pillOrange}
                          onClick={() => abrirContinuacion(b.nombre, b.categoria)}
                        >
                          Ver detalles
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        <section id="sec-veterinarias" className={styles.vetSection}>
          <div className={styles.siteContainer}>
            <div className={styles.vetInner}>
              <div className={styles.sectionHeadRow}>
                <div>
                  <h2 className={styles.vetTitle}>Apoyo veterinario en tu zona</h2>
                </div>
                <p className={styles.sectionNote}>
                  Consultas, vacunación, desparasitación y hospitalización
                </p>
              </div>
              <div className={styles.vetGrid}>
                {VETS_DATA.map((v) => (
                  <article key={v.id} className={styles.vetCard}>
                    <div>
                      <span className={styles.cardPill}>{v.zona}</span>
                      <h3 className={styles.vetCardTitle}>{v.nombre}</h3>
                      <p className={styles.vetServices}>{v.servicios}</p>
                    </div>
                    <div className={styles.vetFooter}>
                      <span className={styles.vetPrice}>{v.precio}</span>
                      <button
                        type="button"
                        className={styles.pillOrangeSmall}
                        onClick={() => abrirContinuacion(v.nombre, v.servicios)}
                      >
                        Ver detalles
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.insuranceSection} aria-label="Seguros para mascotas">
          <div className={styles.siteContainer}>
            <div className={styles.insuranceBanner}>
              <span className={styles.insuranceBlobTL} aria-hidden="true" />
              <span className={styles.insuranceBlobTR} aria-hidden="true" />
              <span className={styles.insuranceBlobBL} aria-hidden="true" />
              <span className={styles.insuranceBlobBR} aria-hidden="true" />
              <span className={styles.insuranceDecoPlus} aria-hidden="true">
                <IconoSeguro name="plus" />
              </span>
              <span className={styles.insuranceDecoUmbrella} aria-hidden="true">
                <IconoSeguro name="umbrella" />
              </span>
              <span className={styles.insuranceDecoHeart} aria-hidden="true">
                <IconoSeguro name="heart" />
              </span>
              <span className={styles.insuranceDecoShield} aria-hidden="true">
                <IconoSeguro name="shield" />
              </span>
              <span className={styles.insuranceDecoPaw} aria-hidden="true">
                <IconoSeguro name="paw" />
              </span>
              <span className={styles.insuranceDecoEcg} aria-hidden="true">
                <IconoSeguro name="ecg" />
              </span>

              <div className={styles.insurancePetsLeft} aria-hidden="true">
                <img src={INSURANCE_BANNER.dogBig} alt="" className={styles.petDogBig} />
                <img src={INSURANCE_BANNER.cat} alt="" className={styles.petCat} />
                <img src={INSURANCE_BANNER.dogSmall} alt="" className={styles.petDogSmall} />
              </div>

              <div className={styles.insurancePetsRight} aria-hidden="true">
                <img src={INSURANCE_BANNER.vet} alt="" className={styles.petVet} />
                <img src={INSURANCE_BANNER.ownerDog} alt="" className={styles.petOwnerDog} />
              </div>

              <div className={styles.insuranceCopy}>
                <span className={styles.insuranceBadge}>
                  <IconoSeguro name="shield" />
                  {INSURANCE_BANNER.badge}
                </span>
                <h2 className={styles.insuranceTitle}>{INSURANCE_BANNER.title}</h2>
                <p className={styles.insuranceSubtitle}>{INSURANCE_BANNER.subtitle}</p>
                <div className={styles.insurancePills}>
                  <span className={styles.insurancePill}>
                    <IconoSeguro name="plus" />
                    {INSURANCE_BANNER.pills[0]}
                  </span>
                  <span className={styles.insurancePill}>
                    <IconoSeguro name="heart" />
                    {INSURANCE_BANNER.pills[1]}
                  </span>
                  <span className={styles.insurancePill}>
                    <IconoSeguro name="shield" />
                    {INSURANCE_BANNER.pills[2]}
                  </span>
                </div>
                <button
                  type="button"
                  className={styles.insuranceBtn}
                  onClick={handleSeguros}
                >
                  <IconoSeguro name="paw" />
                  {INSURANCE_BANNER.button}
                </button>
                <p className={styles.insuranceClosing}>{INSURANCE_BANNER.closing}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="sec-productos" className={styles.productSection}>
          <div className={styles.siteContainer}>
            <div className={styles.sectionHeadRow}>
              <div>
                <h2 className={styles.sectionTitle}>Productos para explorar</h2>
              </div>
              <p className={styles.sectionNote}>
                Precios referenciales en USD · Sin carrito ni pagos
              </p>
            </div>
            <div className={styles.productGrid}>
              {PROD_DATA.map((p) => (
                <article key={p.id} className={styles.businessCard}>
                  <div className={styles.productImageWrap}>
                    <img src={p.img} alt={p.nombre} className={styles.cardImage} />
                  </div>
                  <div className={styles.cardBody}>
                    <div>
                      <span className={styles.cardPill}>{p.categoria}</span>
                      <h3 className={styles.productTitle}>{p.nombre}</h3>
                    </div>
                    <div className={styles.cardFooter}>
                      <span className={styles.priceText}>{p.precio}</span>
                      <button
                        type="button"
                        className={styles.pillOrangeSmall}
                        onClick={() =>
                          abrirContinuacion("Tienda Patitas Panamá", p.nombre)
                        }
                      >
                        Ver detalles
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sec-comunidad" className={styles.communitySection}>
          <div className={styles.siteContainer}>
            <div className={styles.subSection}>
              <div className={styles.sectionHeadRow}>
                <div>
                  <span className={styles.eyebrowOrange}>Adopción responsable</span>
                  <h2 className={styles.subSectionTitle}>Esperan un hogar</h2>
                </div>
                <p className={styles.sectionNote}>Fichas de refugios aliados en Panamá</p>
              </div>
              <div className={styles.businessGrid}>
                {ADOPT_DATA.map((pet) => (
                  <article key={pet.id} className={styles.businessCard}>
                    <div className={styles.cardImageWrap}>
                      <img src={pet.img} alt={pet.nombre} className={styles.cardImage} />
                    </div>
                    <div className={styles.cardBody}>
                      <div>
                        <span className={styles.cardPill}>
                          {pet.edad} · {pet.zona}
                        </span>
                        <h3 className={styles.cardHeading}>{pet.nombre}</h3>
                        <p className={styles.cardSubNote}>{pet.refugio}</p>
                      </div>
                      <button
                        type="button"
                        className={styles.fullOrangeBtn}
                        onClick={() =>
                          abrirContinuacion(pet.refugio, pet.nombre)
                        }
                      >
                        Conocer
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.subSection}>
              <div className={styles.sectionHeadRow}>
                <div>
                  <span className={styles.eyebrowGreen}>Salidas juntos</span>
                  <h2 className={styles.subSectionTitle}>Sitios pet friendly</h2>
                </div>
                <p className={styles.sectionNote}>Restaurantes y parques recomendados</p>
              </div>
              <div className={styles.businessGrid}>
                {FRIENDLY_DATA.map((place) => (
                  <article key={place.id} className={styles.businessCard}>
                    <div className={styles.cardImageWrap}>
                      <img src={place.img} alt={place.nombre} className={styles.cardImage} />
                    </div>
                    <div className={styles.cardBody}>
                      <div>
                        <span className={styles.cardPill}>{place.tipoLugar}</span>
                        <h3 className={styles.cardHeading}>{place.nombre}</h3>
                        <p className={styles.cardSubNote}>{place.zona}, Panamá</p>
                      </div>
                      <button
                        type="button"
                        className={styles.fullGreenBtn}
                        onClick={() =>
                          openModal({
                            title: place.nombre,
                            subtitle: `${place.tipoLugar} · ${place.zona}`,
                            img: place.img,
                            desc: place.desc,
                            badge: "Pet friendly",
                            action: "Ver detalles",
                          })
                        }
                      >
                        Ver detalles
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div id="sec-perdidas" className={styles.lostBlock}>
              <div className={styles.sectionHeadRow}>
                <div>
                  <span className={styles.eyebrowOrange}>Red de apoyo</span>
                  <h2 className={styles.lostTitle}>Mascotas perdidas</h2>
                </div>
                <p className={styles.sectionNote}>Reportes recientes por zona</p>
              </div>
              <div className={styles.lostGrid}>
                {LOST_DATA.map((item) => (
                  <article key={item.nombre} className={styles.lostCard}>
                    <div>
                      <span className={styles.lostStatus}>{item.estado}</span>
                      <h3 className={styles.lostCardTitle}>
                        {item.nombre} · {item.zona}
                      </h3>
                      <p className={styles.lostDetail}>{item.detalle}</p>
                    </div>
                    <button
                      type="button"
                      className={styles.verBtn}
                      onClick={() =>
                        showToast(`Reporte de ${item.nombre} en ${item.zona} (solo lectura).`)
                      }
                    >
                      Ver
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="sec-proximamente" className={styles.soonSection}>
          <div className={styles.siteContainer}>
            <div className={styles.soonHead}>
              <span className={styles.eyebrowMuted}>Hoja de ruta comunitaria</span>
              <h2 className={styles.lostTitle}>Próximamente en Pikety</h2>
            </div>
            <div className={styles.soonGrid}>
              {SOON_ITEMS.map((item) => (
                <article key={item.id} className={styles.soonCard}>
                  <div>
                    <span className={styles.soonBadge}>{item.badge}</span>
                    {item.note && <span className={styles.soonNote}>{item.note}</span>}
                    <h3 className={styles.soonCardTitle}>{item.title}</h3>
                    <p className={styles.soonCardDesc}>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.bannerSection}>
          <div className={styles.siteContainer}>
            <div className={styles.bannerInner}>
              <div className={styles.bannerCopy}>
                <h2 className={styles.bannerTitle}>¿Tienes un negocio o refugio?</h2>
                <p className={styles.bannerDesc}>
                  Organiza tu agenda, cupos, paquetes, inventario, historial y
                  adopciones con tu propia landing page en Pikety.
                </p>
              </div>
              <button
                type="button"
                className={styles.bannerBtn}
                onClick={() =>
                  openModal({
                    title: "Pikety para Negocios y Refugios",
                    subtitle: "Pikety · Panamá",
                    img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80",
                    desc: "Centraliza la operación de guarderías, hoteles, peluquerías, entrenamiento, veterinarias, tiendas y refugios con enlaces propios.",
                    badge: "Activo en Panamá",
                    action: "Solicitar información",
                  })
                }
              >
                Conoce Pikety
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onFooter={handleFooter} />

      {modal && (
        <div className={styles.modalOverlay} onClick={closeModal} role="presentation">
          <div
            className={styles.modalCard}
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalImageWrap}>
              <img src={modal.img} alt={modal.title} className={styles.modalImage} />
              <button
                type="button"
                className={styles.modalClose}
                aria-label="Cerrar modal"
                onClick={closeModal}
              >
                ×
              </button>
              <span className={styles.modalBadge}>{modal.badge}</span>
            </div>
            <div className={styles.modalBody}>
              <p className={styles.modalSubtitle}>{modal.subtitle}</p>
              <h3 className={styles.modalTitle}>{modal.title}</h3>
              <p className={styles.modalDesc}>{modal.desc}</p>
              <div className={styles.modalActions}>
                <button type="button" className={styles.modalGhostBtn} onClick={closeModal}>
                  Cerrar
                </button>
                <button
                  type="button"
                  className={styles.pillOrange}
                  onClick={() => {
                    closeModal();
                    showToast("Enlace demostrativo a la landing del proveedor o refugio.");
                  }}
                >
                  {modal.action}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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

      {toast && (
        <div className={styles.toast} role="status" aria-live="polite">
          <span className={styles.toastDot} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
