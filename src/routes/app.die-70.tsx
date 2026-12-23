import { createFileRoute, redirect } from "@tanstack/react-router";

// Static hosts serve the directory index; preview/SSR needs this equivalent entry.
export const Route = createFileRoute("/app/die-70")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: `/app/die-70/index.html${location.searchStr}${location.hash ? `#${location.hash}` : ""}`,
      statusCode: 302,
    });
  },
});
