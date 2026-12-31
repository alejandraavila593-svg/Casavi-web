import Image from "next/image";
import Link from "next/link";
import { textoPrecio, type Sala } from "@/data/salas";

/** Foto y ficha corta de una sala; todo el bloque lleva a su página. */
export function SalaPanel({ sala, titulo: Titulo = "h3" }: { sala: Sala; titulo?: "h2" | "h3" }) {
  const [foto] = sala.fotos;
  return (
    <article className="group relative">
      <div className="aspect-3/2 overflow-hidden bg-stone">
        <Image
          src={foto.src}
          alt={foto.alt}
          sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
          placeholder="blur"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <Titulo className="text-3xl sm:text-4xl">
          <Link
            href={`/salas/${sala.slug}`}
            className="decoration-1 underline-offset-8 after:absolute after:inset-0 group-hover:underline"
          >
            {sala.nombre}
          </Link>
        </Titulo>
        <p className="font-display text-xl sm:text-2xl">{textoPrecio(sala)}</p>
      </div>
      <p className="mt-2 max-w-md text-ink-soft">{sala.resumen}</p>
    </article>
  );
}
