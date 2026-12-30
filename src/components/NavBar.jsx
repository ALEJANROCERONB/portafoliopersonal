import { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import "../styles/Nav.css";

const LINKS = [
  { key: "automation", to: "/#automation" },
  { key: "work", to: "/work" },
  { key: "skills", to: "/#skills" },
  { key: "experience", to: "/#experience" },
];

// "Proyectos" con su desplegable: se abre al pasar el ratón, con clic o con teclado
function ProjectsMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const { t, lang } = useLang();
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e) => !rootRef.current.contains(e.target) && setIsOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen]);

  return (
    <li
      ref={rootRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && close()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        close();
        rootRef.current.querySelector("button").focus();
      }}
    >
      <button
        type="button"
        className="nav-link"
        aria-expanded={isOpen}
        aria-controls="projects-menu"
        // Con ratón ya está abierto al llegar; el clic no debe cerrarlo
        onClick={(e) => setIsOpen((open) => (e.nativeEvent.pointerType === "mouse" ? true : !open))}
      >
        {t("nav.work")} <FaChevronDown aria-hidden="true" />
      </button>
      <div id="projects-menu" className="nav-menu" hidden={!isOpen}>
        <ul>
          {projects.map((project) => (
            <li key={project.id}>
              <Link to={`/work?project=${project.id}`} onClick={close}>
                <img src={project.image} alt="" loading="lazy" />
                <span>
                  <strong>{project.title}</strong>
                  {project[lang].summary}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/work" className="nav-menu-all" onClick={close}>{t("work.all")}</Link>
      </div>
    </li>
  );
}

// Barra de escritorio; la del teléfono está en MobileNav.jsx
export default function NavBar() {
  const { t } = useLang();

  return (
    <header className="nav">
      <Link to="/" className="nav-name">Alejandro Cerón</Link>

      <nav className="nav-links" aria-label={t("nav.label")}>
        <ul>
          {LINKS.map(({ key, to }) =>
            key === "work" ? (
              <ProjectsMenu key={key} />
            ) : (
              <li key={key}><Link className="nav-link" to={to}>{t(`nav.${key}`)}</Link></li>
            )
          )}
        </ul>
      </nav>

      <div className="nav-end">
        <LanguageToggle />
        <Link to="/contact" className="button">{t("nav.contact")}</Link>
      </div>
    </header>
  );
}
