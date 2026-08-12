import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "North Pole Pen Pals",
    short_name: "Pen Pals",
    description: "A friendly pen-pal experience for kids with letters, games, and certificates.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fff8e7",
    theme_color: "#064e3b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
