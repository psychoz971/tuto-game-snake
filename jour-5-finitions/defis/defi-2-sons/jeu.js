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
const affichageScore = document.getElementById("score");

function placerPomme() {
  pomme.x = Math.floor(Math.random() * nbCases);
  pomme.y = Math.floor(Math.random() * nbCases);
}

function chargerImage(nomDuFichier) {
  const image = new Image();
  image.src = "assets/" + nomDuFichier;
  return image;
}

const imageHerbe = chargerImage("herbe.png");
const imagePomme = chargerImage("pomme.png");
const imageCorps = chargerImage("corps.png");
const imageTeteHaut = chargerImage("tete-haut.png");
const imageTeteBas = chargerImage("tete-bas.png");
const imageTeteGauche = chargerImage("tete-gauche.png");
const imageTeteDroite = chargerImage("tete-droite.png");

// DÉFI 2 : les sons sont fabriqués par le navigateur, sans fichier.
// Un oscillateur produit une note : plus la fréquence est grande, plus le son est aigu.
let audio; // DÉFI 2 : créé à l'appui sur Entrée, car le navigateur bloque le son avant

function jouerNote(frequence, duree) {
  const oscillateur = audio.createOscillator();
  const volume = audio.createGain();
  oscillateur.type = "square";          // un son « jeu vidéo » des années 80
  oscillateur.frequency.value = frequence;
  volume.gain.value = 0.1;              // pas trop fort
  oscillateur.connect(volume);
  volume.connect(audio.destination);
  oscillateur.start();
  oscillateur.stop(audio.currentTime + duree); // durée en secondes
}

function dessinerImage(image, x, y) {
  ctx.drawImage(image, x * tailleCase, y * tailleCase);
}

function imageDeLaTete() {
  if (dx === 1) { return imageTeteDroite; }
  if (dx === -1) { return imageTeteGauche; }
  if (dy === -1) { return imageTeteHaut; }
  return imageTeteBas;
}

function dessiner() {
  ctx.drawImage(imageHerbe, 0, 0);
  dessinerImage(imagePomme, pomme.x, pomme.y);
  for (const morceau of serpent) {
    dessinerImage(imageCorps, morceau.x, morceau.y);
  }
  dessinerImage(imageDeLaTete(), serpent[0].x, serpent[0].y);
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
  jouerNote(150, 0.5); // DÉFI 2 : une note grave et longue quand on perd
  ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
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
    jouerNote(880, 0.08); // DÉFI 2 : une note aiguë et courte quand on mange
  } else {
    serpent.pop(); // retire la dernière case
  }
  dessiner();
}

let boucle;
ctx.fillStyle = "white";
ctx.font = "20px sans-serif";
ctx.textAlign = "center";
ctx.fillText("Appuie sur Entrée pour jouer", canvas.width / 2, canvas.height / 2);

document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && !boucle) {
    dx = 1; // le serpent part toujours vers la droite,
    dy = 0; // même si une flèche a été pressée avant
    audio = new AudioContext(); // DÉFI 2 : le son est autorisé après une touche
    dessiner();
    boucle = setInterval(tour, 150);
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp" && dy !== 1) { dx = 0; dy = -1; }
  if (e.key === "ArrowDown" && dy !== -1) { dx = 0; dy = 1; }
  if (e.key === "ArrowLeft" && dx !== 1) { dx = -1; dy = 0; }
  if (e.key === "ArrowRight" && dx !== -1) { dx = 1; dy = 0; }
  if (e.key.startsWith("Arrow")) {
    e.preventDefault(); // empêche la page de défiler
  }
});
