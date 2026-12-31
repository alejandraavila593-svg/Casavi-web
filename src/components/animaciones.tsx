"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

const DURACION = 400;
const ESCALON = 60;

/**
 * Aparición de lo marcado con data-aparece ("seccion": fade; "producto": fade y sube un poco).
 * Lo que ya está a la vista al abrir el sitio no se toca, para no retrasar la primera carga.
 */
export function Animaciones() {
  const ruta = usePathname();
  const primeraCarga = useRef(true);

  useLayoutEffect(() => {
    const esPrimera = primeraCarga.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const limite = window.innerHeight;
    const elementos = [...document.querySelectorAll<HTMLElement>("[data-aparece]")].filter(
      (el) => !esPrimera || el.getBoundingClientRect().top >= limite,
    );

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas
          .filter((entrada) => entrada.isIntersecting)
          .forEach(({ target }, i) => {
            const el = target as HTMLElement;
            observador.unobserve(el);
            delete el.dataset.oculto;
            const desde =
              el.dataset.aparece === "producto"
                ? { opacity: 0, transform: "translateY(20px)" }
                : { opacity: 0 };
            el.animate([desde, {}], {
              duration: DURACION,
              delay: Math.min(i, 3) * ESCALON,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            });
          });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    for (const el of elementos) {
      el.dataset.oculto = "";
      observador.observe(el);
    }
    const listo = requestAnimationFrame(() => {
      primeraCarga.current = false;
    });

    return () => {
      cancelAnimationFrame(listo);
      observador.disconnect();
      for (const el of elementos) delete el.dataset.oculto;
    };
  }, [ruta]);

  return null;
}
