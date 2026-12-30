import { useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { FaBriefcase, FaEnvelope, FaHome } from "react-icons/fa";
import "./App.css";
import "./styles/Interactions.css";
import AboutMe from "./components/AboutMe";
import VideoIntro from "./components/VideoIntro";
import Services from "./components/Services";
import MySkills from "./components/MySkills";
import Work from "./views/work";
import Contact from "./views/contact";
import Header from "./components/Header";
import ScrollExperience from "./components/ScrollExperience";
import useScrollReveal from "./hooks/useScrollReveal";
import useSpotlight from "./hooks/useSpotlight";
import Experience from "./components/Experience";
import LanguageToggle from "./components/LanguageToggle";
import ChatWidget from "./components/ChatWidget";
import ChatSpotlight from "./components/ChatSpotlight";
import { ChatProvider } from "./chat/ChatContext";
import { useLang } from "./i18n/LanguageContext";

const TABS = [
  { key: "home", path: "/", icon: FaHome },
  { key: "work", path: "/work", icon: FaBriefcase },
  { key: "contact", path: "/contact", icon: FaEnvelope },
];

function Home() {
  return (
    <>
      <ChatSpotlight />
      <AboutMe />
      <VideoIntro />
      <Services />
      <Experience />
      <MySkills />
    </>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // 👈 móvil: hamburguesa
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const rootRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLang();
  useScrollReveal(location.pathname);
  useSpotlight();

  useEffect(() => {
    const el = rootRef.current;
    requestAnimationFrame(() => el?.classList.add("is-loaded"));
  }, []);

  useEffect(() => {
    const updateNav = () => setIsNavScrolled(window.scrollY > 24);
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return () => window.removeEventListener("scroll", updateNav);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [location.pathname]);

  const activeTab =
    TABS.find((t) => t.path === location.pathname)?.key ?? "home";
  const ActiveTabIcon = TABS.find((tab) => tab.key === activeTab)?.icon ?? FaHome;

  const handleNav = (path) => {
    navigate(path);
    setIsMenuOpen(false); // cerrar menú móvil al elegir
  };

  return (
    <ChatProvider>
    <ScrollExperience routeKey={location.pathname} />
    <LanguageToggle />
    <div ref={rootRef} className="content">
      {/* NAVBAR */}
      <nav
        className={`top-nav ${isNavScrolled ? "is-scrolled" : ""}`}
        aria-label={t("nav.mainLabel")}
      >
        <div className="mobile-nav-icons">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleNav(tab.path)}
              className={`mobile-nav-icon ${activeTab === tab.key ? "is-active" : ""}`}
              aria-label={t(`nav.${tab.key}`)}
              aria-current={activeTab === tab.key ? "page" : undefined}
            >
              <tab.icon aria-hidden="true" />
            </button>
          ))}
        </div>

        {/* Ruta activa como botón circular al desplazarse */}
        <button
          type="button"
          className="mobile-nav-trigger"
          aria-label={`${isMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")} — ${t(`nav.${activeTab}`)}`}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((v) => !v)}
        >
          <ActiveTabIcon aria-hidden="true" />
        </button>

        {/* Items desktop */}
        <div className="top-nav-items">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleNav(tab.path)}
              className={`top-nav-item ${activeTab === tab.key ? "is-active" : ""}`}
              aria-current={activeTab === tab.key ? "page" : undefined}
            >
              {t(`nav.${tab.key}`)}
            </button>
          ))}
        </div>
      </nav>

      {/* Menú móvil desplegable */}
      <nav
        className={`mobile-drawer ${isMenuOpen ? "open" : ""} ${isNavScrolled ? "is-scrolled" : ""}`}
        aria-label={t("nav.mobileLabel")}
      >
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => handleNav(tab.path)}
            className={`mobile-item ${activeTab === tab.key ? "is-active" : ""}`}
            aria-current={activeTab === tab.key ? "page" : undefined}
          >
            <tab.icon className="mobile-item-icon" aria-hidden="true" />
            {t(`nav.${tab.key}`)}
          </button>
        ))}
      </nav>

      {/* CONTENIDO */}
      <div className="lower-container fade-swap" key={location.pathname}>
        {location.pathname === "/" && <Header />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </div>
    <ChatWidget />
    </ChatProvider>
  );
}

export default App;
