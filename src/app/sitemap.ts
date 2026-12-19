import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { projects } from "../data/projects/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
  ];
}