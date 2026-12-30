import { createFileRoute } from "@tanstack/react-router";
import Dieburger from "../site/Dieburger";

const TITEL = "Dieburger Straße, Rödermark: Neun Wohnungen | ImmoShare";
const TEXT =
  "Neun neue Mietwohnungen in Rödermark, nahe der S-Bahn-Station Ober-Roden. Beide Häuser in 3D ansehen, Wohnungen von innen erleben und unverbindlich Interesse anmelden. Fertigstellung geplant 2028.";

export const Route = createFileRoute("/dieburger-strasse")({
  head: () => ({
    meta: [
      { title: TITEL },
      { name: "description", content: TEXT },
      { property: "og:title", content: TITEL },
      { property: "og:description", content: TEXT },
      { property: "og:url", content: "https://immoshare-frankfurt.com/dieburger-strasse" },
      { property: "og:image", content: "https://immoshare-frankfurt.com/dieburger-v1/bilder/strasse.jpg?v=3" },
      { name: "twitter:image", content: "https://immoshare-frankfurt.com/dieburger-v1/bilder/strasse.jpg?v=3" },
    ],
    links: [{ rel: "canonical", href: "https://immoshare-frankfurt.com/dieburger-strasse" }],
  }),
  component: Dieburger,
});
