import { useEffect, useRef, useState } from "react";
import { FaBriefcase, FaCode, FaEnvelope, FaHome, FaRobot, FaThLarge } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../data/navLinks";
import { useLang } from "../i18n/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import "../styles/MobileNav.css";

const MENU = [
  { key: "home", to: "/", Icon: FaHome },
  ...navLinks.map((link) => ({
    ...link,
    Icon: { automation: FaRobot, work: FaThLarge, skills: FaCode, experience: FaBriefcase }[link.key],
  })),
  { key: "contact", to: "/contact", Icon: FaEnvelope },
];

// Sección que se está viendo: la última que ya pasó el 40% de la pantalla
function findActive(pathname) {
  const page = document.documentElement;
  if (window.scrollY > 24 && window.scrollY + window.innerHeight >= page.scrollHeight - 4) return "contact";
  const seen = MENU.filter(({ key }) => {
    const section = document.getElementById(key);
    return section && section.getBoundingClientRect().top <= window.innerHeight * 0.4;
  });
  return seen.at(-1)?.key ?? (pathname === "/work" ? "work" : "home");
}

// Barra del teléfono: menú, nombre e idioma. Al abrirla crece y muestra las opciones
export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const { pathname } = useLocation();
  const { t } = useLang();
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e) => !rootRef.current.contains(e.target) && setIsOpen(false);
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      triggerRef.current.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const toggle = () => {
    setActive(findActive(pathname));
    setIsOpen((open) => !open);
  };

  return (
    <header ref={rootRef} className={`mobile-nav ${isOpen ? "is-open" : ""}`}>
      <div className="mobile-bar">
        <button
          ref={triggerRef}
          type="button"
          className="mobile-trigger"
          aria-label={t(isOpen ? "nav.closeMenu" : "nav.openMenu")}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={toggle}
        >
          <span aria-hidden="true" />
        </button>
        <Link to="/" className="nav-name" onClick={close}>Alejandro Cerón</Link>
        <LanguageToggle />
      </div>

      <nav id="mobile-menu" className="mobile-menu" aria-label={t("nav.label")}>
        <ul>
          {MENU.map((item) => (
            <li key={item.key}>
              <Link to={item.to} aria-current={item.key === active ? "true" : undefined} onClick={close}>
                <item.Icon aria-hidden="true" />
                {t(`nav.${item.key}`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
