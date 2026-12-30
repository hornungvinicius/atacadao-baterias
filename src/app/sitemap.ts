import type { MetadataRoute } from "next";
import { URL_SITE } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacidade", "/cookies", "/termos"].map((p) => ({ url: `${URL_SITE}${p}`, priority: p ? 0.3 : 1 }));
}
