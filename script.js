// Récupération des éléments HTML
const form = document.getElementById('scoreForm');
const classementBody = document.getElementById('classementBody');

// Charger les scores depuis le LocalStorage
let scores = JSON.parse(localStorage.getItem('scores')) || [];

// Fonction pour mettre à jour le classement
function updateClassement() {
  // Calcul des scores totaux par joueur
  const classement = {};
  scores.forEach(s => {
    const key = `${s.nom.toLowerCase()}_${s.prenom.toLowerCase()}`;
    if (!classement[key]) {
      classement[key] = { nom: s.nom, prenom: s.prenom, total: 0 };
    }
    classement[key].total += s.score;
  });

  // Convertir en tableau et trier
  const sorted = Object.values(classement).sort((a, b) => b.total - a.total);

  // Affichage
  classementBody.innerHTML = '';
  sorted.forEach((player, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${player.nom}</td>
      <td>${player.prenom}</td>
      <td>${player.total}</td>
    `;
    classementBody.appendChild(row);
  });
}

// Soumission du formulaire
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nom = document.getElementById('nom').value.trim();
  const prenom = document.getElementById('prenom').value.trim();
  const score = parseInt(document.getElementById('score').value);

  if (!nom || !prenom || isNaN(score)) return;

  // Ajouter le score au tableau
  scores.push({ nom, prenom, score });

  // Sauvegarder dans le LocalStorage
  localStorage.setItem('scores', JSON.stringify(scores));

  // Rafraîchir le classement
  updateClassement();

  // Réinitialiser le formulaire
  form.reset();
});

// Charger le classement au démarrage
updateClassement();
