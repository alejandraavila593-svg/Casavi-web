import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { comedores } from "@/data/comedores";
import { salas } from "@/data/salas";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/salas",
    ...salas.map(({ slug }) => `/salas/${slug}`),
    "/comedores",
    ...comedores.map(({ slug }) => `/comedores/${slug}`),
    "/asesor",
    "/contacto",
  ].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
