import { useEffect } from "react";
import start from "./start.html?raw";

export default function Start() {
  useEffect(() => {
    // Kurzfilm zur Bedienung; das Skript startet nur einmal je Seitenaufruf.
    for (const s of ["/haus-v4/film.js?v=2", "/teilen/teilen1.js"]) {
      const el = document.createElement("script");
      el.src = s;
      el.async = false;
      document.body.appendChild(el);
    }
  }, []);
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: start }} />;
}
