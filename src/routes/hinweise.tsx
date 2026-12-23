import { createFileRoute } from "@tanstack/react-router";
import Rechtsseite from "../site/Rechtsseite";
import html from "../site/hinweise.html?raw";

export const Route = createFileRoute("/hinweise")({
  head: () => ({
    meta: [
      { title: "Rechtliche Hinweise | ImmoShare Frankfurt" },
      { name: "description", content: "Rechtliche Hinweise der Webseite ImmoShare Frankfurt." },
    ],
    links: [{ rel: "canonical", href: "https://immoshare-frankfurt.com/hinweise" }],
  }),
  component: () => <Rechtsseite titel="Rechtliche Hinweise" html={html} />,
});
