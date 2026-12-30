import { useEffect, useState } from "react";
import { FaBriefcase, FaEnvelope, FaHome } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { useLang } from "../i18n/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import "../styles/MobileNav.css";

const TABS = [
  { key: "home", path: "/", icon: FaHome },
  { key: "work", path: "/work", icon: FaBriefcase },
  { key: "contact", path: "/contact", icon: FaEnvelope },
];

// Barra del teléfono: iconos que, al bajar, se encogen a un botón redondo con menú
export default function MobileNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { t } = useLang();

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY > 24;
      setIsScrolled(scrolled);
      if (!scrolled) setIsMenuOpen(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const active = TABS.find((tab) => tab.path === pathname) ?? TABS[0];

  const tabProps = (tab, className) => ({
    type: "button",
    className: `${className} ${tab === active ? "is-active" : ""}`,
    "aria-current": tab === active ? "page" : undefined,
    onClick: () => {
      navigate(tab.path);
      setIsMenuOpen(false);
    },
  });

  return (
    <div className="mobile-nav">
      <LanguageToggle />
      <nav className={`top-nav ${isScrolled ? "is-scrolled" : ""}`} aria-label={t("nav.label")}>
        <div className="mobile-nav-icons">
          {TABS.map((tab) => (
            <button key={tab.key} {...tabProps(tab, "mobile-nav-icon")} aria-label={t(`nav.${tab.key}`)}>
              <tab.icon aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="mobile-nav-trigger"
          aria-label={t(isMenuOpen ? "nav.closeMenu" : "nav.openMenu")}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <active.icon aria-hidden="true" />
        </button>
      </nav>

      <div className={`mobile-drawer ${isMenuOpen ? "open" : ""} ${isScrolled ? "is-scrolled" : ""}`}>
        {TABS.map((tab) => (
          <button key={tab.key} {...tabProps(tab, "mobile-item")}>
            <tab.icon className="mobile-item-icon" aria-hidden="true" />
            {t(`nav.${tab.key}`)}
          </button>
        ))}
      </div>
    </div>
  );
}
