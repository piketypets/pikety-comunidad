"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import styles from "./page.module.css";
import {
  FOOTER_COMUNIDAD,
  FOOTER_ENLACES,
  NAV_ITEMS,
} from "./comunidadData";

const FOOTER_SECTIONS = {
  "Paquetes destacados": "sec-paquetes",
  "Negocios y servicios": "sec-negocios",
  Veterinarias: "sec-veterinarias",
  Productos: "sec-productos",
  Adopción: "sec-comunidad",
  "Sitios pet friendly": "sec-comunidad",
  "Mascotas perdidas": "sec-perdidas",
  Próximamente: "sec-proximamente",
};

export function SiteHeader({ onComunidad }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  function handleNav(label) {
    setMenuOpen(false);
    if (label === "Comunidad") {
      if (onComunidad) return onComunidad();
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push("/");
      }
      return;
    }
    const item = NAV_ITEMS.find((nav) => nav.label === label);
    if (item?.destino) {
      if (pathname === "/") {
        document.getElementById(item.destino.slice(1))?.scrollIntoView({
          behavior: "smooth",
        });
      } else {
        router.push(`/${item.destino}`);
      }
      return;
    }
    setToast(`${label}: Próximamente`);
  }

  return (
    <>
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
                {item.proximamente && (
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

      {toast && (
        <div className={styles.toast} role="status" aria-live="polite">
          <span className={styles.toastDot} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}

export function SiteFooter({ onFooter }) {
  const pathname = usePathname();
  const router = useRouter();

  function handleFooter(label) {
    if (onFooter) return onFooter(label);
    const section = FOOTER_SECTIONS[label];
    if (pathname === "/") {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    } else if (section) {
      router.push(`/#${section}`);
    } else {
      router.push("/");
    }
  }

  return (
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
                  <button
                    type="button"
                    className={styles.footerLink}
                    onClick={() => handleFooter(label)}
                  >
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
                  <button
                    type="button"
                    className={styles.footerLink}
                    onClick={() => handleFooter(label)}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.footerColTitle}>Panamá</h3>
            <p className={styles.footerText}>Precios referenciales en USD.</p>
            <p className={styles.footerSmall}>
              Sin registro requerido para explorar.
            </p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 Pikety Panamá. Todos los derechos reservados.</span>
          <span>Pikety Comunidad · Inicio &gt; Comunidad</span>
        </div>
      </div>
    </footer>
  );
}
