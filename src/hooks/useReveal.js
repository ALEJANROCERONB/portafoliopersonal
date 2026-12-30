import { useLayoutEffect } from "react";

const STEP = 70; // ms entre un elemento y el siguiente

// Los elementos con data-reveal suben y aparecen, uno tras otro, al entrar en pantalla.
// Sin JavaScript o con "reducir movimiento" se ven desde el principio.
export default function useReveal(pathname) {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = [...document.querySelectorAll("[data-reveal]")];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
        if (visible.length === 0) return;

        // Lo que quedó más arriba tras un salto rápido se muestra sin animar
        items.slice(0, items.indexOf(visible[0])).forEach((el) => {
          if (el.dataset.reveal !== "wait") return;
          observer.unobserve(el);
          el.dataset.reveal = "";
        });
        visible.forEach((target, i) => {
          observer.unobserve(target);
          target.style.setProperty("--reveal-delay", `${i * STEP}ms`);
          target.dataset.reveal = "in";
        });
      },
      { rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach((el) => {
      el.dataset.reveal = "wait";
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      items.forEach((el) => (el.dataset.reveal = ""));
    };
  }, [pathname]);
}
