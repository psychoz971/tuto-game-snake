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
let partieFinie = false; // DÉFI 3 : vrai quand on a perdu
const affichageScore = document.getElementById("score");

function placerPomme() {
  pomme.x = Math.floor(Math.random() * nbCases);
  pomme.y = Math.floor(Math.random() * nbCases);
}

function dessinerCase(x, y, couleur) {
  ctx.fillStyle = couleur;
  ctx.fillRect(x * tailleCase, y * tailleCase, tailleCase - 2, tailleCase - 2);
}

function dessiner() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  dessinerCase(pomme.x, pomme.y, "red");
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
  return false;
}

function finDePartie() {
  clearInterval(boucle);
  ctx.fillStyle = "white";
  ctx.font = "32px Bungee, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Perdu !", canvas.width / 2, canvas.height / 2);
  // DÉFI 3 : on indique comment rejouer
  ctx.font = "18px sans-serif";
  ctx.fillText("Appuie sur Espace pour rejouer", canvas.width / 2, canvas.height / 2 + 40);
  partieFinie = true;
}

// DÉFI 3 : remet tout comme au début, puis relance la boucle
function nouvellePartie() {
  serpent = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ];
  dx = 1;
  dy = 0;
  pomme = { x: 15, y: 10 };
  score = 0;
  affichageScore.textContent = score;
  partieFinie = false;
  dessiner();
  boucle = setInterval(tour, 150);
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
let boucle = setInterval(tour, 150); // DÉFI 3 : « let » car on la relance

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp" && dy !== 1) { dx = 0; dy = -1; }
  if (e.key === "ArrowDown" && dy !== -1) { dx = 0; dy = 1; }
  if (e.key === "ArrowLeft" && dx !== 1) { dx = -1; dy = 0; }
  if (e.key === "ArrowRight" && dx !== -1) { dx = 1; dy = 0; }
  // DÉFI 3 : Espace relance une partie, seulement quand la précédente est finie
  if (e.key === " " && partieFinie) {
    nouvellePartie();
  }
  if (e.key.startsWith("Arrow") || e.key === " ") {
    e.preventDefault(); // empêche la page de défiler
  }
});
