import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalculadoraPagos } from "@/components/calculadora-pagos";
import { Detalles } from "@/components/detalles";
import { JsonLd } from "@/components/json-ld";
import { Medidas } from "@/components/medidas";
import { OpcionesComedor } from "@/components/opciones-comedor";
import { ProductoPanel } from "@/components/producto-panel";
import { comedores, enchapados, getComedor, material } from "@/data/comedores";
import { datosProducto, metadataProducto } from "@/data/seo";
import { textoPrecio } from "@/data/precio";
import { telas } from "@/data/telas";

export const dynamicParams = false;

export function generateStaticParams() {
  return comedores.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/comedores/[slug]">): Promise<Metadata> {
  const comedor = getComedor((await params).slug);
  if (!comedor) return {};
  return metadataProducto({
    title: `Comedor ${comedor.nombre}`,
    description: `${comedor.resumen} ${textoPrecio(comedor)}. ${material}, tapiz de catálogo y entrega a domicilio.`,
    path: `/comedores/${comedor.slug}`,
    foto: comedor.fotos[0],
  });
}

export default async function ComedorPage({ params }: PageProps<"/comedores/[slug]">) {
  const comedor = getComedor((await params).slug);
  if (!comedor) notFound();
  const [principal, detalle] = comedor.fotos;
  const otros = comedores.filter(({ slug }) => slug !== comedor.slug);
  const datos = [
    { etiqueta: "Incluye", valor: `Mesa y ${comedor.sillas} sillas` },
    { etiqueta: "Forma", valor: comedor.forma },
    { etiqueta: "Material", valor: material },
    { etiqueta: "Enchapados", valor: enchapados.join(", ") },
    { etiqueta: "Tapiz", valor: "Directo de catálogo" },
    { etiqueta: "Entrega", valor: "A domicilio" },
    { etiqueta: "Precio", valor: textoPrecio(comedor) },
  ];

  return (
    <>
      <JsonLd
        data={datosProducto({
          nombre: `Comedor ${comedor.nombre}`,
          producto: comedor,
          seccion: { nombre: "Comedores", path: "/comedores" },
        })}
      />
      <section className="wrap grid gap-8 pt-4 pb-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:pt-8">
        <figure>
          <div className="relative -mx-5 aspect-4/5 overflow-hidden bg-stone sm:mx-0">
            <Image
              src={principal.src}
              alt={principal.alt}
              fill
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
              preload
              fetchPriority="high"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-ink-soft">
            El acabado y el tapiz de la foto son un ejemplo.
          </figcaption>
        </figure>
        <div>
          <h1 className="text-5xl sm:text-6xl">Comedor {comedor.nombre}</h1>
          <p className="mt-4 max-w-md text-lg text-ink-soft">{comedor.resumen}</p>
          <p className="mt-6 font-display text-3xl">{textoPrecio(comedor)}</p>
          <OpcionesComedor
            nombre={comedor.nombre}
            enchapados={enchapados}
            tapices={telas.map(({ nombre, muestra }) => ({ nombre, muestra }))}
          />
        </div>
      </section>

      <CalculadoraPagos producto={`el comedor ${comedor.nombre}`} precio={comedor.precio} />

      <section className="bg-stone">
        <div data-aparece="seccion" className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-10 max-w-lg text-xl leading-relaxed sm:text-2xl">{comedor.descripcion}</p>
            <Detalles datos={datos} />
          </div>
          <Image
            src={detalle.src}
            alt={detalle.alt}
            sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            className="w-full"
          />
        </div>
      </section>

      <Medidas
        producto={`el comedor ${comedor.nombre}`}
        medidas={comedor.medidas}
        nota="Medida estándar de la mesa."
        pendiente={`Escríbenos y te pasamos las medidas de la mesa del comedor ${comedor.nombre}.`}
        consejos={[
          "El espacio donde va la mesa, de pared a pared.",
          "El lugar para recorrer las sillas y pasar por detrás.",
          "Puertas, pasillos y escaleras por donde va a entrar.",
        ]}
      />

      <section aria-labelledby="otros" className="wrap pb-14 sm:pb-20">
        <h2 data-aparece="seccion" id="otros" className="mb-8 text-3xl sm:text-4xl">
          Mira también
        </h2>
        <div className="max-w-md">
          {otros.map((otro) => (
            <ProductoPanel key={otro.slug} producto={otro} seccion="comedores" />
          ))}
        </div>
      </section>
    </>
  );
}
