import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { salas } from "@/data/salas";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/salas", ...salas.map(({ slug }) => `/salas/${slug}`), "/contacto"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
