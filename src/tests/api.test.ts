import type { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST as justifierTexte } from "../app/api/justify/route";
import { POST as creerToken } from "../app/api/token/route";

describe("API – tests d'intégration", () => {
  it("devrait créer un token et justifier un texte", async () => {
    // Creation du token
    const reqToken = new Request("http://localhost/api/token", {
      method: "POST",
      body: JSON.stringify({ email: "test@test.test" }),
    }) as unknown as NextRequest;

    const resToken = await creerToken(reqToken);
    const data = await resToken.json();
    expect(data.token).toBeDefined();

    const texte =
      "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

    const reqJustify = new Request("http://localhost/api/justify", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${data.token}`,
        "Content-Type": "text/plain",
      },
      body: texte,
    }) as unknown as NextRequest;

    const resJustify = await justifierTexte(reqJustify);
    const resultat = await resJustify.text();
    const lignes = resultat.split("\n");

    expect(resJustify.status).toBe(200);

    // Chaque ligne doit faire au maximum 80 caractères
    for (const ligne of lignes) {
      expect(ligne.length).toBeLessThanOrEqual(80);
    }

    // Au moins 2 lignes
    expect(lignes.length).toBeGreaterThan(1);
  });

  it("doit retourner 403 si le token est manquant", async () => {
    const req = new Request("http://localhost/api/justify", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: "Texte exemple",
    }) as unknown as NextRequest;

    const res = await justifierTexte(req);
    expect(res.status).toBe(403);
  });
});
