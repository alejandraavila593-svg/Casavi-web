"use client";

import { useState } from "react";
import { CatalogoNota } from "@/components/catalogo-nota";
import { CotizarLink } from "@/components/cotizar-link";

/** Enchapado y tapiz a elegir; la elección va escrita en el mensaje de WhatsApp. */
export function OpcionesComedor({
  nombre,
  enchapados,
  tapices,
}: {
  nombre: string;
  enchapados: string[];
  tapices: { nombre: string; muestra: string }[];
}) {
  const [enchapado, setEnchapado] = useState<string>();
  const [tapiz, setTapiz] = useState<string>();
  const eleccion = [enchapado && `enchapado ${enchapado}`, tapiz && `tapiz ${tapiz}`].filter(Boolean);

  return (
    <>
      <fieldset className="mt-8">
        <legend className="mb-3">
          <span className="text-ink-soft">Enchapado:</span>{" "}
          <span className="font-semibold">{enchapado ?? "elige uno"}</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {enchapados.map((opcion) => (
            <label
              key={opcion}
              className="flex min-h-11 cursor-pointer items-center border border-ink/30 px-4 transition-colors duration-250 hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
            >
              <input
                type="radio"
                name="enchapado"
                value={opcion}
                checked={opcion === enchapado}
                onChange={() => setEnchapado(opcion)}
                className="sr-only"
              />
              {opcion}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6">
        <legend className="mb-3">
          <span className="text-ink-soft">Tapiz de las sillas:</span>{" "}
          <span className="font-semibold">{tapiz ?? "elige uno"}</span>
        </legend>
        <div className="flex max-w-sm flex-wrap gap-2">
          {tapices.map(({ nombre: color, muestra }) => (
            <label
              key={color}
              title={color}
              className="cursor-pointer rounded-full border-2 border-transparent p-1 transition-colors duration-250 hover:border-ink/40 has-checked:border-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
            >
              <input
                type="radio"
                name="tapiz"
                value={color}
                checked={color === tapiz}
                onChange={() => setTapiz(color)}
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
      <CatalogoNota />
      <CotizarLink
        mensaje={`Hola, quiero cotizar el comedor ${nombre}${eleccion.length ? ` con ${eleccion.join(" y ")}` : ""}.`}
        className="mt-8 bg-walnut text-paper hover:bg-ink"
      />
    </>
  );
}
