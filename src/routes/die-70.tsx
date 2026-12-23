import { createFileRoute, redirect } from "@tanstack/react-router";
import { neuesZiel } from "../lib/alte-pfade";

// Früherer Kurzname: leitet dauerhaft auf die Projektseite weiter.
export const Route = createFileRoute("/die-70")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: neuesZiel("/die-70", location.searchStr, location.hash),
      replace: true,
      statusCode: 301,
    });
  },
});
