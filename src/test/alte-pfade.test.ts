import { describe, expect, it } from "vitest";

import { neuesZiel } from "@/lib/alte-pfade";

describe("Alte Projektadressen", () => {
  it("leitet /dieburger-strasse-70 auf /dieburger-strasse um", () => {
    expect(neuesZiel("/dieburger-strasse-70")).toBe("/dieburger-strasse");
  });
  it("leitet /die-70 auf /dieburger-strasse um", () => {
    expect(neuesZiel("/die-70", "?einbetten=1")).toBe("/dieburger-strasse?einbetten=1");
  });
  it("leitet /taunusstrasse-2 auf /taunus-2 um", () => {
    expect(neuesZiel("/taunusstrasse-2")).toBe("/taunus-2");
  });
  it("behält Query-String und Sprungmarke", () => {
    expect(neuesZiel("/dieburger-strasse-70", "?einbetten=1", "grundrisse")).toBe(
      "/dieburger-strasse?einbetten=1#grundrisse",
    );
  });
});
