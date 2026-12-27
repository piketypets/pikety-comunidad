"use client";

import { useState } from "react";
import styles from "./page.module.css";

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio", active: false },
  { id: "servicios", label: "Servicios", active: false },
  { id: "especialistas", label: "Especialistas", active: false },
  { id: "productos", label: "Productos", active: false },
  { id: "comunidad", label: "Comunidad", active: true },
];

const COMMUNITY_CARDS = [
  {
    id: "pikety-lovers",
    title: "Pikety lovers",
    description: "La comunidad de quienes sus mascotas lo son todo.",
    icon: "/assets/maquetas/pikety-lovers.svg",
  },
  {
    id: "sitios-pet-friendly",
    title: "Sitios Pet Friendly",
    description: "Lugares donde tu mascota también es bienvenida.",
    icon: "/assets/maquetas/sitios-petfriendly.svg",
  },
  {
    id: "adopcion-padrinazgo",
    title: "Adopción y padrinazgo",
    description:
      "Conectamos animales que necesitan un hogar con quienes quieren darlo.",
    icon: "/assets/maquetas/adopcion-padrinazgo.svg",
  },
  {
    id: "tindog",
    title: "TINDOG",
    description: "Encuentra compañeros de juego y paseo para tu mascota.",
    icon: "/assets/maquetas/tindog.svg",
  },
  {
    id: "mascotas-perdidas",
    title: "Mascotas perdidas",
    description: "La comunidad que ayuda a reunir familias con sus mascotas.",
    icon: "/assets/maquetas/mascotas-perdidas.svg",
  },
  {
    id: "voluntariado",
    title: "Voluntariado",
    description:
      "Apoya refugios y organizaciones que trabajan por los animales.",
    icon: "/assets/maquetas/voluntariado.svg",
  },
  {
    id: "programas",
    title: "Programas",
    description:
      "Iniciativas reales que hacen la diferencia en el bienestar animal.",
    icon: "/assets/maquetas/programas.svg",
  },
];

const FOOTER_ENLACES = ["Inicio", "Servicios", "Productos", "Comunidad"];
const FOOTER_CUENTA = ["Inicio de sesión", "Crear cuenta"];
const FOOTER_ADICIONALES = [
  "Nosotros",
  "Términos y condiciones",
  "Política de privacidad",
];

export default function ComunidadHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  function handleSelectSection(label) {
    if (label === "Comunidad") {
      setNotice("");
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setNotice(`${label}: Próximamente`);
    setMenuOpen(false);
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <button
            type="button"
            className={`${styles.logoLink} ${styles.navButton}`}
            style={{ padding: 0 }}
            onClick={() => handleSelectSection("Comunidad")}
            aria-label="Ir al inicio de Comunidad"
          >
            <img
              src="/assets/marca/Pikety-Logo%201.svg"
              alt="Pikety"
              className={styles.logoImg}
            />
          </button>

          <nav className={styles.navDesktop} aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.navButton} ${
                  item.active ? styles.navButtonActive : ""
                }`}
                onClick={() => handleSelectSection(item.label)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className={styles.loginButton}
            onClick={() => handleSelectSection("Entrar")}
          >
            Entrar
          </button>

          <button
            type="button"
            className={styles.menuToggle}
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
            className={styles.mobileMenu}
            aria-label="Navegación móvil"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.navButton} ${
                  item.active ? styles.navButtonActive : ""
                }`}
                onClick={() => handleSelectSection(item.label)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className={styles.loginButton}
              onClick={() => handleSelectSection("Entrar")}
            >
              Entrar
            </button>
          </nav>
        )}
      </header>

      {notice && (
        <div className={styles.noticeBar} role="status" aria-live="polite">
          <span>{notice}</span>
          <button
            type="button"
            className={styles.noticeClose}
            onClick={() => setNotice("")}
          >
            Cerrar
          </button>
        </div>
      )}

      <main className={styles.main}>
        <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
          <button
            type="button"
            className={styles.breadcrumbLink}
            onClick={() => handleSelectSection("Inicio")}
          >
            Inicio
          </button>
          <span aria-hidden="true">&gt;</span>
          <span className={styles.breadcrumbCurrent}>Comunidad</span>
        </nav>

        <h1 className={styles.title}>
          ¡Tu comunidad para una vida más feliz con tu mascota!
        </h1>
        <p className={styles.subtitle}>Explora todo lo que tenemos para ti</p>

        <section className={styles.grid} aria-label="Secciones de la comunidad">
          {COMMUNITY_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className={styles.card}
              onClick={() => handleSelectSection(card.title)}
            >
              <div className={styles.cardIconWrap}>
                <img
                  src={card.icon}
                  alt={card.title}
                  className={styles.cardIcon}
                />
              </div>
              <h2 className={styles.cardTitle}>{card.title}</h2>
              <p className={styles.cardDescription}>{card.description}</p>
            </button>
          ))}
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <img
                src="/assets/marca/Pikety-Logo%201.svg"
                alt="Pikety"
                className={styles.footerLogo}
              />
              <p className={styles.footerLegal}>
                Pikety coopera con terceros en la provisión de productos y
                servicios. Todos los Terceros son empresarios en virtud de las
                disposiciones del Código Civil.
              </p>
            </div>

            <div>
              <h3 className={styles.footerColTitle}>Enlaces</h3>
              <ul className={styles.footerList}>
                {FOOTER_ENLACES.map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      className={styles.footerLink}
                      onClick={() => handleSelectSection(label)}
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={styles.footerColTitle}>Cuenta</h3>
              <ul className={styles.footerList}>
                {FOOTER_CUENTA.map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      className={styles.footerLink}
                      onClick={() => handleSelectSection(label)}
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={styles.footerColTitle}>Adicionales</h3>
              <ul className={styles.footerList}>
                {FOOTER_ADICIONALES.map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      className={styles.footerLink}
                      onClick={() => handleSelectSection(label)}
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className={styles.footerCopyright}>
            © 2024 Pikety. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
