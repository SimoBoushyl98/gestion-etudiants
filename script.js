// Interface : relie le formulaire à validateStudent (app.js) et stocke la liste dans localStorage.

// ── Références aux éléments de la page ───────────────
const form = document.getElementById("student-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");
const list = document.getElementById("student-list");

// Recharge la liste sauvegardée ; "[]" sert de valeur par défaut à la première visite
let students = JSON.parse(localStorage.getItem("students") || "[]");

/** Reconstruit entièrement la liste <ul> à partir du tableau students. */
function displayStudents() {
  list.innerHTML = "";
  students.forEach(student => {
    const item = document.createElement("li");
    // textContent (et non innerHTML) empêche l'injection de HTML via les champs saisis
    item.textContent = student.name + " – " + student.email;
    list.appendChild(item);
  });
}

// ── Soumission du formulaire ─────────────────────────
form.addEventListener("submit", function(event) {
  // Empêche le rechargement de la page que provoquerait l'envoi classique du formulaire
  event.preventDefault();

  const result = validateStudent(nameInput.value, emailInput.value);
  message.textContent = result.message;

  // Données refusées : on affiche seulement le message d'erreur
  if (!result.valid) return;

  students.push({
    name: nameInput.value.trim(),
    email: emailInput.value.trim()
  });

  // localStorage ne stocke que du texte : le tableau est converti en JSON
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
  form.reset();
});

// Affiche la liste déjà enregistrée dès le chargement de la page
displayStudents();
