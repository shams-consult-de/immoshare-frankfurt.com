import { createFileRoute, redirect } from "@tanstack/react-router";

// Static hosts serve the directory index; preview/SSR needs this equivalent entry.
export const Route = createFileRoute("/app/dieburger")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: `/app/dieburger/index.html${location.searchStr}${location.hash ? `#${location.hash}` : ""}`,
      statusCode: 302,
    });
  },
});
