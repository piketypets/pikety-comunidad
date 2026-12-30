"use client";

import { useEffect, useRef, useState } from "react";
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
  const [activo, setActivo] = useState("Comunidad");
  const manualRef = useRef(null);
  const timerRef = useRef(null);
  const actualizarRef = useRef(() => {});

  useEffect(() => {
    function actualizar() {
      if (manualRef.current) return;
      if (pathname === "/categoria/productos") {
        setActivo("Productos");
        return;
      }
      if (pathname !== "/") {
        setActivo("Comunidad");
        return;
      }
      if (
        window.location.hash === "#sec-negocios" ||
        window.location.hash === "#sec-productos"
      ) {
        setActivo(
          window.location.hash === "#sec-negocios" ? "Negocios" : "Productos"
        );
        return;
      }
      const neg = document.getElementById("sec-negocios")?.getBoundingClientRect().top ?? Infinity;
      const prod = document.getElementById("sec-productos")?.getBoundingClientRect().top ?? Infinity;
      if (prod <= 160) setActivo("Productos");
      else if (neg <= 160) setActivo("Negocios");
      else setActivo("Comunidad");
    }
    actualizarRef.current = actualizar;
    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("hashchange", actualizar);
    return () => {
      window.removeEventListener("scroll", actualizar);
      window.removeEventListener("hashchange", actualizar);
    };
  }, [pathname]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function fijarActivo(label) {
    setActivo(label);
    manualRef.current = label;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      manualRef.current = null;
      actualizarRef.current();
    }, 900);
  }

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  function handleNav(label) {
    setMenuOpen(false);
    if (label === "Comunidad") {
      fijarActivo("Comunidad");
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
      fijarActivo(label);
      if (item.destino.startsWith("/")) {
        router.push(item.destino);
        return;
      }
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
                className={`${styles.navItem} ${activo === item.label ? styles.navActiveText : ""}`}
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
                className={`${styles.navItem} ${activo === item.label ? styles.navActiveText : ""}`}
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
