import { createFileRoute, redirect } from "@tanstack/react-router";
import { neuesZiel } from "../lib/alte-pfade";

// Alte Adresse: leitet dauerhaft auf die neue Projektseite weiter.
export const Route = createFileRoute("/taunusstrasse-2")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: neuesZiel("/taunusstrasse-2", location.searchStr, location.hash),
      replace: true,
      statusCode: 301,
    });
  },
});
