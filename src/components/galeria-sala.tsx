"use client";

import Image from "next/image";
import { useState } from "react";
import { CotizarLink } from "@/components/cotizar-link";
import type { Sala } from "@/data/salas";

/** Foto principal, selector de color y botón para cotizar el color elegido. */
export function GaleriaSala({ sala, precio }: { sala: Sala; precio: string }) {
  const [activa, setActiva] = useState(0);
  // Las demás fotos se descargan solo cuando alguien se acerca al selector.
  const [precargar, setPrecargar] = useState(false);
  const foto = sala.fotos[activa];

  return (
    <section className="wrap grid gap-8 pt-4 pb-14 lg:grid-cols-[1.75fr_1fr] lg:items-end lg:gap-14 lg:pt-8">
      <div className="relative -mx-5 aspect-3/2 overflow-hidden bg-stone sm:mx-0">
        {sala.fotos.map(({ color, src, alt }, i) =>
          i === 0 || i === activa || precargar ? (
            <Image
              key={color}
              src={src}
              alt={i === activa ? alt : ""}
              aria-hidden={i !== activa}
              fill
              sizes="(min-width: 1280px) 780px, (min-width: 1024px) 62vw, 100vw"
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : undefined}
              loading={i === 0 ? undefined : "eager"}
              placeholder={i === 0 ? "blur" : "empty"}
              className={`object-cover transition-opacity duration-300 ${i === activa ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
      </div>
      <div>
        <h1 className="text-5xl sm:text-6xl">Sala {sala.nombre}</h1>
        <p className="mt-4 max-w-md text-lg text-ink-soft">{sala.resumen}</p>
        <p className="mt-6 font-display text-3xl">{precio}</p>
        <fieldset
          className="mt-8"
          onPointerEnter={() => setPrecargar(true)}
          onFocus={() => setPrecargar(true)}
        >
          <legend className="mb-3 text-ink-soft">
            {sala.fotos.length > 1 ? "Míralo en otro color" : "Color de la foto"}
          </legend>
          <div className="flex flex-wrap gap-3">
            {sala.fotos.map(({ color, muestra }, i) => (
              <label
                key={color}
                className="flex min-h-12 cursor-pointer items-center gap-3 border border-ink/25 px-4 font-medium transition-colors duration-150 hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-3"
              >
                <input
                  type="radio"
                  name={`color-${sala.slug}`}
                  value={color}
                  checked={i === activa}
                  onChange={() => setActiva(i)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className="size-6 rounded-full border border-paper/60"
                  style={{ backgroundColor: muestra }}
                />
                {color}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-3 text-ink-soft">Hay más colores: elige el tuyo directo de catálogo.</p>
        <CotizarLink
          mensaje={`Hola, quiero cotizar la sala ${sala.nombre} en color ${foto.color.toLowerCase()}.`}
          className="mt-8 bg-walnut text-paper hover:bg-ink"
        />
      </div>
    </section>
  );
}
