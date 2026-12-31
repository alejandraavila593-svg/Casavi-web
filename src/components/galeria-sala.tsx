"use client";

import Image from "next/image";
import { useState } from "react";
import { CotizarLink } from "@/components/cotizar-link";
import { mensajeCatalogo, whatsappUrl } from "@/config/site";
import type { Foto, Sala } from "@/data/salas";

/** Foto principal, selector de color y botón para cotizar el color elegido. */
export function GaleriaSala({ sala, fotos, precio }: { sala: Sala; fotos: Foto[]; precio: string }) {
  const [activa, setActiva] = useState(0);
  // Cada foto se pide al acercarse a su color; la anterior sigue a la vista hasta que cargue la nueva.
  const [pedidas, setPedidas] = useState([0]);
  const [listas, setListas] = useState([0]);
  const [visible, setVisible] = useState(0);

  const foto = fotos[activa];
  const agregar = (i: number) => (lista: number[]) => (lista.includes(i) ? lista : [...lista, i]);

  function elegir(i: number) {
    setActiva(i);
    setPedidas(agregar(i));
    if (listas.includes(i)) setVisible(i);
  }

  function cargada(i: number) {
    setListas(agregar(i));
    if (i === activa) setVisible(i);
  }

  const catalogo = whatsappUrl(mensajeCatalogo);

  return (
    <section className="wrap grid gap-8 pt-4 pb-14 lg:grid-cols-[1.75fr_1fr] lg:items-center lg:gap-14 lg:pt-8">
      <figure>
        <div className="relative -mx-5 aspect-3/2 overflow-hidden bg-stone sm:mx-0">
          {pedidas.map((i) => (
            <Image
              key={i}
              src={fotos[i].src}
              alt={i === visible ? fotos[i].alt : ""}
              aria-hidden={i !== visible}
              fill
              sizes="(min-width: 1280px) 780px, (min-width: 1024px) 62vw, 100vw"
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : undefined}
              loading={i === 0 ? undefined : "eager"}
              placeholder={i === 0 ? "blur" : "empty"}
              onLoad={() => cargada(i)}
              className={`object-cover transition-opacity duration-300 ${i === visible ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
        <figcaption className="mt-3 text-sm text-ink-soft">
          {foto.simulada
            ? "Color simulado sobre la foto original. El tono real de la tela puede variar."
            : "Foto original."}
        </figcaption>
      </figure>
      <div>
        <h1 className="text-5xl sm:text-6xl">Sala {sala.nombre}</h1>
        <p className="mt-4 max-w-md text-lg text-ink-soft">{sala.resumen}</p>
        <p className="mt-6 font-display text-3xl">{precio}</p>
        <fieldset className="mt-8">
          <legend className="mb-3">
            <span className="text-ink-soft">Color:</span>{" "}
            <span className="font-semibold">{foto.color}</span>
          </legend>
          <div className="flex max-w-sm flex-wrap gap-2">
            {fotos.map(({ color, muestra }, i) => (
              <label
                key={color}
                title={color}
                onPointerEnter={() => setPedidas(agregar(i))}
                className="cursor-pointer rounded-full border-2 border-transparent p-1 transition-colors duration-150 hover:border-ink/40 has-checked:border-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
              >
                <input
                  type="radio"
                  name={`color-${sala.slug}`}
                  value={color}
                  checked={i === activa}
                  onChange={() => elegir(i)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className="block size-9 rounded-full border border-ink/20"
                  style={{ backgroundColor: muestra }}
                />
                <span className="sr-only">{color}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-4 max-w-sm text-ink-soft">
          Hay más colores en el{" "}
          {catalogo ? (
            <a
              href={catalogo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline underline-offset-4"
            >
              catálogo que te mandamos por WhatsApp
            </a>
          ) : (
            "catálogo"
          )}
          .
        </p>
        <CotizarLink
          mensaje={`Hola, quiero cotizar la sala ${sala.nombre} en color ${foto.color}.`}
          className="mt-8 bg-walnut text-paper hover:bg-ink"
        />
      </div>
    </section>
  );
}
