import type { MetadataRoute } from "next";
import { site, withBase } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Fairbanks",
    description: site.tagline,
    start_url: withBase("/"),
    display: "browser",
    background_color: "#faf7f2",
    theme_color: "#3d182e",
    lang: "pt-BR",
    icons: [
      { src: withBase("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: withBase("/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
