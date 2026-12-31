import type { Metadata } from "next";
import { ArmaTuNube } from "@/components/arma-tu-nube";
import { CotizarLink } from "@/components/cotizar-link";
import { Horario } from "@/components/horario";
import { JsonLd } from "@/components/json-ld";
import { SalaPanel } from "@/components/sala-panel";
import { site, ubicacion } from "@/config/site";
import { getSala } from "@/data/salas";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const tienda = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: site.legalName,
  url: site.url,
  description: site.description,
  image: `${site.url}/opengraph-image.jpg`,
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
      <ArmaTuNube>
        <h1 className="text-[2rem] sm:text-5xl">Salas para quedarse un rato</h1>
        <p className="mt-4 max-w-md text-lg text-white/80">
          Empieza por la Nube: elige el tono y decide si le sumas un módulo.
        </p>
      </ArmaTuNube>

      <section aria-labelledby="mas-salas">
        <h2 id="mas-salas" className="wrap py-14 text-3xl sm:py-20 sm:text-4xl">
          Tres más, con otro carácter
        </h2>
        <div className="grid md:grid-cols-2">
          <SalaPanel sala={getSala("tokio")!} ancho />
          <SalaPanel sala={getSala("cielo")!} />
          <SalaPanel sala={getSala("cubo")!} />
        </div>
      </section>

      <section className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl sm:text-4xl">Siéntate antes de decidir</h2>
          <p className="mt-5 max-w-md text-lg text-ink-soft">
            Visita el showroom, compara los modelos y resuelve tus dudas de tonos y medidas. Al
            cotizar te confirmamos precio y fecha de entrega.
          </p>
        </div>
        <div>
          <Horario />
          {ubicacion && <p className="mt-6 text-lg">{ubicacion}</p>}
          <CotizarLink
            mensaje="Hola, quiero visitar el showroom de Casavi."
            className="mt-8 bg-ink text-white hover:bg-brick"
          />
        </div>
      </section>
    </>
  );
}
