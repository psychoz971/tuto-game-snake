# Jour 4 : la pomme et le score

Aujourd'hui, ton serpent devient un vrai jeu. À la fin de la journée, une pomme apparaît au hasard sur
le terrain. Le serpent grandit chaque fois qu'il la mange, ton score s'affiche sous le jeu, et la
partie s'arrête si le serpent touche un mur ou se mord la queue.

Tu repars de ton fichier `jeu.js` d'hier. Si tu ne l'as plus, copie les fichiers du dossier
`correction` du jour 3.

## Étape 1 : la pomme et le score

Juste sous la ligne `let dy = 0;`, ajoute la pomme, le score et une fonction qui place la pomme au
hasard :

```js
let pomme = { x: 15, y: 10 };
let score = 0;
const affichageScore = document.getElementById("score");

function placerPomme() {
  pomme.x = Math.floor(Math.random() * nbCases);
  pomme.y = Math.floor(Math.random() * nbCases);
}
```

Ensuite, dessine la pomme dans la fonction `dessiner`, juste après les deux lignes qui peignent le
fond en noir :

```js
  dessinerCase(pomme.x, pomme.y, "red");
```

Il reste à modifier la fonction `tour`. Remplaces-y la ligne `serpent.pop();` par :

```js
  if (tete.x === pomme.x && tete.y === pomme.y) {
    score = score + 1;
    affichageScore.textContent = score;
    placerPomme();
  } else {
    serpent.pop(); // retire la dernière case
  }
```

Recharge la page et dirige le serpent vers la pomme rouge. Quand il la mange, il grandit d'une case,
ton score augmente et une nouvelle pomme apparaît ailleurs.

#### Ce qu'il faut comprendre

Pour tirer une case au hasard, le programme enchaîne trois calculs. Le tableau suit un exemple :

| Calcul | Ce qu'il fait | Exemple |
| --- | --- | --- |
| `Math.random()` | Tire un nombre au hasard entre 0 et 1 | 0,47 |
| `Math.random() * nbCases` | Le multiplie par le nombre de cases | 9,4 |
| `Math.floor(...)` | L'arrondit à l'entier inférieur | 9 |

Le résultat est toujours un numéro de case entier, de la première à la dernière colonne.

Le mot `else` veut dire « sinon ». Si la tête arrive sur la pomme, le score augmente. Sinon, on retire
la queue comme avant. Quand le serpent mange, on ne retire donc rien : il a gagné une tête sans perdre
de queue, et il grandit d'une case.

`affichageScore` est le `<span id="score">` que tu as créé au jour 1. Changer son `textContent` change
le texte affiché dans la page.

## Étape 2 : les collisions et la fin de partie

Sous la fonction `dessiner`, ajoute deux nouvelles fonctions :

```js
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
  ctx.font = "32px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Perdu !", canvas.width / 2, canvas.height / 2);
}
```

Enfin, ajoute ce test dans la fonction `tour`, juste sous la ligne `const tete = ...` :

```js
  if (collision(tete)) {
    finDePartie();
    return;
  }
```

Recharge et joue. Si le serpent touche un bord ou son propre corps, le jeu s'arrête et affiche
« Perdu ! ». Pour rejouer, recharge la page avec F5.

#### Ce qu'il faut comprendre

Le signe `||` veut dire « ou ». La première condition de `collision` est vraie si la tête sort à
gauche, ou à droite, ou en haut, ou en bas. Il suffit qu'une seule de ces quatre situations soit vraie.

Une fonction peut renvoyer une réponse à celui qui l'appelle, avec le mot `return`. Ici, `collision`
répond `true`, vrai, si la tête touche quelque chose, et `false`, faux, sinon. Dès qu'un `return`
est exécuté, la fonction s'arrête. Dans `tour`, le `return` sert à sortir tout de suite, pour ne pas
déplacer un serpent qui vient de perdre.

`clearInterval(boucle)` arrête la boucle de jeu créée par `setInterval`. C'est pour cela que tu avais
rangé la boucle dans une variable au jour 3. `fillText` écrit un texte dans la zone de jeu, et
`textAlign = "center"` le centre sur le point donné.

## Sauvegarder ta journée

Ton Snake est jouable. Copie ton dossier `mon-jeu` et nomme la copie `mon-jeu-jour4`. Demain matin,
tu l'habilleras avec de vraies images.

## Défis

1. Empêche la pomme d'apparaître sur le serpent.
2. Fais accélérer le serpent toutes les 5 pommes. Indice : remplace `const boucle` par `let boucle`,
   puis arrête la boucle avec `clearInterval` et relance-la avec un `setInterval` plus rapide.
3. Permets de rejouer avec la touche Espace au lieu de recharger la page.
4. Pour les experts : ajoute des murs au milieu du terrain, décrits par un tableau de cases.

## La correction

Le dossier `correction` contient le programme tel qu'il doit être à la fin de la journée. Le dossier
`defis` contient une solution pour chaque défi, et les lignes ajoutées y sont signalées par un
commentaire `DÉFI`.
