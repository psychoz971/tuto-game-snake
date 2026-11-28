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

let pomme = { x: 15, y: 10 };
let score = 0;

// DÉFI 4 : les murs sont une liste de cases, comme le serpent
const murs = [
  { x: 5, y: 3 }, { x: 5, y: 4 }, { x: 5, y: 5 }, { x: 5, y: 6 }, { x: 5, y: 7 }, { x: 5, y: 8 },
  { x: 14, y: 11 }, { x: 14, y: 12 }, { x: 14, y: 13 }, { x: 14, y: 14 }, { x: 14, y: 15 }, { x: 14, y: 16 }
];

// DÉFI 4 : répond vrai si la case (x, y) fait partie de la liste
function dansLaListe(liste, x, y) {
  for (const c of liste) {
    if (c.x === x && c.y === y) {
      return true;
    }
  }
  return false;
}
const affichageScore = document.getElementById("score");

function placerPomme() {
  pomme.x = Math.floor(Math.random() * nbCases);
  pomme.y = Math.floor(Math.random() * nbCases);
  // DÉFI 4 : jamais de pomme dans un mur ni sur le serpent
  if (dansLaListe(murs, pomme.x, pomme.y) || dansLaListe(serpent, pomme.x, pomme.y)) {
    placerPomme();
  }
}

function dessinerCase(x, y, couleur) {
  ctx.fillStyle = couleur;
  ctx.fillRect(x * tailleCase, y * tailleCase, tailleCase - 2, tailleCase - 2);
}

function dessiner() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  dessinerCase(pomme.x, pomme.y, "red");
  for (const mur of murs) { // DÉFI 4
    dessinerCase(mur.x, mur.y, "gray");
  }
  for (const morceau of serpent) {
    dessinerCase(morceau.x, morceau.y, "lime");
  }
}

function collision(tete) {
  if (tete.x < 0 || tete.x >= nbCases || tete.y < 0 || tete.y >= nbCases) {
    return true; // touche un mur
  }
  for (const morceau of serpent) {
    if (morceau.x === tete.x && morceau.y === tete.y) {
      return true; // se mord la queue
    }
  }
  if (dansLaListe(murs, tete.x, tete.y)) {
    return true; // DÉFI 4 : touche un mur du milieu
  }
  return false;
}

function finDePartie() {
  clearInterval(boucle);
  ctx.fillStyle = "white";
  ctx.font = "32px Bungee, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Perdu !", canvas.width / 2, canvas.height / 2);
}

function tour() {
  const tete = { x: serpent[0].x + dx, y: serpent[0].y + dy };
  if (collision(tete)) {
    finDePartie();
    return;
  }
  serpent.unshift(tete); // ajoute une case devant
  if (tete.x === pomme.x && tete.y === pomme.y) {
    score = score + 1;
    affichageScore.textContent = score;
    placerPomme();
  } else {
    serpent.pop(); // retire la dernière case
  }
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
