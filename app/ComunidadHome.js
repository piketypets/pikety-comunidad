"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";
import {
  ADOPT_DATA,
  BIZ_DATA,
  CATEGORY_CIRCLES,
  CATEGORIAS,
  DESKTOP_ACCESS,
  FOOTER_COMUNIDAD,
  FOOTER_ENLACES,
  FRIENDLY_DATA,
  INSURANCE_BANNER,
  LOST_DATA,
  MASCOTAS,
  NAV_ITEMS,
  PACKAGES,
  PROD_DATA,
  SOON_ITEMS,
  VETS_DATA,
  ZONAS,
} from "./comunidadData";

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
  const [menuOpen, setMenuOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [categoria, setCategoria] = useState("todas");
  const [tipo, setTipo] = useState("todos");
  const [zona, setZona] = useState("todas");
  const [selectedCircle, setSelectedCircle] = useState("");
  const [bizLista, setBizLista] = useState(BIZ_DATA);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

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

  function handleNav(label) {
    setMenuOpen(false);
    if (label === "Comunidad") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    showToast(`${label}: Próximamente`);
  }

  function applyFilters(event) {
    if (event) event.preventDefault();
    const filtrados = BIZ_DATA.filter(
      (b) =>
        (categoria === "todas" ||
          categoria === "veterinarias" ||
          categoria === "tiendas" ||
          categoria === "petfriendly" ||
          categoria === "adopcion" ||
          categoria === "perdidas" ||
          b.catKey === categoria) &&
        (tipo === "todos" || b.tipo.includes(tipo)) &&
        (zona === "todas" || b.zona === zona)
    );
    setBizLista(filtrados);
    setFiltersOpen(false);

    if (categoria === "veterinarias") scrollToSection("sec-veterinarias");
    else if (categoria === "tiendas") scrollToSection("sec-productos");
    else if (categoria === "petfriendly" || categoria === "adopcion")
      scrollToSection("sec-comunidad");
    else if (categoria === "perdidas") scrollToSection("sec-perdidas");
    else scrollToSection("sec-negocios");

    showToast(`Filtros aplicados: ${filtrados.length} negocio(s) en la lista.`);
  }

  function resetFilters() {
    setCategoria("todas");
    setTipo("todos");
    setZona("todas");
    setSelectedCircle("");
    setBizLista(BIZ_DATA);
    showToast("Mostrando todas las categorías en Panamá.");
  }

  function selectCircle(circle) {
    setSelectedCircle(circle.cat);
    setCategoria(circle.cat);
    scrollToSection(circle.section);
    showToast(`Explorando: ${circle.label}`);
  }

  function goToAccess(item) {
    setCategoria(item.categoria);
    setFiltersOpen(false);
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
      <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <button
            type="button"
            className={styles.brandLink}
            onClick={() => handleNav("Comunidad")}
            aria-label="Ir al inicio de Comunidad"
          >
            <img
              src="/assets/marca/Pikety-Logo%201.svg"
              alt="Pikety"
              className={styles.brandLogo}
            />
          </button>

          <nav className={styles.desktopNav} aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.navItem} ${item.active ? styles.navActive : ""}`}
                onClick={() => handleNav(item.label)}
              >
                {item.label}
                {!item.active && (
                  <span className={styles.tooltipBadge}>Próximamente</span>
                )}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className={styles.entrarBtn}
            onClick={() => handleNav("Entrar")}
          >
            Entrar
          </button>

          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "Cerrar" : "Menú"}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="menu-movil"
            className={styles.mobileNav}
            aria-label="Navegación móvil"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.navItem} ${item.active ? styles.navActive : ""}`}
                onClick={() => handleNav(item.label)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className={styles.entrarBtn}
              onClick={() => handleNav("Entrar")}
            >
              Entrar
            </button>
          </nav>
        )}
      </header>

      <main>
        <section className={styles.breadcrumbBar}>
          <div className={styles.breadcrumbInner}>
            <div className={styles.breadcrumbRoute}>
              <button
                type="button"
                className={styles.breadcrumbLink}
                onClick={() => handleNav("Inicio")}
              >
                Inicio
              </button>
              <span>&gt;</span>
              <span className={styles.breadcrumbCurrent}>Comunidad</span>
              <span>· Panamá (USD)</span>
            </div>
            <span className={styles.breadcrumbNote}>
              Explora libremente sin iniciar sesión
            </span>
          </div>
        </section>

        <section className={styles.heroSection}>
          <div className={styles.siteContainer}>
            <div className={styles.heroCopy}>
              <h1 className={styles.heroTitle}>¿Qué necesita hoy tu mascota?</h1>
              <p className={styles.heroSubtitle}>
                Encuentra guarderías, hoteles, baño y peluquería, paquetes,
                tiendas, veterinarias y adopción en Panamá.
              </p>
            </div>

            {/* Escritorio: barra de filtros de la guía */}
            <form className={styles.desktopFilterBar} onSubmit={applyFilters}>
              <div className={styles.filterColCategory}>
                <label htmlFor="desktopCategoria" className={styles.fieldLabel}>
                  Categoría
                </label>
                <select
                  id="desktopCategoria"
                  className={styles.fieldSelect}
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                >
                  {CATEGORIAS.map((op) => (
                    <option key={op.value} value={op.value}>
                      {op.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.filterColTipo}>
                <label htmlFor="desktopTipo" className={styles.fieldLabel}>
                  Perro o gato
                </label>
                <select
                  id="desktopTipo"
                  className={styles.fieldSelect}
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value)}
                >
                  {MASCOTAS.map((op) => (
                    <option key={op.value} value={op.value}>
                      {op.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.filterColZona}>
                <label htmlFor="desktopZona" className={styles.fieldLabel}>
                  Zona en Panamá
                </label>
                <select
                  id="desktopZona"
                  className={styles.fieldSelect}
                  value={zona}
                  onChange={(e) => setZona(e.target.value)}
                >
                  {ZONAS.map((op) => (
                    <option key={op.value} value={op.value}>
                      {op.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.filterColSubmit}>
                <button type="submit" className={styles.searchSubmitBtn}>
                  <svg viewBox="0 0 24 24" fill="none" className={styles.searchSvg} aria-hidden="true">
                    <path d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Buscar
                </button>
              </div>
            </form>

            {/* Teléfono: un solo buscador que abre los filtros */}
            <div className={styles.mobileSearchWrap}>
              <button
                type="button"
                className={styles.mobileSearchBtn}
                aria-expanded={filtersOpen}
                aria-controls="filtros-movil"
                onClick={() => setFiltersOpen((prev) => !prev)}
              >
                <span>Buscar en Comunidad</span>
                <span className={styles.mobileSearchAction}>
                  {filtersOpen ? "Cerrar" : "Filtros"}
                </span>
              </button>
              {filtersOpen && (
                <div id="filtros-movil" className={styles.mobileFilterPanel}>
                  <div className={styles.filterField}>
                    <label htmlFor="mobileCategoria" className={styles.fieldLabel}>
                      Categoría
                    </label>
                    <select
                      id="mobileCategoria"
                      className={styles.fieldSelect}
                      value={categoria}
                      onChange={(e) => setCategoria(e.target.value)}
                    >
                      {CATEGORIAS.map((op) => (
                        <option key={op.value} value={op.value}>
                          {op.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.filterField}>
                    <label htmlFor="mobileTipo" className={styles.fieldLabel}>
                      Perro o gato
                    </label>
                    <select
                      id="mobileTipo"
                      className={styles.fieldSelect}
                      value={tipo}
                      onChange={(e) => setTipo(e.target.value)}
                    >
                      {MASCOTAS.map((op) => (
                        <option key={op.value} value={op.value}>
                          {op.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.filterField}>
                    <label htmlFor="mobileZona" className={styles.fieldLabel}>
                      Zona en Panamá
                    </label>
                    <select
                      id="mobileZona"
                      className={styles.fieldSelect}
                      value={zona}
                      onChange={(e) => setZona(e.target.value)}
                    >
                      {ZONAS.map((op) => (
                        <option key={op.value} value={op.value}>
                          {op.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    className={styles.applyBtn}
                    onClick={() => applyFilters()}
                  >
                    Aplicar
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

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

        {/* 8 círculos de categorías con foto (fila deslizable hasta escritorio) */}
        <section className={styles.categorySection}>
          <div className={styles.siteContainer}>
            <div className={styles.sectionHeadRow}>
              <div>
                <h2 className={styles.sectionTitle}>Explora por categoría</h2>
                <p className={styles.sectionNote}>
                  Ordenadas por prioridad en Pikety Comunidad
                </p>
              </div>
              <button type="button" className={styles.verTodasBtn} onClick={resetFilters}>
                Ver todas
              </button>
            </div>
            <div className={styles.circleRow}>
              {CATEGORY_CIRCLES.map((circle) => (
                <button
                  key={circle.cat}
                  type="button"
                  className={styles.catCircle}
                  onClick={() => selectCircle(circle)}
                >
                  <span
                    className={`${styles.catRing} ${
                      styles[circle.ring === "green" ? "ringGreen" : "ringLight"]
                    } ${selectedCircle === circle.cat ? styles.catRingActive : ""}`}
                  >
                    <img src={circle.img} alt={circle.label} className={styles.catImg} />
                  </span>
                  <span
                    className={`${styles.catLabel} ${
                      selectedCircle === circle.cat ? styles.catLabelActive : ""
                    }`}
                  >
                    {circle.label}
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
                          openModal({
                            title: pack.title,
                            subtitle: pack.subtitle,
                            img: pack.img,
                            desc: pack.detail,
                            badge: pack.price,
                            action: pack.action,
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
                  <button type="button" className={styles.verTodasBtn} onClick={resetFilters}>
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
                          onClick={() =>
                            openModal({
                              title: b.nombre,
                              subtitle: `${b.categoria} · ${b.zona}`,
                              img: b.img,
                              desc: b.desc,
                              badge: b.precio,
                              action: "Ver landing del proveedor",
                            })
                          }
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
                        onClick={() =>
                          openModal({
                            title: v.nombre,
                            subtitle: `${v.servicios} · ${v.zona}`,
                            img: v.img,
                            desc: v.desc,
                            badge: v.precio,
                            action: "Ver landing clínica",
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
                  onClick={() =>
                    openModal({
                      title: "Asegura a tu mascota",
                      subtitle: INSURANCE_BANNER.subtitleModal,
                      img: INSURANCE_BANNER.dogBig,
                      desc: INSURANCE_BANNER.desc,
                      badge: INSURANCE_BANNER.modalBadge,
                      action: INSURANCE_BANNER.action,
                    })
                  }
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
                          openModal({
                            title: p.nombre,
                            subtitle: `${p.categoria} · Informativo`,
                            img: p.img,
                            desc: p.desc,
                            badge: p.precio,
                            action: "Ver tienda aliada",
                          })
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
                          openModal({
                            title: pet.nombre,
                            subtitle: `${pet.edad} · ${pet.refugio} · ${pet.zona}`,
                            img: pet.img,
                            desc: pet.desc,
                            badge: "Adopción",
                            action: "Conocer refugio",
                          })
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

      <footer className={styles.siteFooter}>
        <div className={styles.siteContainer}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <img
                src="/assets/marca/Pikety-Logo%201.svg"
                alt="Pikety"
                className={styles.footerLogo}
              />
              <p className={styles.footerText}>
                Directorio y comunidad para conectar a dueños de mascotas con
                negocios, servicios y refugios en Panamá.
              </p>
            </div>
            <div>
              <h3 className={styles.footerColTitle}>Explorar</h3>
              <ul className={styles.footerList}>
                {FOOTER_ENLACES.map((label) => (
                  <li key={label}>
                    <button type="button" className={styles.footerLink} onClick={() => handleFooter(label)}>
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.footerColTitle}>Comunidad</h3>
              <ul className={styles.footerList}>
                {FOOTER_COMUNIDAD.map((label) => (
                  <li key={label}>
                    <button type="button" className={styles.footerLink} onClick={() => handleFooter(label)}>
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.footerColTitle}>Panamá</h3>
              <p className={styles.footerText}>Precios referenciales en USD.</p>
              <p className={styles.footerSmall}>Sin registro requerido para explorar.</p>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span>© 2026 Pikety Panamá. Todos los derechos reservados.</span>
            <span>Pikety Comunidad · Inicio &gt; Comunidad</span>
          </div>
        </div>
      </footer>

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

      {toast && (
        <div className={styles.toast} role="status" aria-live="polite">
          <span className={styles.toastDot} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
