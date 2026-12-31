import type { MetadataRoute } from "next";

import { SITE_INFO } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    short_name: SITE_INFO.name,
    name: SITE_INFO.name,
    description: SITE_INFO.description,
    icons: [
      {
        src: "/logo.jpg",
        type: "image/jpeg",
        sizes: "any",
        purpose: "any",
      },
      {
        src: "/logo.jpg",
        type: "image/png",
        sizes: "192x192",
        purpose: "any",
      },
      {
        src: "/logo.jpg",
        type: "image/png",
        sizes: "512x512",
        purpose: "any",
      },
      {
        src: "/logo.jpg",
        type: "image/png",
        sizes: "512x512",
        purpose: "maskable",
      },
    ],
    id: "/?utm_source=pwa",
    start_url: "/?utm_source=pwa",
    display: "standalone",
    scope: "/",
    screenshots: [
      {
        src: "/logo.jpg",
        type: "image/jpeg",
        sizes: "440x956",
        form_factor: "narrow",
      },
      {
        src: "/logo.jpg",
        type: "image/jpeg",
        sizes: "440x956",
        form_factor: "narrow",
      },
      {
        src: "/logo.jpg",
        type: "image/jpeg",
        sizes: "1920x1080",
        form_factor: "wide",
      },
      {
        src: "/logo.jpg",
        type: "image/jpeg",
        sizes: "1920x1080",
        form_factor: "wide",
      },
    ],
  };
}

export const dynamic = "force-static";
