import { useEffect, useState } from "react";
import { FaBriefcase, FaCode, FaEnvelope, FaHome, FaRobot, FaThLarge } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { navLinks } from "../data/navLinks";
import { useLang } from "../i18n/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import "../styles/MobileNav.css";

const ICONS = {
  home: FaHome,
  automation: FaRobot,
  work: FaThLarge,
  skills: FaCode,
  experience: FaBriefcase,
  contact: FaEnvelope,
};
const TABS = [...navLinks, { key: "contact", to: "/contact" }];
const MENU = [{ key: "home", to: "/" }, ...TABS];

// Sección que se está viendo: la última que ya pasó el 40% de la pantalla
function findActive(pathname) {
  const page = document.documentElement;
  if (window.scrollY > 24 && window.scrollY + window.innerHeight >= page.scrollHeight - 4) return "contact";
  const seen = TABS.filter(({ key }) => {
    const section = document.getElementById(key);
    return section && section.getBoundingClientRect().top <= window.innerHeight * 0.4;
  });
  return seen.at(-1)?.key ?? (pathname === "/work" ? "work" : "home");
}

// Barra del teléfono: iconos que, al bajar, se encogen a un botón redondo con menú
export default function MobileNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const { pathname, key: visit } = useLocation();
  const navigate = useNavigate();
  const { t } = useLang();

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY > 24;
      setIsScrolled(scrolled);
      if (!scrolled) setIsMenuOpen(false);
      setActive(findActive(pathname));
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [pathname, visit]);

  const ActiveIcon = ICONS[active];

  const tabProps = ({ key, to }, className) => ({
    type: "button",
    className: `${className} ${key === active ? "is-active" : ""}`,
    "aria-current": key === active ? "true" : undefined,
    onClick: () => {
      navigate(to);
      setIsMenuOpen(false);
    },
  });

  return (
    <div className="mobile-nav">
      <LanguageToggle />
      <nav className={`top-nav ${isScrolled ? "is-scrolled" : ""}`} aria-label={t("nav.label")}>
        <div className="mobile-nav-icons">
          {TABS.map((tab) => {
            const Icon = ICONS[tab.key];
            return (
              <button key={tab.key} {...tabProps(tab, "mobile-nav-icon")} aria-label={t(`nav.${tab.key}`)}>
                <Icon aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="mobile-nav-trigger"
          aria-label={t(isMenuOpen ? "nav.closeMenu" : "nav.openMenu")}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <ActiveIcon aria-hidden="true" />
        </button>
      </nav>

      <div className={`mobile-drawer ${isMenuOpen ? "open" : ""} ${isScrolled ? "is-scrolled" : ""}`}>
        {MENU.map((tab) => {
          const Icon = ICONS[tab.key];
          return (
            <button key={tab.key} {...tabProps(tab, "mobile-item")}>
              <Icon className="mobile-item-icon" aria-hidden="true" />
              {t(`nav.${tab.key}`)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
