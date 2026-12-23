import { createFileRoute } from "@tanstack/react-router";
import Rechtsseite from "../site/Rechtsseite";
import html from "../site/impressum.html?raw";

export const Route = createFileRoute("/imprint")({
  head: () => ({
    meta: [
      { title: "Impressum | ImmoShare Frankfurt" },
      { name: "description", content: "Impressum der Webseite ImmoShare Frankfurt." },
    ],
    links: [{ rel: "canonical", href: "https://immoshare-frankfurt.com/imprint" }],
  }),
  component: () => <Rechtsseite titel="Impressum" html={html} />,
});
