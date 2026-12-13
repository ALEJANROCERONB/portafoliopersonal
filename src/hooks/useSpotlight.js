import { useEffect } from "react";

/**
 * Efecto de luz + inclinación 3D sobre cualquier elemento con la clase `.spotlight`.
 * Solo en dispositivos con ratón (no en táctiles) y sin "reducir movimiento".
 */
export default function useSpotlight() {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover) return;

    const MAX_TILT = 5; // grados
    let current = null;

    const reset = (el) => {
      el.style.removeProperty("--tilt-x");
      el.style.removeProperty("--tilt-y");
      el.classList.remove("is-lit");
    };

    const onMove = (e) => {
      const el = e.target.closest?.(".spotlight");
      if (current && current !== el) reset(current);
      current = el;
      if (!el) return;

      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.classList.add("is-lit");
      if (!reduced) {
        el.style.setProperty("--tilt-x", `${(0.5 - y) * MAX_TILT}deg`);
        el.style.setProperty("--tilt-y", `${(x - 0.5) * MAX_TILT}deg`);
      }
    };

    const onLeave = () => {
      if (current) reset(current);
      current = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);
}
