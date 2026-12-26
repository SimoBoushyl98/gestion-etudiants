// Tests unitaires de validateStudent : exécutés par Jest en local (npm test) et dans GitHub Actions.

// Importe la fonction exportée par app.js via module.exports (aucune page Web nécessaire)
const { validateStudent } = require("../app");

// Cas nominal : des données correctes doivent être acceptées
test("accepte un étudiant avec des données valides", () => {
  const result = validateStudent("Sara Amrani", "sara@example.com");
  // Étape H : assertion volontairement FAUSSE pour prouver que la CI bloque la publication
  expect(result.valid).toBe(false);
});

// Champ obligatoire : un nom vide doit être refusé
test("refuse un nom vide", () => {
  const result = validateStudent("", "sara@example.com");
  expect(result.valid).toBe(false);
});

// Format : une adresse sans "@" doit être refusée par l'expression régulière
test("refuse un e-mail incorrect", () => {
  const result = validateStudent("Sara", "sara-example.com");
  expect(result.valid).toBe(false);
});

// Robustesse : les espaces autour des valeurs sont retirés par trim() avant la vérification
test("accepte les espaces autour des valeurs", () => {
  const result = validateStudent(" Sara ", " sara@example.com ");
  expect(result.valid).toBe(true);
});
