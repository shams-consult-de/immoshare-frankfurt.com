import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/kontakt")({
  beforeLoad: () => {
    throw redirect({ href: "/#kontakt", replace: true });
  },
});
