import { createFileRoute } from "@tanstack/react-router";
import Start from "../site/Start";

const TITEL = "ImmoShare Frankfurt | Projektentwicklung und Real Estate Investment";
const TEXT =
  "Zwei Wohnprojekte in Rödermark, nahe der S-Bahn: Dieburger Straße (Neubau, neun Wohnungen) und Projekt Taunus 2 (Umbau, sieben Wohnungen). In 3D ansehen und unverbindlich Interesse anmelden, auch für Investoren und Projektentwickler.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITEL },
      { name: "description", content: TEXT },
      { property: "og:title", content: TITEL },
      { property: "og:description", content: TEXT },
      { property: "og:url", content: "https://immoshare-frankfurt.com/" },
      { property: "og:image", content: "https://immoshare-frankfurt.com/haus-v4/bilder/haus_ecke_abend.jpg?v=2" },
      { name: "twitter:image", content: "https://immoshare-frankfurt.com/haus-v4/bilder/haus_ecke_abend.jpg?v=2" },
    ],
    links: [{ rel: "canonical", href: "https://immoshare-frankfurt.com/" }],
  }),
  component: Start,
});
