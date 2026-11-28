// SPDX-License-Identifier: GPL-3.0-or-later

const canvas = document.getElementById("jeu");
const ctx = canvas.getContext("2d");

const tailleCase = 20;
const nbCases = canvas.width / tailleCase; // 400 / 20 = 20 cases

let serpent = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 }
];

let dx = 1;
let dy = 0;

function dessinerCase(x, y, couleur) {
  ctx.fillStyle = couleur;
  ctx.fillRect(x * tailleCase, y * tailleCase, tailleCase - 2, tailleCase - 2);
}

function dessiner() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (const morceau of serpent) {
    dessinerCase(morceau.x, morceau.y, "lime");
  }
}

function tour() {
  const tete = { x: serpent[0].x + dx, y: serpent[0].y + dy };
  // DÉFI 3 : si la tête sort d'un côté, elle réapparaît de l'autre
  if (tete.x < 0) { tete.x = nbCases - 1; }
  if (tete.x >= nbCases) { tete.x = 0; }
  if (tete.y < 0) { tete.y = nbCases - 1; }
  if (tete.y >= nbCases) { tete.y = 0; }
  serpent.unshift(tete); // ajoute une case devant
  serpent.pop();         // retire la dernière case
  dessiner();
}

dessiner();
const boucle = setInterval(tour, 150);

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp" && dy !== 1) { dx = 0; dy = -1; }
  if (e.key === "ArrowDown" && dy !== -1) { dx = 0; dy = 1; }
  if (e.key === "ArrowLeft" && dx !== 1) { dx = -1; dy = 0; }
  if (e.key === "ArrowRight" && dx !== -1) { dx = 1; dy = 0; }
  if (e.key.startsWith("Arrow")) {
    e.preventDefault(); // empêche la page de défiler
  }
});
