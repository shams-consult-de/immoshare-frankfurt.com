import { createFileRoute } from "@tanstack/react-router";
import Die70 from "../site/Die70";

const TITEL = "Die 70, Rödermark: Neun Wohnungen | ImmoShare";
const TEXT =
  "Neun neue Mietwohnungen in Rödermark, nahe der S-Bahn-Station Ober-Roden. Beide Häuser in 3D ansehen, Wohnungen von innen erleben und online bewerben. Fertigstellung geplant Winter 2027.";

export const Route = createFileRoute("/die-70")({
  head: () => ({
    meta: [
      { title: TITEL },
      { name: "description", content: TEXT },
      { property: "og:title", content: TITEL },
      { property: "og:description", content: TEXT },
      { property: "og:url", content: "https://immoshare-frankfurt.com/die-70" },
      { property: "og:image", content: "https://immoshare-frankfurt.com/die-70-v1/bilder/strasse.jpg" },
      { name: "twitter:image", content: "https://immoshare-frankfurt.com/die-70-v1/bilder/strasse.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://immoshare-frankfurt.com/die-70" }],
  }),
  component: Die70,
});
