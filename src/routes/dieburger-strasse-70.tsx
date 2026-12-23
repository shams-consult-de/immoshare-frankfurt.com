import { createFileRoute, redirect } from "@tanstack/react-router";
import { neuesZiel } from "../lib/alte-pfade";

// Alte Adresse: leitet dauerhaft auf die neue Projektseite weiter.
export const Route = createFileRoute("/dieburger-strasse-70")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: neuesZiel("/dieburger-strasse-70", location.searchStr, location.hash),
      replace: true,
      statusCode: 301,
    });
  },
});
