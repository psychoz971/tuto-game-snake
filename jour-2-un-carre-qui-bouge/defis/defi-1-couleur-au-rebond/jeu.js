// SPDX-License-Identifier: GPL-3.0-or-later

const canvas = document.getElementById("jeu");
const ctx = canvas.getContext("2d");

let x = 190;
let y = 190;
const taille = 20;
let vx = 2;
let vy = 0;
// DÉFI 1 : la couleur est rangée dans une variable pour pouvoir changer
let couleur = "lime";

// DÉFI 1 : passe d'une couleur à l'autre à chaque appel
function changerCouleur() {
  if (couleur === "lime") {
    couleur = "orange";
  } else {
    couleur = "lime";
  }
}

function dessiner() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = couleur; // DÉFI 1
  ctx.fillRect(x, y, taille, taille);
}

function tour() {
  x = x + vx;
  y = y + vy;

  if (x < 0) {
    x = 0;
    vx = -vx;
    changerCouleur(); // DÉFI 1
  }
  if (x + taille > canvas.width) {
    x = canvas.width - taille;
    vx = -vx;
    changerCouleur(); // DÉFI 1
  }
  if (y < 0) {
    y = 0;
    vy = -vy;
    changerCouleur(); // DÉFI 1
  }
  if (y + taille > canvas.height) {
    y = canvas.height - taille;
    vy = -vy;
    changerCouleur(); // DÉFI 1
  }

  dessiner();
}

const boucle = setInterval(tour, 16);

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp") { vx = 0; vy = -2; }
  if (e.key === "ArrowDown") { vx = 0; vy = 2; }
  if (e.key === "ArrowLeft") { vx = -2; vy = 0; }
  if (e.key === "ArrowRight") { vx = 2; vy = 0; }
});
