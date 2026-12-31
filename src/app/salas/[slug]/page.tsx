import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalculadoraPagos } from "@/components/calculadora-pagos";
import { Detalles } from "@/components/detalles";
import { GaleriaSala } from "@/components/galeria-sala";
import { JsonLd } from "@/components/json-ld";
import { Medidas } from "@/components/medidas";
import { ProductoPanel } from "@/components/producto-panel";
import { textoPrecio } from "@/data/precio";
import { fotosPorColor, getSala, salas } from "@/data/salas";
import { datosProducto, metadataProducto } from "@/data/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return salas.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/salas/[slug]">): Promise<Metadata> {
  const sala = getSala((await params).slug);
  if (!sala) return {};
  return metadataProducto({
    title: `Sala ${sala.nombre}`,
    description: `${sala.resumen} ${textoPrecio(sala)}. Colores de catálogo y entrega a domicilio.`,
    path: `/salas/${sala.slug}`,
    foto: sala.fotos[0],
  });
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
      <JsonLd
        data={datosProducto({
          nombre: `Sala ${sala.nombre}`,
          producto: sala,
          seccion: { nombre: "Salas", path: "/salas" },
        })}
      />
      <GaleriaSala sala={sala} fotos={fotosPorColor(sala)} precio={textoPrecio(sala)} />

      <CalculadoraPagos producto={`la sala ${sala.nombre}`} precio={sala.precio} />

      <section className="bg-stone">
        <div data-aparece="seccion" className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <p className="max-w-lg text-xl leading-relaxed sm:text-2xl">{sala.descripcion}</p>
          <Detalles datos={detalles} />
        </div>
      </section>

      <Medidas
        producto={`la sala ${sala.nombre}`}
        medidas={sala.medidas}
        pendiente={`Escríbenos y te pasamos el largo, el fondo y el alto de la sala ${sala.nombre}.`}
        consejos={[
          "El largo de la pared y el fondo que puedes ocupar.",
          "El espacio libre para pasar alrededor de la sala.",
          "Puertas, pasillos y escaleras por donde va a entrar.",
        ]}
      />

      <section aria-labelledby="otras" className="wrap pb-14 sm:pb-20">
        <h2 data-aparece="seccion" id="otras" className="mb-8 text-3xl sm:text-4xl">
          Compara con las demás
        </h2>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-3">
          {otras.map((otra) => (
            <ProductoPanel key={otra.slug} producto={otra} seccion="salas" />
          ))}
        </div>
      </section>
    </>
  );
}
