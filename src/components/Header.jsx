import React, { useEffect, useRef } from "react";
import "../styles/Header.css";
import { useLang } from "../i18n/LanguageContext";
import Typewriter from "./Typewriter";

const Header = () => {
  const headerRef = useRef(null);
  const { t } = useLang();

  useEffect(() => {
    const el = headerRef.current;
    requestAnimationFrame(() => el?.classList.add("is-loaded"));
  }, []);

  return (
    <header className="hero-header" ref={headerRef}>
      {/* Orbs decorativos */}
      <span className="orb orb-1" aria-hidden="true" />
      <span className="orb orb-2" aria-hidden="true" />
      <span className="orb orb-3" aria-hidden="true" />

      {/* Líneas de grid decorativas */}
      <div className="hero-grid" aria-hidden="true">
        <div className="hero-grid-line hero-grid-line--h1" />
        <div className="hero-grid-line hero-grid-line--h2" />
        <div className="hero-grid-line hero-grid-line--v1" />
        <div className="hero-grid-line hero-grid-line--v2" />
      </div>

      <div className="hero-content">
        {/* Badge */}
        <span className="hero-badge">
          <span className="badge-dot" aria-hidden="true" />
          {t("hero.badge")}
        </span>

        {/* Logo */}
        <div className="hero-logo-wrap">
          <img src="/ac.svg" alt="AC" className="hero-logo" />
          <svg className="hero-logo-ring" viewBox="0 0 100 100" aria-hidden="true">
            <circle className="hero-logo-ring-circle" cx="50" cy="50" r="46" />
          </svg>
        </div>

        {/* Nombre */}
        <h1 className="hero-name">
          <span className="hero-name-first">Alejandro</span>
          <span className="hero-name-last">Cerón</span>
        </h1>

        {/* Rol con líneas decorativas */}
        <div className="hero-role-wrap">
          <span className="hero-role-line" aria-hidden="true" />
          <Typewriter className="hero-role" words={t("hero.roles")} label={t("hero.roleLabel")} />
          <span className="hero-role-line" aria-hidden="true" />
        </div>

        {/* Descripción */}
        <p className="hero-desc">
          {t("hero.desc1")}<br />
          {t("hero.desc2")}
        </p>

        {/* CTAs */}
        <div className="hero-ctas">
          <a href="/work" className="hero-cta hero-cta--primary"
            onClick={e => { e.preventDefault(); window.history.pushState({}, '', '/work'); window.dispatchEvent(new PopStateEvent('popstate')); }}>
            {t("hero.ctaWork")}
          </a>
          <a href="/contact" className="hero-cta hero-cta--ghost"
            onClick={e => { e.preventDefault(); window.history.pushState({}, '', '/contact'); window.dispatchEvent(new PopStateEvent('popstate')); }}>
            {t("hero.ctaContact")}
          </a>
          <a href="/cv-alejandro-ceron.html" target="_blank" rel="noopener noreferrer" className="hero-cta hero-cta--cv">
            {t("hero.ctaCv")}
          </a>
        </div>

        {/* Stack pills */}
        <div className="hero-stack">
          {["Angular", "React", "TypeScript", "Java", "Spring Boot", "React Native"].map(t => (
            <span key={t} className="hero-stack-pill">{t}</span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="scroll-cue" aria-hidden="true">
        <span className="scroll-cue-line" />
      </div>

      {/* Wave */}
      <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,64L80,69.3C160,75,320,85,480,90.7C640,96,800,96,960,85.3C1120,75,1280,53,1360,42.7L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
      </svg>
    </header>
  );
};

export default Header;
