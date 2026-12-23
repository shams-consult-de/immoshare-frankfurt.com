import { createFileRoute } from "@tanstack/react-router";
import Haus from "../site/Haus";

const TITEL = "Taunusstraße 2, Rödermark: Sieben Wohnungen | ImmoShare";
const TEXT =
  "Sieben Mietwohnungen in Rödermark-Ober-Roden, wenige Schritte zur S-Bahn. Haus in 3D ansehen, Wohnungen von innen erleben und online bewerben. Fertigstellung geplant Mitte 2027.";

export const Route = createFileRoute("/taunusstrasse-2")({
  head: () => ({
    meta: [
      { title: TITEL },
      { name: "description", content: TEXT },
      { property: "og:title", content: TITEL },
      { property: "og:description", content: TEXT },
      { property: "og:url", content: "https://immoshare-frankfurt.com/taunusstrasse-2" },
      { property: "og:image", content: "https://immoshare-frankfurt.com/haus-v1/bilder/haus_hof.jpg" },
      { name: "twitter:image", content: "https://immoshare-frankfurt.com/haus-v1/bilder/haus_hof.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://immoshare-frankfurt.com/taunusstrasse-2" }],
  }),
  component: Haus,
});
