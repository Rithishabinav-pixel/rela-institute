export default function manifest() {
  return {
    name: "Rela Hospital",
    short_name: "Rela Hospital",
    description: "Rela Institute is the best multispecialty hospital in Chennai.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#F47502",
    icons: [
      {
        src: "/android-web-app-manifest-icon-small.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/android-web-app-manifest-icon-large.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
