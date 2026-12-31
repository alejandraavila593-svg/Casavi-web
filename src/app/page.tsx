import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { productosAsesor } from "@/asesor/productos";
import { Asesor } from "@/components/asesor";
import { CotizarLink } from "@/components/cotizar-link";
import { Horario } from "@/components/horario";
import { JsonLd } from "@/components/json-ld";
import { ProductoPanel } from "@/components/producto-panel";
import { Testimonios } from "@/components/testimonios";
import { mensajeCatalogo, mensajeDireccion, site, ubicacion } from "@/config/site";
import { comedores } from "@/data/comedores";
import { getSala, salas } from "@/data/salas";
import { testimonios } from "@/data/testimonios";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const portada = getSala("cielo")!.fotos[0];

const tienda = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: site.legalName,
  url: site.url,
  description: site.description,
  image: `${site.url}/opengraph-image.jpg`,
  priceRange: "$11,000 - $22,000 MXN",
  openingHours: "Mo-Fr 09:00-17:00",
  ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
  ...(site.instagram && { sameAs: [`https://www.instagram.com/${site.instagram}`] }),
  ...(ubicacion && {
    address: {
      "@type": "PostalAddress",
      streetAddress: site.direccion,
      addressLocality: site.ciudad,
      addressRegion: site.estado,
      addressCountry: "MX",
    },
  }),
};

export default function Home() {
  return (
    <>
      <JsonLd data={tienda} />
      <section className="bg-stone">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-[1fr_1.7fr]">
          <div className="order-2 flex flex-col justify-end px-5 py-10 sm:px-8 lg:order-1 lg:py-14 xl:pl-14">
            <h1 className="text-5xl sm:text-6xl xl:text-7xl">Espacios que inspiran</h1>
            <p className="mt-5 max-w-sm text-lg">
              Salas y comedores para tu casa, en el color que elijas de catálogo y con entrega a domicilio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/salas" className="btn bg-walnut text-paper hover:bg-ink">
                Ver las salas
              </Link>
              <Link href="/comedores" className="btn border border-ink hover:bg-ink hover:text-paper">
                Ver los comedores
              </Link>
            </div>
            <p className="mt-6">
              <Link
                href="/asesor"
                className="font-semibold underline decoration-ink/40 underline-offset-4 transition-[text-decoration-color] duration-250 hover:decoration-ink"
              >
                ¿No sabes cuál elegir? Te ayudamos
              </Link>
            </p>
          </div>
          <div className="relative order-1 aspect-3/2 lg:order-2">
            <Image
              src={portada.src}
              alt={portada.alt}
              fill
              sizes="(min-width: 1600px) 1008px, (min-width: 1024px) 63vw, 100vw"
              preload
              fetchPriority="high"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="salas" className="wrap py-16 sm:py-24">
        <h2 data-aparece="seccion" id="salas" className="mb-10 text-4xl sm:text-5xl">
          Elige tu sala
        </h2>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {salas.map((sala) => (
            <ProductoPanel key={sala.slug} producto={sala} seccion="salas" />
          ))}
        </div>
      </section>

      <section aria-labelledby="comedores" className="wrap pb-16 sm:pb-24">
        <div data-aparece="seccion">
          <h2 id="comedores" className="text-4xl sm:text-5xl">
            Elige tu comedor
          </h2>
          <p className="mt-4 mb-10 max-w-xl text-lg text-ink-soft">
            De madera, con seis sillas incluidas y tapiz del color que tú elijas.
          </p>
        </div>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {comedores.map((comedor) => (
            <ProductoPanel key={comedor.slug} producto={comedor} seccion="comedores" />
          ))}
        </div>
      </section>

      <Asesor productos={productosAsesor} />

      <section className="bg-olive text-paper">
        <div data-aparece="seccion" className="wrap grid gap-10 py-16 sm:py-20 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-3xl sm:text-4xl">Tu color, directo de catálogo</h2>
            <p className="mt-4 max-w-md text-lg text-paper/85">
              En cada sala puedes ver los colores más pedidos. Hay más en el catálogo que te mandamos
              por WhatsApp.
            </p>
            <CotizarLink
              mensaje={mensajeCatalogo}
              texto="Pide el catálogo por WhatsApp"
              className="mt-6 bg-paper text-ink hover:bg-stone"
            />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl">Entrega a domicilio</h2>
            <p className="mt-4 max-w-md text-lg text-paper/85">
              Llevamos tus muebles hasta tu casa. Al cotizar te confirmamos la fecha de entrega en tu
              zona.
            </p>
          </div>
        </div>
      </section>

      <Testimonios testimonios={testimonios} />

      <section data-aparece="seccion" className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-4xl sm:text-5xl">Siéntate antes de decidir</h2>
          <p className="mt-5 max-w-md text-lg text-ink-soft">
            Visita el showroom, compara los modelos y resuelve tus dudas de colores y medidas.
          </p>
        </div>
        <div>
          <Horario />
          {ubicacion && <p className="mt-6 text-lg">{ubicacion}</p>}
          <CotizarLink
            {...(ubicacion
              ? { mensaje: "Hola, quiero visitar el showroom de Casavi." }
              : { mensaje: mensajeDireccion, texto: "Pide la dirección por WhatsApp" })}
            className="mt-8 bg-walnut text-paper hover:bg-ink"
          />
        </div>
      </section>
    </>
  );
}
