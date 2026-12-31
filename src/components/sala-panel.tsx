import Image from "next/image";
import Link from "next/link";
import { textoPrecio, type Sala } from "@/data/salas";

/** Bloque a color de una sala: foto y ficha en su propio tono de estudio. */
export function SalaPanel({
  sala,
  ancho = false,
  titulo: Titulo = "h3",
}: {
  sala: Sala;
  ancho?: boolean;
  titulo?: "h2" | "h3";
}) {
  return (
    <article
      className={`group relative flex flex-col ${sala.panel} ${ancho ? "md:col-span-2 lg:flex-row" : ""}`}
    >
      <div className={`relative aspect-16/10 overflow-hidden ${ancho ? "lg:w-[64%]" : ""}`}>
        <Image
          src={sala.imagen}
          alt={sala.alt}
          fill
          sizes={ancho ? "(min-width: 1024px) 64vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-end gap-3 p-6 sm:p-10">
        <Titulo className="text-4xl sm:text-5xl">
          <Link href={`/salas/${sala.slug}`} className="underline-offset-8 after:absolute after:inset-0 group-hover:underline">
            {sala.nombre}
          </Link>
        </Titulo>
        <p className="max-w-md text-lg">{sala.resumen}</p>
        <p className="font-semibold">{textoPrecio(sala)}</p>
      </div>
    </article>
  );
}
