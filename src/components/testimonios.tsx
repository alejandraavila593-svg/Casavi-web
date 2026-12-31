"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonio } from "@/data/testimonios";

const INTERVALO = 5000;

const reducirMovimiento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function Estrellas({ cantidad }: { cantidad: number }) {
  return (
    <div role="img" aria-label={`${cantidad} de 5 estrellas`} className="flex gap-1 text-walnut">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 20 20"
          aria-hidden
          className={`size-4.5 ${n <= cantidad ? "fill-current" : "fill-ink/15"}`}
        >
          <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" />
        </svg>
      ))}
    </div>
  );
}

function Tarjeta({ nombre, ciudad, estrellas, comentario, foto }: Testimonio) {
  return (
    <figure className="flex h-full flex-col border border-ink/15 bg-white/50 p-7 sm:p-8">
      <Estrellas cantidad={estrellas} />
      <blockquote className="mt-5 mb-8 text-lg">{comentario}</blockquote>
      <figcaption className="mt-auto flex items-center gap-4">
        {foto ? (
          <Image src={foto} alt="" sizes="56px" className="size-14 shrink-0 rounded-full object-cover" />
        ) : (
          <span
            aria-hidden
            className="grid size-14 shrink-0 place-items-center rounded-full bg-stone font-display text-2xl"
          >
            {nombre.charAt(0)}
          </span>
        )}
        <span>
          <span className="block font-semibold">{nombre}</span>
          <span className="block text-ink-soft">{ciudad}</span>
        </span>
      </figcaption>
    </figure>
  );
}

const control =
  "grid size-11 cursor-pointer place-items-center border border-ink/30 transition-colors duration-250 hover:bg-ink hover:text-paper";
const trazo = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  className: "size-5",
  "aria-hidden": true,
} as const;

/** Carrusel que avanza solo cada 5 segundos y se detiene con el cursor, el teclado o el botón. */
export function Testimonios({ testimonios }: { testimonios: Testimonio[] }) {
  const pista = useRef<HTMLUListElement>(null);
  const [gira, setGira] = useState(false);
  const [aLaVista, setALaVista] = useState(false);
  const [encima, setEncima] = useState(false);
  const [enfocado, setEnfocado] = useState(false);
  const [pausado, setPausado] = useState(false);
  /** Cambia con cada movimiento manual, para volver a contar los 5 segundos. */
  const [turno, setTurno] = useState(0);
  const total = testimonios.length;

  // Solo gira si hay más tarjetas de las que caben en pantalla.
  useEffect(() => {
    const ul = pista.current;
    if (!ul) return;
    const tamano = new ResizeObserver(() => {
      const [primera] = ul.children;
      const caben = Math.round(ul.clientWidth / primera.getBoundingClientRect().width);
      setGira(total > caben);
    });
    const vista = new IntersectionObserver(([entrada]) => setALaVista(entrada.isIntersecting), {
      threshold: 0.3,
    });
    tamano.observe(ul);
    vista.observe(ul);
    return () => {
      tamano.disconnect();
      vista.disconnect();
    };
  }, [total]);

  const mover = useCallback(
    (direccion: 1 | -1) => {
      const ul = pista.current;
      if (!ul || ul.children.length <= total) return;
      const inicio = (i: number) =>
        (ul.children[i] as HTMLElement).offsetLeft - (ul.children[0] as HTMLElement).offsetLeft;
      const paso = inicio(1);
      const vuelta = inicio(total);
      let actual = Math.round(ul.scrollLeft / paso);
      // Las tarjetas están repetidas: se salta a su copia idéntica y el giro no tiene fin.
      if (direccion === 1 && actual >= total) actual -= total;
      else if (direccion === -1 && actual === 0) actual = total;
      if (Math.abs(actual * paso - ul.scrollLeft) > vuelta / 2) {
        ul.scrollTo({ left: inicio(actual), behavior: "instant" });
      }
      ul.scrollTo({
        left: inicio(actual + direccion),
        behavior: reducirMovimiento() ? "instant" : "smooth",
      });
    },
    [total],
  );

  const activo = gira && aLaVista && !encima && !enfocado && !pausado;
  useEffect(() => {
    if (!activo || reducirMovimiento()) return;
    const reloj = setInterval(() => {
      if (!document.hidden) mover(1);
    }, INTERVALO);
    return () => clearInterval(reloj);
  }, [activo, turno, mover]);

  function moverAMano(direccion: 1 | -1) {
    mover(direccion);
    setTurno((n) => n + 1);
  }

  if (!total) return null;
  const copias = gira ? [false, true] : [false];

  return (
    <section aria-labelledby="testimonios" className="overflow-hidden py-16 sm:py-24">
      <div data-aparece="seccion" className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 id="testimonios" className="text-4xl sm:text-5xl">
            Lo que dicen nuestros clientes
          </h2>
          {gira && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPausado(!pausado)}
                aria-label={pausado ? "Reanudar el carrusel" : "Pausar el carrusel"}
                className={`${control} motion-reduce:hidden`}
              >
                <svg {...trazo}>
                  <path d={pausado ? "M8 5.5v13l10-6.5z" : "M9 6v12M15 6v12"} />
                </svg>
              </button>
              <button type="button" onClick={() => moverAMano(-1)} aria-label="Testimonio anterior" className={control}>
                <svg {...trazo}>
                  <path d="M14.5 5.5L8 12l6.5 6.5" />
                </svg>
              </button>
              <button type="button" onClick={() => moverAMano(1)} aria-label="Testimonio siguiente" className={control}>
                <svg {...trazo}>
                  <path d="M9.5 5.5L16 12l-6.5 6.5" />
                </svg>
              </button>
            </div>
          )}
        </div>
        <ul
          ref={pista}
          tabIndex={gira ? 0 : undefined}
          aria-labelledby="testimonios"
          onPointerEnter={(e) => e.pointerType === "mouse" && setEncima(true)}
          onPointerLeave={() => setEncima(false)}
          onTouchStart={() => setEncima(true)}
          onTouchEnd={() => {
            setEncima(false);
            setTurno((n) => n + 1);
          }}
          onTouchCancel={() => setEncima(false)}
          onFocus={(e) => setEnfocado(e.currentTarget.matches(":focus-visible"))}
          onBlur={() => setEnfocado(false)}
          className="-mx-3 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {copias.flatMap((copia) =>
            testimonios.map((testimonio, i) => (
              <li
                key={`${copia}-${i}`}
                aria-hidden={copia || undefined}
                className="w-full shrink-0 snap-start px-3 md:w-1/2 lg:w-1/3"
              >
                <Tarjeta {...testimonio} />
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
