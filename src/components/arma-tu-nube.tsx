"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { CotizarLink } from "@/components/cotizar-link";
import { getSala, imagenesNube, textoPrecio, tonosNube, type TonoNube } from "@/data/salas";

const precio = textoPrecio(getSala("nube")!);

const variantes = tonosNube.flatMap(({ id, nombre }) => [
  { key: `${id}-estandar`, src: imagenesNube[id].estandar, alt: `Sala Nube en tono ${nombre.toLowerCase()}` },
  {
    key: `${id}-modulo`,
    src: imagenesNube[id].modulo,
    alt: `Sala Nube en tono ${nombre.toLowerCase()} con módulo extra`,
  },
]);

const opcion =
  "flex min-h-12 cursor-pointer items-center gap-3 rounded-full border-2 border-white/30 px-4 font-medium transition-colors duration-150 hover:border-white/70 has-checked:border-white has-checked:bg-white has-checked:text-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-white";

/** Foto grande de la Nube con selector de tono y módulo. El texto llega como children. */
export function ArmaTuNube({ children }: { children: ReactNode }) {
  const [tono, setTono] = useState<TonoNube>("arena");
  const [modulo, setModulo] = useState(false);
  // Las demás fotos se descargan solo cuando alguien se acerca a los controles.
  const [precargar, setPrecargar] = useState(false);

  const activa = `${tono}-${modulo ? "modulo" : "estandar"}`;
  const nombreTono = tonosNube.find((t) => t.id === tono)!.nombre.toLowerCase();
  const mensaje = `Hola, quiero cotizar una sala Nube en tono ${nombreTono}${modulo ? " con módulo extra" : ""}.`;

  return (
    <section className="bg-ink text-white">
      <div className="relative aspect-16/10 w-full overflow-hidden bg-sky lg:aspect-auto lg:h-[calc(100svh-20rem)] lg:min-h-[26rem]">
        {variantes.map(({ key, src, alt }, i) =>
          i === 0 || precargar || key === activa ? (
            <Image
              key={key}
              src={src}
              alt={key === activa ? alt : ""}
              aria-hidden={key !== activa}
              fill
              sizes="100vw"
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : undefined}
              loading={i === 0 ? undefined : "eager"}
              placeholder={i === 0 ? "blur" : "empty"}
              className={`object-cover transition-opacity duration-300 ${key === activa ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
      </div>
      <div className="wrap grid gap-8 py-9 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>{children}</div>
        <div
          className="flex flex-col gap-5"
          onPointerEnter={() => setPrecargar(true)}
          onFocus={() => setPrecargar(true)}
        >
          <div className="flex flex-wrap gap-3">
            <fieldset className="flex flex-wrap gap-3">
              <legend className="sr-only">Tono de la sala Nube</legend>
              {tonosNube.map((t) => (
                <label key={t.id} className={opcion}>
                  <input
                    type="radio"
                    name="tono"
                    value={t.id}
                    checked={tono === t.id}
                    onChange={() => setTono(t.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden
                    className="size-6 rounded-full border border-ink/20"
                    style={{ backgroundColor: t.muestra }}
                  />
                  {t.nombre}
                </label>
              ))}
            </fieldset>
            <label className={opcion}>
              <input
                type="checkbox"
                checked={modulo}
                onChange={(e) => setModulo(e.target.checked)}
                className="size-5 accent-ink"
              />
              Módulo extra
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <CotizarLink mensaje={mensaje} className="bg-mustard text-ink hover:bg-white" />
            <p aria-live="polite" className="text-white/80">
              {modulo ? "El módulo extra se cotiza aparte." : precio}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
