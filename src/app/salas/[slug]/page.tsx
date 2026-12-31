import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArmaTuNube } from "@/components/arma-tu-nube";
import { CotizarLink } from "@/components/cotizar-link";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/config/site";
import { getSala, salas, textoPrecio, type Sala } from "@/data/salas";

export const dynamicParams = false;

export function generateStaticParams() {
  return salas.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/salas/[slug]">): Promise<Metadata> {
  const sala = getSala((await params).slug);
  if (!sala) return {};
  const title = `Sala ${sala.nombre}`;
  const description = `${sala.resumen} ${textoPrecio(sala)}. Cotiza la sala ${sala.nombre} en Casavi Muebles.`;
  const images = [
    { url: sala.imagen.src, width: sala.imagen.width, height: sala.imagen.height, alt: sala.alt },
  ];
  return {
    title,
    description,
    alternates: { canonical: `/salas/${sala.slug}` },
    openGraph: { type: "website", locale: "es_MX", siteName: site.legalName, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function datosEstructurados(sala: Sala) {
  const url = `${site.url}/salas/${sala.slug}`;
  const migas = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Salas", item: `${site.url}/salas` },
      { "@type": "ListItem", position: 2, name: `Sala ${sala.nombre}`, item: url },
    ],
  };
  // Google exige un precio para los productos, así que los que se cotizan solo llevan migas.
  const producto = sala.precioDesde && {
    "@type": "Product",
    name: `Sala ${sala.nombre}`,
    description: sala.descripcion,
    image: `${site.url}${sala.imagen.src}`,
    brand: { "@type": "Brand", name: site.name },
    offers: { "@type": "AggregateOffer", url, priceCurrency: "MXN", lowPrice: sala.precioDesde },
  };
  return { "@context": "https://schema.org", "@graph": producto ? [migas, producto] : [migas] };
}

export default async function SalaPage({ params }: PageProps<"/salas/[slug]">) {
  const sala = getSala((await params).slug);
  if (!sala) notFound();
  const otras = salas.filter(({ slug }) => slug !== sala.slug);

  return (
    <>
      <JsonLd data={datosEstructurados(sala)} />
      {sala.slug === "nube" ? (
        <ArmaTuNube>
          <h1 className="text-4xl sm:text-6xl">Sala Nube</h1>
          <p className="mt-4 max-w-md text-lg text-white/80">{sala.resumen}</p>
        </ArmaTuNube>
      ) : (
        <section className={sala.panel}>
          <div className="relative aspect-16/10 w-full overflow-hidden lg:aspect-auto lg:h-[calc(100svh-18rem)] lg:min-h-[28rem]">
            <Image
              src={sala.imagen}
              alt={sala.alt}
              fill
              sizes="100vw"
              preload
              fetchPriority="high"
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <div className="wrap flex flex-col gap-6 py-9 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-4xl sm:text-6xl">Sala {sala.nombre}</h1>
              <p className="mt-3 text-lg">{sala.resumen}</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="text-lg font-semibold">{textoPrecio(sala)}</p>
              <CotizarLink
                mensaje={`Hola, quiero cotizar la sala ${sala.nombre}.`}
                className="bg-ink text-white hover:bg-white hover:text-ink"
              />
            </div>
          </div>
        </section>
      )}

      <section className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <p className="max-w-lg text-xl leading-relaxed sm:text-2xl">{sala.descripcion}</p>
        <dl className="divide-y divide-ink/15 border-y border-ink/15">
          {[...sala.detalles, { etiqueta: "Precio", valor: textoPrecio(sala) }].map((d) => (
            <div key={d.etiqueta} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4">
              <dt className="text-ink-soft">{d.etiqueta}</dt>
              <dd className="font-semibold">{d.valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav aria-label="Otras salas" className="grid sm:grid-cols-3">
        {otras.map((otra) => (
          <Link key={otra.slug} href={`/salas/${otra.slug}`} className={`group ${otra.panel}`}>
            <Image
              src={otra.imagen}
              alt=""
              sizes="(min-width: 640px) 33vw, 100vw"
              className="aspect-16/10 w-full object-cover"
            />
            <span className="block p-6 font-display text-2xl font-medium underline-offset-8 group-hover:underline">
              {otra.nombre}
            </span>
          </Link>
        ))}
      </nav>
    </>
  );
}
