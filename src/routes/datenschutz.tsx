import { createFileRoute } from "@tanstack/react-router";
import Rechtsseite from "../site/Rechtsseite";
import html from "../site/datenschutz.html?raw";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutz | ImmoShare Frankfurt" },
      { name: "description", content: "Datenschutz der Webseite ImmoShare Frankfurt." },
    ],
    links: [{ rel: "canonical", href: "https://immoshare-frankfurt.com/datenschutz" }],
  }),
  component: () => <Rechtsseite titel="Datenschutz" html={html} />,
});
