import type { MetadataRoute } from "next";

import { SITE_INFO } from "@/config/site";
import { withBasePath } from "@/utils/asset";

export default function manifest(): MetadataRoute.Manifest {
  return {
    short_name: SITE_INFO.name,
    name: SITE_INFO.name,
    description: SITE_INFO.description,
    icons: [
      {
        src: withBasePath("/logo.jpg"),
        type: "image/jpeg",
        sizes: "any",
        purpose: "any",
      },
      {
        src: withBasePath("/logo.jpg"),
        type: "image/png",
        sizes: "192x192",
        purpose: "any",
      },
      {
        src: withBasePath("/logo.jpg"),
        type: "image/png",
        sizes: "512x512",
        purpose: "any",
      },
      {
        src: withBasePath("/logo.jpg"),
        type: "image/png",
        sizes: "512x512",
        purpose: "maskable",
      },
    ],
    id: `${withBasePath("/")}?utm_source=pwa`,
    start_url: `${withBasePath("/")}?utm_source=pwa`,
    display: "standalone",
    scope: withBasePath("/"),
    screenshots: [
      {
        src: withBasePath("/logo.jpg"),
        type: "image/jpeg",
        sizes: "440x956",
        form_factor: "narrow",
      },
      {
        src: withBasePath("/logo.jpg"),
        type: "image/jpeg",
        sizes: "440x956",
        form_factor: "narrow",
      },
      {
        src: withBasePath("/logo.jpg"),
        type: "image/jpeg",
        sizes: "1920x1080",
        form_factor: "wide",
      },
      {
        src: withBasePath("/logo.jpg"),
        type: "image/jpeg",
        sizes: "1920x1080",
        form_factor: "wide",
      },
    ],
  };
}

export const dynamic = "force-static";
