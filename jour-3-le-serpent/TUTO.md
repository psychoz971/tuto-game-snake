# Jour 3 : le serpent

Aujourd'hui, ton carré devient un serpent. À la fin de la journée, un serpent de trois cases avance
tout seul sur une grille, et tu le diriges avec les flèches du clavier. Il ne sait pas encore manger
ni perdre : ce sera pour demain.

Tu vas découvrir deux nouveautés par rapport au jour 2. La zone de jeu devient une **grille** de
cases, et le serpent devient une **liste** de cases.

Tu gardes `index.html` et `style.css` tels qu'ils sont. Avant de commencer, vérifie que tu as bien
copié ton dossier en `mon-jeu-jour2`, car tu vas repartir d'un fichier `jeu.js` vide.

Si un mot t'échappe, retrouve-le dans
[les mots du stage](../README.md#les-mots-du-stage), à la fin du README.

## Étape 1 : la grille et le serpent

Efface tout le contenu de `jeu.js` et tape :

```js
const canvas = document.getElementById("jeu");
const ctx = canvas.getContext("2d");

const tailleCase = 20;
const nbCases = canvas.width / tailleCase; // 400 / 20 = 20 cases

let serpent = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 }
];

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

dessiner();
```

Enregistre et recharge. Trois cases vertes alignées apparaissent au milieu de la zone de jeu.

#### Ce qu'il faut comprendre

La zone de jeu est découpée en colonnes et en lignes de cases, comme une bataille navale. Une case
se repère par son numéro de colonne `x` et son numéro de ligne `y`, en comptant à partir de 0.

Ce qui suit `//` sur une ligne est un **commentaire** : une note pour les humains, que le navigateur
ignore. Tu n'es pas obligé de la taper. Les lignes `DÉFI` des solutions sont des commentaires de ce
genre.

La fonction `dessinerCase` transforme ce numéro de case en pixels, en le multipliant par la taille
d'une case. Elle peint un carré un peu plus petit que la case, avec `tailleCase - 2`, pour laisser un
mince espace noir entre deux cases voisines.

Les noms entre les parenthèses de `function dessinerCase(x, y, couleur)` sont des **paramètres**. Ils
reçoivent les valeurs données à chaque appel : avec `dessinerCase(10, 10, "lime")`, `x` et `y` valent
10 et `couleur` vaut `"lime"` à l'intérieur de la fonction.

Les accolades `{ x: 10, y: 10 }` créent un **objet**, une petite boîte qui range plusieurs valeurs
sous un même nom. Ici, chaque objet range la colonne et la ligne d'une case. Pour lire une de ces
valeurs, tu utilises le point, comme pour `canvas.width` : `morceau.x` se lit « le x de morceau ».
Ces valeurs s'écrivent `nom: valeur`, comme les propriétés du CSS, mais ce n'est pas la même chose :
elles appartiennent au programme, pas à l'apparence de la page.

Les crochets `[ ... ]` créent une **liste** de valeurs rangées dans l'ordre. Les développeurs disent
aussi un tableau. Le serpent est une liste de trois cases. La première, `serpent[0]`, est la tête.
Les numéros d'une liste commencent toujours à 0.

La ligne `for (const morceau of serpent)` est une **boucle `for`** : elle répète les instructions
entre ses accolades pour chaque case de la liste. La première fois, `morceau` vaut la tête, puis la
case suivante, et ainsi de suite jusqu'à la queue. Ne la confonds pas avec la boucle de jeu : la
boucle `for` s'arrête une fois la liste parcourue, alors que la boucle de jeu tourne sans fin.

## Étape 2 : faire avancer le serpent

Juste sous la liste `serpent`, ajoute la direction du serpent :

```js
let dx = 1;
let dy = 0;
```

Sous la fonction `dessiner`, ajoute la fonction `tour` :

```js
function tour() {
  const tete = { x: serpent[0].x + dx, y: serpent[0].y + dy };
  serpent.unshift(tete); // ajoute une case devant
  serpent.pop();         // retire la dernière case
  dessiner();
}
```

Enfin, sous la dernière ligne `dessiner();`, ajoute la boucle de jeu :

```js
const boucle = setInterval(tour, 150);
```

Recharge la page : le serpent avance vers la droite, une case à la fois, puis sort de la zone de
jeu. C'est normal, tu régleras ce problème demain.

#### Ce qu'il faut comprendre

Pour avancer, le serpent ne déplace pas toutes ses cases. Il ajoute une nouvelle tête devant lui avec
`unshift`, puis retire le bout de sa queue avec `pop`. C'est la technique de la chenille : la longueur
reste la même, mais le serpent a avancé d'une case.

La nouvelle tête se calcule à partir de l'ancienne. `dx` et `dy` valent -1, 0 ou 1, parce que le
serpent se déplace d'une case à la fois. Avec `dx = 1` et `dy = 0`, la tête avance d'une colonne
vers la droite.

La boucle de jeu tourne toutes les 150 millisecondes, bien plus lentement qu'au jour 2. Un serpent qui
avancerait d'une case 60 fois par seconde serait impossible à diriger.

## Étape 3 : diriger le serpent au clavier

Ajoute à la fin du fichier :

```js
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp" && dy !== 1) { dx = 0; dy = -1; }
  if (e.key === "ArrowDown" && dy !== -1) { dx = 0; dy = 1; }
  if (e.key === "ArrowLeft" && dx !== 1) { dx = -1; dy = 0; }
  if (e.key === "ArrowRight" && dx !== -1) { dx = 1; dy = 0; }
  if (e.key.startsWith("Arrow")) {
    e.preventDefault(); // empêche la page de défiler
  }
});
```

Recharge, clique sur la page, puis dirige le serpent avec les flèches.

#### Ce qu'il faut comprendre

Le signe `&&` veut dire « et », et `!==` veut dire « est différent de ». La première ligne se lit
ainsi : si tu appuies sur la flèche du haut et que le serpent ne descend pas, alors il monte.

Cette condition interdit le demi-tour. Un serpent qui descend ne peut pas remonter d'un coup, sinon sa
tête rentrerait dans son propre corps. Pour voir le problème, retire `&& dy !== 1` de la première
ligne, essaie, puis remets-le.

La dernière condition repère toutes les flèches, parce que leur nom commence par « Arrow ».
`preventDefault` empêche alors le navigateur de faire défiler la page, ce qu'il fait d'habitude avec
les flèches.

## Garder une copie de ta journée

Avant de partir, copie ton dossier `mon-jeu` et nomme la copie `mon-jeu-jour3`.

## Défis

Fais tes défis dans une copie de ton dossier, par exemple `mon-jeu-defis`. Le tuto de demain part du
programme de la correction, sans les défis : s'ils sont dans `mon-jeu`, certaines consignes ne
tomberont plus juste.

1. Dessine la tête d'une autre couleur que le reste du corps. Indice : à la fin de `dessiner`,
   après la boucle `for`, redessine la tête par-dessus avec
   `dessinerCase(serpent[0].x, serpent[0].y, "yellow");`.
2. Fais démarrer le serpent avec six cases au lieu de trois. Indice : ajoute trois objets à la liste
   `serpent`, après la queue, en diminuant `x` de 1 à chaque fois.
3. Quand le serpent sort d'un côté de la zone de jeu, fais-le réapparaître du côté opposé.
   Indice : dans `tour`, juste après le calcul de `tete`, ajoute quatre `if`. Par exemple,
   `if (tete.x < 0) { tete.x = nbCases - 1; }` ramène à droite une tête sortie à gauche.
4. Trouve le bug : quand le serpent va vers la droite, appuie très vite sur la flèche du haut puis sur
   la flèche de gauche. Le serpent fait demi-tour, alors que c'est interdit. Pourquoi ? Indice :
   combien de fois le clavier peut-il changer `dx` et `dy` entre deux tours de la boucle de jeu ?

## La correction

Le dossier `correction` contient le programme tel qu'il doit être à la fin de la journée. Le dossier
`defis` contient une solution pour les trois premiers défis, et les lignes ajoutées y sont signalées
par un commentaire `DÉFI`. Pour le défi 4, cherche d'abord en relisant la fonction `tour` et
l'écouteur du clavier, puis parles-en avec ton encadrant. S'il n'est pas là, la réponse est dans
`defis/defi-4-trouve-le-bug/REPONSE.md`, avec le programme corrigé : ne l'ouvre qu'après avoir
cherché.
