"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import styles from "../../page.module.css";
import { SiteHeader, SiteFooter } from "../../SiteChrome";
import { PROVIDERS } from "../../comunidadData";

export default function NegocioPage() {
  const params = useParams();
  const router = useRouter();
  const provider = PROVIDERS.find((p) => p.id === String(params.id || ""));
  const [confirmacion, setConfirmacion] = useState(null);

  if (!provider) {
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
        <main className={styles.sectionBlock}>
          <div className={styles.siteContainer}>
            <h1 className={styles.categoryTitle}>Negocio no encontrado</h1>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  function simular(item, tipo) {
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
        <section className={styles.sectionBlock}>
          <div className={styles.siteContainer}>
            <div className={styles.virtualHead}>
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
              <div className={styles.virtualHeadCopy}>
                <h1 className={styles.virtualTitle}>{provider.nombre}</h1>
                <p className={styles.virtualMeta}>
                  {provider.zona} · {provider.horario} ·{" "}
                  {provider.disponibilidad} · {provider.precio}
                </p>
                <p className={styles.virtualDesc}>{provider.descripcion}</p>
              </div>
            </div>
          </div>
        </section>

        {provider.servicios.length > 0 && (
          <section className={styles.sectionBlock}>
            <div className={styles.siteContainer}>
              <div className={styles.sectionHeadRow}>
                <h2 className={styles.sectionTitle}>Servicios</h2>
                <p className={styles.sectionNote}>Elige y agenda en Pikety</p>
              </div>
              <div className={styles.serviceList}>
                {provider.servicios.map((s) => (
                  <article key={s.id} className={styles.serviceCard}>
                    <div className={styles.serviceInfo}>
                      <h3 className={styles.serviceName}>{s.nombre}</h3>
                      <p className={styles.serviceDesc}>{s.descripcion}</p>
                    </div>
                    <span className={styles.servicePrice}>{s.precio}</span>
                    <button
                      type="button"
                      className={
                        s.accion === "Comprar"
                          ? styles.pillOrange
                          : styles.actionGreen
                      }
                      onClick={() => simular(s, s.accion)}
                    >
                      {s.accion}
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {provider.productos.length > 0 && (
          <section className={styles.sectionBlock}>
            <div className={styles.siteContainer}>
              <div className={styles.sectionHeadRow}>
                <h2 className={styles.sectionTitle}>Productos</h2>
                <p className={styles.sectionNote}>
                  Precios referenciales en USD
                </p>
              </div>
              <div className={styles.serviceList}>
                {provider.productos.map((pr) => (
                  <article key={pr.id} className={styles.serviceCard}>
                    <div className={styles.serviceInfo}>
                      <h3 className={styles.serviceName}>{pr.nombre}</h3>
                      <p className={styles.serviceDesc}>{pr.descripcion}</p>
                    </div>
                    <span className={styles.servicePrice}>{pr.precio}</span>
                    <button
                      type="button"
                      className={styles.pillOrange}
                      onClick={() => simular(pr, "Comprar")}
                    >
                      Comprar
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />

      {confirmacion && (
        <div
          className={styles.modalOverlay}
          onClick={() => setConfirmacion(null)}
          role="presentation"
        >
          <div
            className={styles.modalCard}
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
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
                  onClick={() => setConfirmacion(null)}
                >
                  Volver
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
