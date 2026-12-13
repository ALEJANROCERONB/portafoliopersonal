import React, { useEffect, useRef, useState } from "react";
import pic from "../assets/pic.webp";
import "../styles/ScrollExperience.css";

/*
 * Capa de experiencia de scroll:
 *  - Aurora de fondo cuyo color cambia según la sección visible.
 *  - Una línea luminosa a la izquierda que se va dibujando al hacer scroll,
 *    con tu foto "viajando" por ella y un globo de texto por sección.
 *  - Barra de progreso superior (móvil).
 *  - Variable --hero-p (0→1) para el efecto de salida del hero.
 *
 * Las secciones se marcan con data-section="clave".
 */

const SECTION_COPY = {
  about: "Hi! Nice to meet you 👋",
  video: "Press play, it's short 🎬",
  services: "Here's what I can do for you",
  skills: "My everyday toolbox 🛠",
  work: "Things I've built 🚀",
  contact: "Let's talk! ✉️",
};

// Trazo ondulado en un viewBox de 60 x 1000 (se estira a la altura de la ventana)
const TRAIL_PATH =
  "M30 40 C 52 140, 8 240, 30 340 S 52 540, 30 640 S 8 840, 30 960";

export default function ScrollExperience({ routeKey }) {
  const [section, setSection] = useState(null);
  const pathRef = useRef(null);
  const riderRef = useRef(null);
  const fillRef = useRef(null);
  const barRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      // Salida del hero (0 al inicio, 1 cuando ya se fue de pantalla)
      const hero = document.querySelector(".hero-header");
      if (hero) {
        const h = hero.offsetHeight || vh;
        root.style.setProperty("--hero-p", Math.min(1, window.scrollY / (h * 0.85)).toFixed(3));
      }

      // Línea + viajero
      if (fillRef.current) fillRef.current.style.setProperty("--trail-off", String(1 - p));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const path = pathRef.current;
      if (path && riderRef.current) {
        const len = path.getTotalLength();
        const pt = path.getPointAtLength(len * p);
        const x = (pt.x / 60) * 72;
        const y = (pt.y / 1000) * vh;
        riderRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }

      // Sección activa: la que cruza el 45% de la pantalla
      let current = null;
      document.querySelectorAll("[data-section]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= vh * 0.45 && r.bottom > vh * 0.45) current = el.dataset.section;
      });
      if (current !== sectionRef.current) {
        sectionRef.current = current;
        setSection(current);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [routeKey]);

  const copy = section ? SECTION_COPY[section] : null;

  return (
    <>
      <div className="aurora" data-glow={section || "hero"} aria-hidden="true">
        <span className="aurora-blob aurora-blob--a" />
        <span className="aurora-blob aurora-blob--b" />
        <span className="aurora-blob aurora-blob--c" />
      </div>

      <div className="scroll-bar" aria-hidden="true">
        <span ref={barRef} className="scroll-bar-fill" />
      </div>

      <div className={`trail ${section ? "is-active" : ""}`} ref={fillRef} aria-hidden="true">
        <svg className="trail-svg" viewBox="0 0 60 1000" preserveAspectRatio="none">
          <path className="trail-track" d={TRAIL_PATH} ref={pathRef} />
          <path className="trail-glow" d={TRAIL_PATH} pathLength="1" />
          <path className="trail-line" d={TRAIL_PATH} pathLength="1" />
        </svg>

        <div className="trail-rider" ref={riderRef}>
          <img src={pic} alt="" className="trail-avatar" />
          <span className="trail-bubble" key={section || "none"}>
            {copy}
          </span>
        </div>
      </div>
    </>
  );
}
