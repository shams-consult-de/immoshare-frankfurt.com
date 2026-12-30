import { useEffect } from "react";
import koerper from "./koerper.html?raw";

// Reihenfolge ist wichtig: Geometrie, Modell, Darstellung, Seite, Formular.
const SKRIPTE = ["geo.js", "modell.js?v=5", "viewer.js?v=4", "seite.js?v=4", "bewerbung.js?v=2"].map((s) => `/haus-v4/${s}`).concat("/haus-v4/film.js?v=5").concat("/haus-v4/expose.js").concat("/teilen/teilen1.js");

declare global {
  interface Window {
    __hausGeladen?: boolean;
  }
}

export default function Haus() {
  useEffect(() => {
    if (window.__hausGeladen) return;
    window.__hausGeladen = true;
    for (const s of SKRIPTE) {
      const el = document.createElement("script");
      el.src = s;
      el.async = false;
      document.body.appendChild(el);
    }
  }, []);
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: koerper }} />;
}
