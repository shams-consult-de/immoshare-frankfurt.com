import { useEffect } from "react";
import koerper from "./dieburger.html?raw";

// Reihenfolge ist wichtig: Geometrie, Modell, Darstellung, Seite, Formular.
const SKRIPTE = ["geo.js", "modell.js?v=6", "viewer.js?v=4", "seite.js?v=4", "bewerbung.js?v=3"].map((s) => `/dieburger-v1/${s}`).concat("/dieburger-v1/film2.js?v=5").concat("/haus-v4/expose.js").concat("/teilen/teilen1.js");

declare global {
  interface Window {
    __dieburgerGeladen?: boolean;
  }
}

export default function Dieburger() {
  useEffect(() => {
    if (window.__dieburgerGeladen) return;
    window.__dieburgerGeladen = true;
    for (const s of SKRIPTE) {
      const el = document.createElement("script");
      el.src = s;
      el.async = false;
      document.body.appendChild(el);
    }
  }, []);
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: koerper }} />;
}
