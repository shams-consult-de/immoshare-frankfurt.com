import { useEffect } from "react";
import start from "./start.html?raw";

export default function Start() {
  useEffect(() => {
    // Kurzfilm zur Bedienung; das Skript startet nur einmal je Seitenaufruf.
    const el = document.createElement("script");
    el.src = "/haus-v2/film.js";
    document.body.appendChild(el);
  }, []);
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: start }} />;
}
