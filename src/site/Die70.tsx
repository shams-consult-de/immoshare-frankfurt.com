import { useEffect } from "react";
import koerper from "./die-70.html?raw";

// Reihenfolge ist wichtig: Geometrie, Modell, Darstellung, Seite, Formular.
const SKRIPTE = ["geo.js", "modell.js", "viewer.js", "seite.js", "bewerbung.js"].map((s) => `/die-70-v1/${s}`).concat("/die-70-v1/film2.js").concat("/teilen/teilen1.js");

declare global {
  interface Window {
    __die70Geladen?: boolean;
  }
}

export default function Die70() {
  useEffect(() => {
    if (window.__die70Geladen) return;
    window.__die70Geladen = true;
    for (const s of SKRIPTE) {
      const el = document.createElement("script");
      el.src = s;
      el.async = false;
      document.body.appendChild(el);
    }
  }, []);
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: koerper }} />;
}
