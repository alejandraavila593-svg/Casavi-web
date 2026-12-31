import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GaleriaSala } from "@/components/galeria-sala";
import { JsonLd } from "@/components/json-ld";
import { Medidas } from "@/components/medidas";
import { SalaPanel } from "@/components/sala-panel";
import { site } from "@/config/site";
import { fotosPorColor, getSala, salas, textoPrecio, type Sala } from "@/data/salas";

export const dynamicParams = false;

export function generateStaticParams() {
  return salas.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/salas/[slug]">): Promise<Metadata> {
  const sala = getSala((await params).slug);
  if (!sala) return {};
  const title = `Sala ${sala.nombre}`;
  const description = `${sala.resumen} ${textoPrecio(sala)}. Colores de catálogo y entrega a domicilio.`;
  const [{ src, alt }] = sala.fotos;
  const images = [{ url: src.src, width: src.width, height: src.height, alt }];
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
  const producto = {
    "@type": "Product",
    name: `Sala ${sala.nombre}`,
    description: sala.descripcion,
    image: sala.fotos.map(({ src }) => `${site.url}${src.src}`),
    brand: { "@type": "Brand", name: site.name },
    offers: { "@type": "Offer", url, priceCurrency: "MXN", price: sala.precio },
  };
  return { "@context": "https://schema.org", "@graph": [migas, producto] };
}

export default async function SalaPage({ params }: PageProps<"/salas/[slug]">) {
  const sala = getSala((await params).slug);
  if (!sala) notFound();
  const otras = salas.filter(({ slug }) => slug !== sala.slug);
  const detalles = [
    { etiqueta: "Configuración", valor: sala.configuracion },
    { etiqueta: "Colores", valor: "Directo de catálogo" },
    { etiqueta: "Entrega", valor: "A domicilio" },
    { etiqueta: "Precio", valor: textoPrecio(sala) },
  ];

  return (
    <>
      <JsonLd data={datosEstructurados(sala)} />
      <GaleriaSala sala={sala} fotos={fotosPorColor(sala)} precio={textoPrecio(sala)} />

      <section className="bg-stone">
        <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <p className="max-w-lg text-xl leading-relaxed sm:text-2xl">{sala.descripcion}</p>
          <dl className="divide-y divide-ink/20 border-y border-ink/20">
            {detalles.map(({ etiqueta, valor }) => (
              <div key={etiqueta} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4">
                <dt>{etiqueta}</dt>
                <dd className="font-semibold">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Medidas sala={sala} />

      <section aria-labelledby="otras" className="wrap pb-14 sm:pb-20">
        <h2 id="otras" className="mb-8 text-3xl sm:text-4xl">
          Compara con las demás
        </h2>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-3">
          {otras.map((otra) => (
            <SalaPanel key={otra.slug} sala={otra} />
          ))}
        </div>
      </section>
    </>
  );
}
