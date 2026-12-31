/** Datos del negocio. El contacto se configura con variables de entorno (ver .env.example). */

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
    "Salas Nube, Tokio, Cielo y Cubo desde $11,000. Elige tu color directo de catálogo, con entrega a domicilio. Casavi Muebles.",
  whatsapp: normalizeWhatsapp(process.env.NEXT_PUBLIC_WHATSAPP),
  instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM)?.replace(/^@/, ""),
  direccion: clean(process.env.NEXT_PUBLIC_DIRECCION),
  ciudad: clean(process.env.NEXT_PUBLIC_CIUDAD),
  estado: clean(process.env.NEXT_PUBLIC_ESTADO),
} as const;

export const ubicacion =
  [site.direccion, site.ciudad, site.estado].filter(Boolean).join(", ") || undefined;

/** Enlace de WhatsApp con el mensaje escrito; undefined si aún no hay número. */
export function whatsappUrl(message: string) {
  if (!site.whatsapp) return undefined;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
