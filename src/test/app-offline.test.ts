import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it, vi } from "vitest";

const app = readFileSync("public/app/die-70/app.js", "utf8");
const registration = app.slice(
  app.indexOf("if('serviceWorker'in navigator)"),
  app.lastIndexOf("})()"),
);

async function checkRegistration(hostname: string, search = "", embedded = false) {
  const unregister = vi.fn();
  const unrelated = vi.fn();
  const register = vi.fn().mockResolvedValue({});
  const window = { self: {}, top: {} };
  if (!embedded) window.top = window.self;
  runInNewContext(registration, {
    location: { protocol: "https:", hostname, search },
    window,
    navigator: {
      serviceWorker: {
        register,
        getRegistrations: async () => [
          { active: { scriptURL: `https://${hostname}/app/sw.js` }, unregister },
          { active: { scriptURL: `https://${hostname}/messaging-sw.js` }, unregister: unrelated },
        ],
      },
    },
    URL,
    URLSearchParams,
  });
  await Promise.resolve();
  await Promise.resolve();
  return { register, unregister, unrelated };
}

describe("Existing app offline registration", () => {
  it("keeps the installed app identity, with the new launch path and scope", () => {
    const manifest = JSON.parse(readFileSync("public/app/die-70/manifest.webmanifest", "utf8"));
    expect(manifest.id).toBe("/app/dieburger");
    expect(manifest.start_url).toBe("/app/die-70");
    expect(manifest.scope).toBe("/app/die-70");
  });
  it("keeps offline support on the production domain", async () => {
    const result = await checkRegistration("immoshare-frankfurt.com");
    expect(result.register).toHaveBeenCalledWith("/app/sw.js", { scope: "/app/" });
    expect(result.unregister).not.toHaveBeenCalled();
  });
  it.each(["localhost", "id-preview-10--example.lovable.app", "id-preview--example.lovable.app"])(
    "does not install an offline worker on %s and removes only its own stale worker",
    async (host) => {
      const result = await checkRegistration(host);
      expect(result.register).not.toHaveBeenCalled();
      expect(result.unregister).toHaveBeenCalledOnce();
      expect(result.unrelated).not.toHaveBeenCalled();
    },
  );
  it("honours the offline kill switch", async () => {
    const result = await checkRegistration("immoshare-frankfurt.com", "?sw=off");
    expect(result.register).not.toHaveBeenCalled();
    expect(result.unregister).toHaveBeenCalledOnce();
  });
  it("does not register inside an embedded preview", async () => {
    const result = await checkRegistration("immoshare-frankfurt.com", "", true);
    expect(result.register).not.toHaveBeenCalled();
    expect(result.unregister).toHaveBeenCalledOnce();
  });
});
