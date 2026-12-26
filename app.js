// Logique métier pure (sans DOM) : partagée entre le navigateur et les tests Jest.

/**
 * Vérifie les données saisies pour un étudiant.
 * @param {string} name  - nom complet saisi
 * @param {string} email - adresse e-mail saisie
 * @returns {{valid: boolean, message: string}} résultat et message à afficher
 */
function validateStudent(name, email) {
  // String(x || "") évite un plantage si la valeur est null/undefined ; trim retire les espaces autour
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim();

  // Un champ composé uniquement d'espaces devient "" et est donc refusé
  if (!cleanName || !cleanEmail) {
    return { valid: false, message: "Tous les champs sont obligatoires." };
  }

  // Format minimal : texte sans espace, un @, puis un domaine contenant au moins un point
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(cleanEmail)) {
    return { valid: false, message: "Adresse e-mail invalide." };
  }

  return { valid: true, message: "Étudiant valide." };
}

// Rend la fonction accessible au navigateur et à Jest.
// Dans le navigateur, `module` n'existe pas : la fonction reste globale pour script.js.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { validateStudent };
}
