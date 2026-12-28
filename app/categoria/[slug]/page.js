"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import styles from "../../page.module.css";
import { SiteHeader, SiteFooter } from "../../SiteChrome";
import { CATEGORY_CIRCLES, PROVIDERS } from "../../comunidadData";

export default function CategoriaPage() {
  const params = useParams();
  const router = useRouter();
  const slug = String(params.slug || "");
  const categoria = CATEGORY_CIRCLES.find((c) => c.cat === slug);

  const base = useMemo(
    () => PROVIDERS.filter((p) => p.categorias.includes(slug)),
    [slug]
  );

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
  const [detalle, setDetalle] = useState(null);
  const [confirmacion, setConfirmacion] = useState(null);

  const lista = useMemo(() => {
    const filtrados = base.filter((p) => {
      const coincideTexto =
        !buscar.trim() ||
        `${p.nombre} ${p.zona} ${p.descripcion} ${p.servicios
          .map((s) => s.nombre)
          .join(" ")} ${p.productos.map((pr) => pr.nombre).join(" ")}`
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

  function simular(provider, item, tipo) {
    setConfirmacion({
      negocio: provider.nombre,
      nombre: item.nombre,
      precio: item.precio,
      tipo,
    });
  }

  return (
    <div className={styles.page}>
      <SiteHeader />

      <div className={styles.backBar}>
        <div className={styles.backInner}>
          <button
            type="button"
            className={styles.backLink}
            onClick={() => router.push("/")}
          >
            ← Volver a Comunidad
          </button>
        </div>
      </div>

      <main>
        <section className={styles.categoryHead}>
          <div className={styles.siteContainer}>
            <h1 className={styles.categoryTitle}>
              {categoria ? categoria.label : "Categoría"}
            </h1>
            <p className={styles.categoryNote}>
              {lista.length} negocio{lista.length === 1 ? "" : "s"} disponible
              {lista.length === 1 ? "" : "s"} · Explora, filtra y elige sin
              salir de Pikety
            </p>
          </div>
        </section>

        <section className={styles.sectionBlock}>
          <div className={styles.siteContainer}>
            <div className={styles.categoryFilterBar}>
              <div>
                <label htmlFor="catBuscar" className={styles.fieldLabel}>
                  Buscar
                </label>
                <input
                  id="catBuscar"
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
                {lista.map((provider) => (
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
                              {provider.zona} · {provider.horario}
                            </p>
                          </div>
                        </div>
                        <span className={styles.cardPill}>{provider.precio}</span>
                      </div>
                      <div className={styles.cardActions}>
                        <button
                          type="button"
                          className={styles.pillOrange}
                          onClick={() => setDetalle(provider)}
                        >
                          Ver detalles
                        </button>
                        <button
                          type="button"
                          className={styles.actionOutline}
                          onClick={() => router.push(`/negocio/${provider.id}`)}
                        >
                          Ver más de este negocio
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />

      {(detalle || confirmacion) && (
        <div
          className={styles.modalOverlay}
          onClick={() => {
            setDetalle(null);
            setConfirmacion(null);
          }}
          role="presentation"
        >
          <div
            className={styles.modalCard}
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            {confirmacion ? (
              <div className={styles.modalBody}>
                <p className={styles.modalSubtitle}>{confirmacion.tipo}</p>
                <h3 className={styles.modalTitle}>{confirmacion.nombre}</h3>
                <p className={styles.modalDesc}>
                  {confirmacion.negocio} · {confirmacion.precio}
                </p>
                <p className={styles.simulatedNote}>
                  Resumen simulado · Sin cobro ni agenda real.
                </p>
                <div className={styles.modalActions}>
                  <button
                    type="button"
                    className={styles.actionGreen}
                    onClick={() => {
                      setDetalle(null);
                      setConfirmacion(null);
                    }}
                  >
                    Volver
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className={styles.modalImageWrap}>
                  <img
                    src={detalle.foto}
                    alt={detalle.nombre}
                    className={styles.modalImage}
                  />
                  <button
                    type="button"
                    className={styles.modalClose}
                    aria-label="Cerrar modal"
                    onClick={() => setDetalle(null)}
                  >
                    ×
                  </button>
                  <span className={styles.modalBadge}>{detalle.precio}</span>
                </div>
                <div className={styles.modalBody}>
                  <p className={styles.modalSubtitle}>
                    {detalle.zona} · {detalle.horario}
                  </p>
                  <h3 className={styles.modalTitle}>{detalle.nombre}</h3>
                  <p className={styles.modalDesc}>{detalle.descripcion}</p>
                  {(detalle.servicios.length > 0 ||
                    detalle.productos.length > 0) && (
                    <div className={styles.serviceList}>
                      {detalle.servicios.slice(0, 2).map((s) => (
                        <div key={s.id} className={styles.serviceCard}>
                          <div className={styles.serviceInfo}>
                            <h4 className={styles.serviceName}>{s.nombre}</h4>
                            <p className={styles.serviceDesc}>{s.descripcion}</p>
                          </div>
                          <button
                            type="button"
                            className={styles.pillOrangeSmall}
                            onClick={() => simular(detalle, s, s.accion)}
                          >
                            {s.accion}
                          </button>
                        </div>
                      ))}
                      {detalle.productos.slice(0, 2).map((pr) => (
                        <div key={pr.id} className={styles.serviceCard}>
                          <div className={styles.serviceInfo}>
                            <h4 className={styles.serviceName}>{pr.nombre}</h4>
                            <p className={styles.serviceDesc}>{pr.precio}</p>
                          </div>
                          <button
                            type="button"
                            className={styles.pillOrangeSmall}
                            onClick={() => simular(detalle, pr, "Comprar")}
                          >
                            Comprar
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className={styles.modalActions}>
                    <button
                      type="button"
                      className={styles.modalGhostBtn}
                      onClick={() => setDetalle(null)}
                    >
                      Cerrar
                    </button>
                    <button
                      type="button"
                      className={styles.actionGreen}
                      onClick={() => router.push(`/negocio/${detalle.id}`)}
                    >
                      Ver más de este negocio
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
