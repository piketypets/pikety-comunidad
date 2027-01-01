"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../page.module.css";
import { SiteHeader, SiteFooter } from "../SiteChrome";
import { INSURANCE_BRANDS, INSURANCE_PLANS } from "../comunidadData";

export default function SegurosPage() {
  const router = useRouter();
  const [marca, setMarca] = useState("Todas");
  const [planDetalle, setPlanDetalle] = useState(null);
  const [elegido, setElegido] = useState(false);

  function volver() {
    sessionStorage.setItem("comunidadRestore", "1");
    router.push("/");
  }

  function abrirPlan(plan) {
    setElegido(false);
    setPlanDetalle(plan);
  }

  function cerrarPlan() {
    setPlanDetalle(null);
    setElegido(false);
  }

  const planes =
    marca === "Todas"
      ? INSURANCE_PLANS
      : INSURANCE_PLANS.filter((p) => p.marca === marca);

  return (
    <div className={styles.page}>
      <SiteHeader />

      <div className={styles.backBar}>
        <div className={styles.backInner}>
          <button type="button" className={styles.backLink} onClick={volver}>
            ← Volver a Comunidad
          </button>
        </div>
      </div>

      <main>
        <section className={styles.categoryHead}>
          <div className={styles.siteContainer}>
            <h1 className={styles.categoryTitle}>Seguros para mascotas</h1>
            <p className={styles.categoryNote}>Una emergencia no avisa</p>
            <p className={styles.simulatedNote}>Planes y precios de ejemplo</p>
          </div>
        </section>

        <section className={styles.sectionBlock} style={{ paddingTop: 0 }}>
          <div className={styles.siteContainer}>
            <div className={styles.brandFilterRow} aria-label="Filtrar por marca">
              {INSURANCE_BRANDS.map((nombre) => (
                <button
                  key={nombre}
                  type="button"
                  className={
                    marca === nombre ? styles.actionGreen : styles.actionOutline
                  }
                  aria-pressed={marca === nombre}
                  onClick={() => setMarca(nombre)}
                >
                  {nombre}
                </button>
              ))}
            </div>

            <div className={styles.packageGrid}>
              {planes.map((plan) => (
                <article key={plan.id} className={styles.ticketCard}>
                  <div>
                    <div className={styles.ticketBadgeRow}>
                      <span className={styles.eyebrowGreen}>{plan.marca}</span>
                      {plan.recomendado && (
                        <span className={styles.ticketTag}>Recomendado</span>
                      )}
                    </div>
                    <h2 className={styles.ticketTitle}>{plan.nombre}</h2>
                    <div className={styles.planPrices}>
                      <div>
                        <span className={styles.priceLabel}>Mensual</span>
                        <span className={styles.ticketPrice}>
                          ${plan.mensual} USD
                        </span>
                      </div>
                      <div>
                        <span className={styles.priceLabel}>Total anual</span>
                        <span className={styles.ticketPrice}>
                          ${plan.anual} USD
                        </span>
                      </div>
                    </div>
                    <ul className={styles.planCoverages}>
                      {plan.coberturas.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    className={styles.fullOrangeBtn}
                    onClick={() => abrirPlan(plan)}
                  >
                    Ver más
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {planDetalle && (
        <div
          className={styles.modalOverlay}
          onClick={cerrarPlan}
          role="presentation"
        >
          <div
            className={styles.modalCard}
            role="dialog"
            aria-modal="true"
            aria-label={planDetalle.nombre}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalBody}>
              <p className={styles.modalSubtitle}>
                {planDetalle.marca} · ${planDetalle.mensual} USD/mes · $
                {planDetalle.anual} USD/año
              </p>
              <h3 className={styles.modalTitle}>{planDetalle.nombre}</h3>
              <p className={styles.simulatedNote}>
                Planes y precios de ejemplo
              </p>
              <h4 className={styles.footerColTitle}>Qué incluye</h4>
              <ul className={styles.planCoverages}>
                {planDetalle.incluye.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <h4 className={styles.footerColTitle}>Qué NO incluye</h4>
              <ul className={styles.planCoverages}>
                {planDetalle.noIncluye.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className={styles.modalActions}>
                <button
                  type="button"
                  className={styles.modalGhostBtn}
                  onClick={cerrarPlan}
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  className={styles.pillOrange}
                  onClick={() => setElegido(true)}
                >
                  {elegido ? "Próximamente" : "Quiero este plan"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
