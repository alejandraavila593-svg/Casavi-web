/** Datos del negocio. Las variables de entorno (ver .env.example) tienen prioridad sobre estos valores. */

function clean(value: string | undefined) {
  return value?.trim() || undefined;
}

function normalizeWhatsapp(value: string | undefined) {
  const digits = value?.replace(/\D/g, "") ?? "";
  if (digits.length < 10) return undefined;
  return digits.length === 10 ? `52${digits}` : digits;
}

function resolveUrl() {
  const custom = clean(process.env.NEXT_PUBLIC_SITE_URL);
  if (custom) {
    return (/^https?:\/\//.test(custom) ? custom : `https://${custom}`).replace(/\/+$/, "");
  }
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

export const site = {
  name: "Casavi",
  legalName: "Casavi Muebles",
  /** Solo para uso en el servidor (metadatos, sitemap, JSON-LD). */
  url: resolveUrl(),
  description:
    "Salas desde $11,000 y comedores de madera con 6 sillas desde $19,800. Elige tu color directo de catálogo, con entrega a domicilio. Casavi Muebles.",
  whatsapp: normalizeWhatsapp(clean(process.env.NEXT_PUBLIC_WHATSAPP) ?? "3347893056"),
  instagram: (clean(process.env.NEXT_PUBLIC_INSTAGRAM) ?? "casavimueblesgdl").replace(/^@/, ""),
  direccion: clean(process.env.NEXT_PUBLIC_DIRECCION),
  ciudad: clean(process.env.NEXT_PUBLIC_CIUDAD),
  estado: clean(process.env.NEXT_PUBLIC_ESTADO),
} as const;

export const ubicacion =
  [site.direccion, site.ciudad, site.estado].filter(Boolean).join(", ") || undefined;

export const mensajeCatalogo = "Hola, ¿me mandas el catálogo de colores de Casavi?";

export const mensajeDireccion = "Hola, ¿me compartes la dirección del showroom de Casavi?";

/** Enlace de WhatsApp con el mensaje escrito; undefined si aún no hay número. */
export function whatsappUrl(message: string) {
  if (!site.whatsapp) return undefined;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
