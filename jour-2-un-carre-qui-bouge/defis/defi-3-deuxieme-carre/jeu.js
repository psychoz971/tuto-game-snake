// SPDX-License-Identifier: GPL-3.0-or-later

const canvas = document.getElementById("jeu");
const ctx = canvas.getContext("2d");

let x = 190;
let y = 190;
const taille = 20;
let vx = 2;
let vy = 0;

// DÉFI 3 : le deuxième carré a sa propre position et sa propre vitesse
let x2 = 50;
let y2 = 80;
let vx2 = 3;
let vy2 = 2;

function dessiner() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "lime";
  ctx.fillRect(x, y, taille, taille);
  ctx.fillStyle = "magenta"; // DÉFI 3
  ctx.fillRect(x2, y2, taille, taille);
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

  // DÉFI 3 : le deuxième carré avance et rebondit tout seul.
  // « || » veut dire « ou » : il suffit qu'un des deux côtés soit touché.
  x2 = x2 + vx2;
  y2 = y2 + vy2;
  if (x2 < 0 || x2 + taille > canvas.width) {
    vx2 = -vx2;
  }
  if (y2 < 0 || y2 + taille > canvas.height) {
    vy2 = -vy2;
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
