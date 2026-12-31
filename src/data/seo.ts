import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { site } from "@/config/site";

type Foto = { src: StaticImageData; alt: string };

/** Metadatos de la página de un producto, con su foto al compartir. */
export function metadataProducto({
  title,
  description,
  path,
  foto,
}: {
  title: string;
  description: string;
  path: string;
  foto: Foto;
}): Metadata {
  const { src, alt } = foto;
  const images = [{ url: src.src, width: src.width, height: src.height, alt }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "es_MX", siteName: site.legalName, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** Producto y migas de pan para Google. */
export function datosProducto({
  nombre,
  producto,
  seccion,
}: {
  nombre: string;
  producto: { slug: string; descripcion: string; precio: number; fotos: Foto[] };
  seccion: { nombre: string; path: string };
}) {
  const url = `${site.url}${seccion.path}/${producto.slug}`;
  const migas = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: seccion.nombre, item: `${site.url}${seccion.path}` },
      { "@type": "ListItem", position: 2, name: nombre, item: url },
    ],
  };
  const ficha = {
    "@type": "Product",
    name: nombre,
    description: producto.descripcion,
    image: producto.fotos.map(({ src }) => `${site.url}${src.src}`),
    brand: { "@type": "Brand", name: site.name },
    offers: { "@type": "Offer", url, priceCurrency: "MXN", price: producto.precio },
  };
  return { "@context": "https://schema.org", "@graph": [migas, ficha] };
}
