import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type CSSProperties, type ReactNode } from "react";

import { reportLovableError } from "../lib/lovable-error-reporting";

const rahmen: CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
  textAlign: "center",
};
const knopf: CSSProperties = {
  display: "inline-block",
  margin: "24px 6px 0",
  padding: "10px 18px",
  border: "1px solid currentColor",
  borderRadius: 8,
  background: "none",
  color: "inherit",
  font: "inherit",
  textDecoration: "none",
  cursor: "pointer",
};

function NotFoundComponent() {
  return (
    <div style={rahmen}>
      <div style={{ maxWidth: 440 }}>
        <h1 style={{ fontSize: 64, margin: 0 }}>404</h1>
        <h2 style={{ fontSize: 20, margin: "16px 0 8px" }}>Seite nicht gefunden</h2>
        <p style={{ margin: 0 }}>Diese Seite gibt es nicht oder sie wurde verschoben.</p>
        <a href="/" style={knopf}>
          Zur Startseite
        </a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div style={rahmen}>
      <div style={{ maxWidth: 440 }}>
        <h1 style={{ fontSize: 22, margin: "0 0 8px" }}>Die Seite konnte nicht geladen werden</h1>
        <p style={{ margin: 0 }}>
          Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder gehen Sie zur
          Startseite.
        </p>
        <button
          type="button"
          style={knopf}
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Erneut versuchen
        </button>
        <a href="/" style={knopf}>
          Zur Startseite
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route sets its own head(). Never add og:image or twitter:image here:
    // every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "robots", content: "index, follow" },
      { name: "format-detection", content: "telephone=no" },
      { title: "ImmoShare Frankfurt" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: "/haus-v3/stil.css" },
      { rel: "icon", href: "/haus-v3/bilder/zeichen.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
