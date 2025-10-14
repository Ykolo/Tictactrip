import { describe, expect, it } from "vitest";
import { checkLimit, getRemaining } from "../app/api/_lib/rateLimiter";

describe("Système de limitation (rate limiter)", () => {
  it("doit autoriser un utilisateur dans la limite de 80 000 mots", () => {
    const token = "utilisateur1";
    const autorise = checkLimit(token, 1000);
    expect(autorise).toBe(true);
    expect(getRemaining(token)).toBe(79000);
  });

  it("doit refuser les requêtes dépassant la limite de 80 000 mots", () => {
    const token = "utilisateur2";
    checkLimit(token, 80_000);
    const resultat = checkLimit(token, 1);
    expect(resultat).toBe(false);
  });

  it("doit remettre à zéro le compteur après 24 heures", () => {
    const token = "reset";
    checkLimit(token, 79_999);

    const vraiNow = Date.now;
    const fakeNow = vraiNow() + 24 * 60 * 60 * 1000 + 10;

    (globalThis.Date as unknown as { now: () => number }).now = () => fakeNow;

    const resultat = checkLimit(token, 100);
    expect(resultat).toBe(true);

    (globalThis.Date as unknown as { now: () => number }).now = vraiNow;
  });
});
