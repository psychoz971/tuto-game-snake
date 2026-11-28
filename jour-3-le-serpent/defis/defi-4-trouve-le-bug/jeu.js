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

// DÉFI 4 : la direction réellement prise au dernier tour.
// dx et dy, eux, sont la direction demandée au clavier : ils peuvent changer
// plusieurs fois entre deux tours.
let dernierDx = 1;
let dernierDy = 0;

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
  dernierDx = dx; // DÉFI 4 : on retient la direction prise pour ce tour
  dernierDy = dy;
  const tete = { x: serpent[0].x + dx, y: serpent[0].y + dy };
  serpent.unshift(tete); // ajoute une case devant
  serpent.pop();         // retire la dernière case
  dessiner();
}

dessiner();
const boucle = setInterval(tour, 150);

document.addEventListener("keydown", function (e) {
  // DÉFI 4 : on compare la touche à la direction réellement prise,
  // et non à la dernière touche pressée
  if (e.key === "ArrowUp" && dernierDy !== 1) { dx = 0; dy = -1; }
  if (e.key === "ArrowDown" && dernierDy !== -1) { dx = 0; dy = 1; }
  if (e.key === "ArrowLeft" && dernierDx !== 1) { dx = -1; dy = 0; }
  if (e.key === "ArrowRight" && dernierDx !== -1) { dx = 1; dy = 0; }
  if (e.key.startsWith("Arrow")) {
    e.preventDefault(); // empêche la page de défiler
  }
});
