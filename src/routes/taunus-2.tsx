import { createFileRoute } from "@tanstack/react-router";
import Haus from "../site/Haus";

const TITEL = "Projekt Taunus 2, Rödermark: Sieben Wohnungen | ImmoShare";
const TEXT =
  "Sieben Mietwohnungen in Rödermark, nahe der S-Bahn-Station Ober-Roden. Haus in 3D ansehen, Wohnungen von innen erleben und unverbindlich Interesse anmelden. Fertigstellung geplant Mitte 2027.";

export const Route = createFileRoute("/taunus-2")({
  head: () => ({
    meta: [
      { title: TITEL },
      { name: "description", content: TEXT },
      { property: "og:title", content: TITEL },
      { property: "og:description", content: TEXT },
      { property: "og:url", content: "https://immoshare-frankfurt.com/taunus-2" },
      { property: "og:image", content: "https://immoshare-frankfurt.com/haus-v4/bilder/haus_hof.jpg?v=3" },
      { name: "twitter:image", content: "https://immoshare-frankfurt.com/haus-v4/bilder/haus_hof.jpg?v=3" },
    ],
    links: [{ rel: "canonical", href: "https://immoshare-frankfurt.com/taunus-2" }],
  }),
  component: Haus,
});
