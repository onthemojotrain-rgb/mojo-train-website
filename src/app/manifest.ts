import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mojo Train — Blues Band",
    short_name: "Mojo Train",
    description: "Blues band from Málaga, Spain.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a121b",
    theme_color: "#0a121b",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
