import { createFileRoute } from "@tanstack/react-router";
import start from "../site/start.html?raw";

const TITEL = "ImmoShare Frankfurt | Ein Haus für alle";
const TEXT =
  "Mietwohnungen in Rödermark: Taunusstraße 2 mit sieben Wohnungen, Dieburger Straße 70 als Neubau in Vorbereitung. In 3D ansehen und online bewerben.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITEL },
      { name: "description", content: TEXT },
      { property: "og:title", content: TITEL },
      { property: "og:description", content: TEXT },
      { property: "og:url", content: "https://immoshare-frankfurt.com/" },
      { property: "og:image", content: "https://immoshare-frankfurt.com/haus-v1/bilder/haus_hof.jpg" },
      { name: "twitter:image", content: "https://immoshare-frankfurt.com/haus-v1/bilder/haus_hof.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://immoshare-frankfurt.com/" }],
  }),
  component: () => <div dangerouslySetInnerHTML={{ __html: start }} />,
});
