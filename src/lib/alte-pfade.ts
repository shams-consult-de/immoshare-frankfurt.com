// Alte Projektadressen mit Straßennamen und ihre neuen Pfade.
export const ALTE_PFADE = {
  "/dieburger-strasse-70": "/die-70",
  "/taunusstrasse-2": "/taunus-2",
} as const;

// Ziel der Weiterleitung; Query-String (z. B. ?einbetten=1) und Sprungmarke bleiben erhalten.
export function neuesZiel(alt: keyof typeof ALTE_PFADE, searchStr = "", hash = ""): string {
  const frage = searchStr && !searchStr.startsWith("?") ? `?${searchStr}` : searchStr;
  const marke = hash && !hash.startsWith("#") ? `#${hash}` : hash;
  return `${ALTE_PFADE[alt]}${frage}${marke}`;
}
