import { useEffect } from "react";

/**
 * Revela con animación cualquier elemento marcado con `data-reveal`
 * cuando entra en pantalla (añade la clase `is-in` una sola vez).
 *
 * - data-reveal="up" | "left" | "right" | "scale" | "title"  (por defecto "up")
 * - data-reveal-stagger en un contenedor: sus hijos directos se revelan
 *   uno tras otro (cascada) usando la variable CSS --reveal-delay.
 *
 * Se vuelve a ejecutar en cada cambio de ruta y detecta nodos nuevos.
 */
export default function useScrollReveal(routeKey) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 }
    );

    const prepare = (root) => {
      root.querySelectorAll("[data-reveal-stagger]").forEach((group) => {
        if (group.dataset.staggerReady) return;
        group.dataset.staggerReady = "1";
        const step = Number(group.dataset.revealStagger) || 80;
        Array.from(group.children).forEach((child, i) => {
          if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", "up");
          // la cascada se reinicia cada 4 para que las listas largas no esperen
          child.style.setProperty("--reveal-delay", `${(i % 4) * step}ms`);
        });
      });

      root.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => {
        if (reduced) el.classList.add("is-in");
        else io.observe(el);
      });
    };

    const raf = requestAnimationFrame(() => prepare(document));

    const mo = new MutationObserver((mutations) => {
      if (mutations.some((m) => m.addedNodes.length)) prepare(document);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
    };
  }, [routeKey]);
}
