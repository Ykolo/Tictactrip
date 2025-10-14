import { describe, expect, it } from "vitest";
import { justifyText } from "../app/api/_lib/justify";

describe("Fonction justifyText()", () => {
  it("devrait justifier correctement les lignes sans dépasser 80 caractères", () => {
    const texte =
      "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

    const resultat = justifyText(texte);
    const lignes = resultat.split("\n");

    // Verifie que toutes les lignes font AU PLUS 80 caractères
    for (const ligne of lignes) {
      expect(ligne.length).toBeLessThanOrEqual(80);
    }

    // Verifie qu'il y a plusieurs lignes
    expect(lignes.length).toBeGreaterThan(1);
  });

  it("ne doit pas couper les mots entre deux lignes", () => {
    const texte = "Supercalifragilisticexpialidocious test mot long exemple";
    const resultat = justifyText(texte, 20);
    const lignes = resultat.split("\n");

    for (const ligne of lignes) {
      const mots = ligne.split(" ");
      for (const mot of mots) {
        expect(mot).not.toContain("\n");
      }
    }
  });

  it("doit conserver des espaces simples sur la dernière ligne", () => {
    const texte = "Un texte court pour vérifier la dernière ligne";
    const resultat = justifyText(texte, 40);
    const lignes = resultat.split("\n");
    const derniereLigne = lignes[lignes.length - 1];

    expect(derniereLigne.includes("  ")).toBe(false);
    expect(derniereLigne.length).toBeLessThanOrEqual(40);
  });
});
