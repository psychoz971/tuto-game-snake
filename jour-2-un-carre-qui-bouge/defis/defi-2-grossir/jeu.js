// SPDX-License-Identifier: GPL-3.0-or-later

const canvas = document.getElementById("jeu");
const ctx = canvas.getContext("2d");

let x = 190;
let y = 190;
let taille = 20; // DÉFI 2 : « let » car la taille va changer
let vx = 2;
let vy = 0;

function dessiner() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "lime";
  ctx.fillRect(x, y, taille, taille);
}

function tour() {
  x = x + vx;
  y = y + vy;

  if (x < 0) {
    x = 0;
    vx = -vx;
  }
  if (x + taille > canvas.width) {
    x = canvas.width - taille;
    vx = -vx;
  }
  if (y < 0) {
    y = 0;
    vy = -vy;
  }
  if (y + taille > canvas.height) {
    y = canvas.height - taille;
    vy = -vy;
  }

  dessiner();
}

const boucle = setInterval(tour, 16);

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp") { vx = 0; vy = -2; }
  if (e.key === "ArrowDown") { vx = 0; vy = 2; }
  if (e.key === "ArrowLeft") { vx = -2; vy = 0; }
  if (e.key === "ArrowRight") { vx = 2; vy = 0; }
  // DÉFI 2 : la touche Espace fait grossir le carré
  if (e.key === " " && taille < 100) { // « && » veut dire « et » : pas plus de 100 pixels
    taille = taille + 5;
    e.preventDefault(); // empêche Espace de faire défiler la page
  }
});
