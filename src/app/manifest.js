export default function manifest() {
  return {
    name: "Seqxio",
    short_name: "Seqxio",
    description: "Monitor and manage waste collection operations in real-time.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    background_color: "#f7f7f7",
    theme_color: "#155234",
    icons: [
      { src: "/meta/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/meta/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/meta/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
