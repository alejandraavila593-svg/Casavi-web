import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { textoPrecio } from "@/data/precio";

type Producto = {
  slug: string;
  nombre: string;
  resumen: string;
  precio: number;
  fotos: { src: StaticImageData; alt: string }[];
};

/** Foto y ficha corta de un producto; todo el bloque lleva a su página. */
export function ProductoPanel({
  producto,
  seccion,
  titulo: Titulo = "h3",
}: {
  producto: Producto;
  seccion: "salas" | "comedores";
  titulo?: "h2" | "h3";
}) {
  const [foto] = producto.fotos;
  return (
    <article data-aparece="producto" className="group relative">
      <div className={`overflow-hidden bg-stone transition-shadow duration-400 ease-suave group-hover:shadow-[0_18px_40px_-24px_rgb(51_39_31/0.55)] ${seccion === "salas" ? "aspect-3/2" : "aspect-4/5"}`}>
        <Image
          src={foto.src}
          alt={foto.alt}
          sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
          placeholder="blur"
          className="size-full object-cover transition-transform duration-400 ease-suave group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <Titulo className="text-3xl sm:text-4xl">
          <Link
            href={`/${seccion}/${producto.slug}`}
            className="subrayado decoration-1 underline-offset-8 after:absolute after:inset-0"
          >
            {producto.nombre}
          </Link>
        </Titulo>
        <p className="font-display text-xl sm:text-2xl">{textoPrecio(producto)}</p>
      </div>
      <p className="mt-2 max-w-md text-ink-soft">{producto.resumen}</p>
    </article>
  );
}
