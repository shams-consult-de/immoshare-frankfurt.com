import { describe, expect, it } from "vitest";

import { neuesZiel } from "@/lib/alte-pfade";

describe("Alte Projektadressen", () => {
  it("leitet /dieburger-strasse-70 auf /die-70 um", () => {
    expect(neuesZiel("/dieburger-strasse-70")).toBe("/die-70");
  });
  it("leitet /taunusstrasse-2 auf /taunus-2 um", () => {
    expect(neuesZiel("/taunusstrasse-2")).toBe("/taunus-2");
  });
  it("behält Query-String und Sprungmarke", () => {
    expect(neuesZiel("/dieburger-strasse-70", "?einbetten=1", "grundrisse")).toBe(
      "/die-70?einbetten=1#grundrisse",
    );
  });
});
