# Jour 2 : un carré qui bouge

Aujourd'hui, tu écris ton premier programme en JavaScript, le troisième langage du web. À la fin de la
journée, un carré vert se déplace tout seul dans la zone de jeu, rebondit sur les bords et change de
direction quand tu appuies sur les flèches du clavier.

Ce carré est le squelette de ton Snake. Tu y retrouveras tout ce qui fait un jeu vidéo : des
variables, des fonctions, des conditions, une boucle de jeu et le clavier.

Tu repars de ton dossier `mon-jeu` d'hier. Si tu ne l'as plus, copie les fichiers du dossier
`correction` du jour 1, dans les
[fichiers du stage](../README.md#récupérer-les-fichiers-du-stage).

Si un mot t'échappe, retrouve-le dans
[les mots du stage](../README.md#les-mots-du-stage), à la fin du README.

## Étape 1 : parler à la console

Les outils du navigateur, que tu as ouverts hier pour essayer des couleurs, contiennent aussi la
console. C'est là que s'affichent les messages de ton programme et ses erreurs.

Dans `jeu.js`, tape :

```js
console.log("Bonjour !");

let age = 14;
console.log(age + 1);
```

Enregistre, recharge la page, puis appuie sur **F12** et choisis l'onglet Console. Sur certains
portables, F12 ne répond pas : appuie sur Fn+F12, ou fais un clic droit sur la page, choisis
Inspecter, puis l'onglet Console. Tu y lis « Bonjour ! », puis 15.

Fais maintenant une faute exprès : remplace `console.log` par `consol.log` sur la première ligne.
Enregistre et recharge. La console affiche une erreur en rouge, avec à droite le nom du fichier et le
numéro de la ligne fautive :

```
Uncaught ReferenceError: consol is not defined
```

Les messages d'erreur sont toujours en anglais. Celui-ci veut dire « consol n'existe pas » : le
navigateur ne connaît aucun `consol`. Corrige la faute avant de continuer.

#### Ce qu'il faut comprendre

Une **variable** est une boîte qui porte un nom et contient une valeur. Le mot `let` crée la boîte :
`let age = 14;` range 14 dans une boîte appelée `age`. Tu peux ensuite te servir de cette valeur, ou
la remplacer par une autre.

Quand ton programme ne marche pas, regarde toujours la console en premier. Le message d'erreur te dit
ce qui ne va pas et à quelle ligne. Voici les erreurs que tu rencontreras le plus souvent cette
semaine. Le début, `Uncaught`, veut seulement dire que l'erreur a arrêté le programme.

| Message | Ce qu'il veut dire | Ce qu'il faut vérifier |
| --- | --- | --- |
| `consol is not defined` | Ce nom n'existe pas | L'orthographe et les majuscules du nom |
| `missing ) after argument list` | Une parenthèse fermante manque | Chaque `(` a sa `)` |
| `Assignment to constant variable.` | Le programme change une boîte créée avec `const` | Remplacer `const` par `let` |
| `Cannot read properties of null (reading 'getContext')` | L'élément cherché est introuvable | L'`id` écrit dans `index.html` |

Dans Firefox, les mots changent un peu, mais le nom de la ligne fautive reste affiché à droite.

## Étape 2 : dessiner dans la zone de jeu

Efface tout le contenu de `jeu.js` et tape :

```js
const canvas = document.getElementById("jeu");
const ctx = canvas.getContext("2d");

ctx.fillStyle = "lime";
ctx.fillRect(190, 190, 20, 20);
```

Enregistre et recharge. Un petit carré vert apparaît au milieu de la zone noire.

#### Ce qu'il faut comprendre

La première ligne retrouve la zone de jeu grâce à son `id="jeu"`, celui que tu as écrit hier dans
`index.html`. La deuxième ligne prend le pinceau de cette zone, que l'on appelle `ctx`. Le mot `const`
crée une boîte que l'on ne remplacera jamais par une autre : la zone de jeu et son pinceau
restent les mêmes pendant tout le jeu.

Le **point** relie un nom à ce qui est rangé dedans. `ctx.fillStyle` se lit « le fillStyle de
ctx », un réglage rangé dans le pinceau. De même, `document.getElementById` cherche un élément dans le
document, c'est-à-dire dans ta page.

`fillStyle` choisit la couleur du pinceau. `fillRect(x, y, largeur, hauteur)` peint un rectangle
plein. Le point de départ (0, 0) est le coin en haut à gauche. Le `x` augmente vers la droite et le
`y` augmente **vers le bas**, à l'inverse de ce que tu fais en maths.

Essaie maintenant de dessiner un carré dans chaque coin de la zone de jeu, avec quatre lignes
`fillRect` de plus. Indice : le carré du coin en bas à droite commence en (380, 380), puisqu'il
mesure 20 pixels et que la zone en mesure 400. Efface ces lignes une fois que tu as réussi.

## Étape 3 : une fonction pour dessiner

Remplace tout le contenu de `jeu.js` par :

```js
const canvas = document.getElementById("jeu");
const ctx = canvas.getContext("2d");

let x = 190;
let y = 190;
const taille = 20;

function dessiner() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "lime";
  ctx.fillRect(x, y, taille, taille);
}

dessiner();
```

Le résultat à l'écran ne change pas, mais le programme est maintenant prêt à faire bouger le carré.

#### Ce qu'il faut comprendre

Une **fonction** regroupe des instructions sous un nom. Le mot `function` la crée, et la dernière
ligne `dessiner();` l'appelle, c'est-à-dire qu'elle exécute ses instructions. Tu pourras l'appeler
autant de fois que tu veux.

La fonction peint d'abord tout le fond en noir, puis le carré. Sans ce fond, chaque nouveau dessin
s'ajouterait aux anciens, et le carré laisserait une traînée derrière lui.

`canvas.width` donne la largeur de la zone de jeu, et `canvas.height` sa hauteur : ici 400 et 400.
Peindre un rectangle de cette taille à partir de (0, 0) couvre donc toute la zone.

La position du carré est rangée dans les variables `x` et `y`. Pour déplacer le carré, il suffira de
changer ces deux valeurs et de redessiner.

## Étape 4 : la boucle de jeu

Juste sous la ligne `const taille = 20;`, ajoute la vitesse du carré :

```js
let vx = 2;
let vy = 0;
```

Sous la fonction `dessiner`, ajoute une nouvelle fonction :

```js
function tour() {
  x = x + vx;
  y = y + vy;
  dessiner();
}
```

Enfin, remplace la dernière ligne `dessiner();` par :

```js
const boucle = setInterval(tour, 16);
```

Après l'enregistrement et le rechargement, le carré part vers la droite et sort de la zone de jeu.

#### Ce qu'il faut comprendre

`setInterval(tour, 16)` demande au navigateur d'appeler la fonction `tour` toutes les 16
millisecondes, soit environ 60 fois par seconde. À chaque tour, le carré avance un peu, puis le
programme redessine tout. C'est la **boucle de jeu**. Tous les jeux vidéo fonctionnent ainsi, comme
les images d'un dessin animé qui défilent assez vite pour donner l'illusion du mouvement.

`vx` est la vitesse horizontale : le nombre de pixels parcourus vers la droite à chaque tour. `vy` est
la vitesse verticale. Une vitesse négative fait aller à gauche ou vers le haut.

Change les valeurs de `vx`, de `vy` et le nombre 16 pour voir ce qui se passe. Remets ensuite les
valeurs d'origine.

## Étape 5 : rebondir sur les bords

Le carré ne doit plus sortir de la zone de jeu. Dans la fonction `tour`, entre la ligne `y = y + vy;`
et la ligne `dessiner();`, ajoute :

```js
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
```

Recharge la page : le carré fait maintenant des allers-retours. Pour le voir rebondir en
diagonale, mets `vx` à 3 et `vy` à 2, puis remets les valeurs d'origine.

#### Ce qu'il faut comprendre

Le mot `if` veut dire « si ». Le code entre les accolades ne s'exécute que si la condition entre
parenthèses est vraie. Le premier `if` se lit ainsi : si le carré dépasse à gauche, on le remet contre
le bord, puis on inverse sa vitesse.

Inverser la vitesse fait repartir le carré dans l'autre sens : `-vx` transforme 2 en -2, et -2 en 2.

Pour le bord droit, on compare `x + taille` à la largeur de la zone, parce que `x` est la position du
côté gauche du carré. C'est son côté droit, situé `taille` pixels plus loin, qui touche le mur.

## Étape 6 : le clavier

Ajoute à la fin du fichier :

```js
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp") { vx = 0; vy = -2; }
  if (e.key === "ArrowDown") { vx = 0; vy = 2; }
  if (e.key === "ArrowLeft") { vx = -2; vy = 0; }
  if (e.key === "ArrowRight") { vx = 2; vy = 0; }
});
```

Enregistre, recharge, puis clique sur la page et utilise les flèches. Le carré change de direction à
chaque touche. Si la page défile en même temps, ne t'inquiète pas, tu régleras ce détail demain.

#### Ce qu'il faut comprendre

Chaque fois que tu appuies sur une touche, le navigateur prévient ton programme. On appelle cela un
**événement**. `addEventListener` installe un **écouteur** : une fonction qui attend l'événement
`keydown`, « touche enfoncée », et que le navigateur appelle chaque fois qu'il se produit. La
variable `e` contient les informations sur la touche, et `e.key` donne son nom.

Le triple égal `===` compare deux valeurs et répond vrai ou faux. Ne le confonds pas avec le simple
`=`, qui range une valeur dans une variable.

## Bilan de la journée

Ton programme contient maintenant tout le squelette d'un jeu :

| Élément | Son rôle |
| --- | --- |
| `canvas` et `ctx` | La zone de jeu et son pinceau |
| La fonction `dessiner` | Repeindre toute la zone de jeu |
| La fonction `tour` | Faire avancer le jeu d'un pas, puis redessiner |
| `setInterval` | Appeler `tour` en boucle |
| `addEventListener` | Installer un écouteur, pour réagir au clavier |

Demain, tu repartiras d'un fichier `jeu.js` vide pour construire ton Snake, avec ces mêmes briques.

## Garder une copie de ta journée

Avant de partir, copie ton dossier `mon-jeu` et nomme la copie `mon-jeu-jour2`.

## Défis

Fais tes défis dans une copie de ton dossier, par exemple `mon-jeu-defis`. Le tuto de demain part du
programme de la correction, sans les défis : s'ils sont dans `mon-jeu`, certaines consignes ne
tomberont plus juste.

1. Change la couleur du carré à chaque rebond. Indice : range la couleur dans une variable.
2. Fais grossir le carré quand tu appuies sur la touche Espace, dont le nom est `" "`. Indice :
   remplace `const taille = 20;` par `let taille = 20;`, puisque la taille va changer. Avec `const`,
   la console affiche une erreur dès que le programme essaie de la modifier.
3. Ajoute un deuxième carré, d'une autre couleur, qui se déplace tout seul en diagonale. Indice :
   donne-lui ses propres variables, `x2`, `y2`, `vx2` et `vy2`. Dessine-le dans `dessiner`, puis
   déplace-le et fais-le rebondir dans `tour`, comme le premier.

## La correction

Le dossier `correction` contient le programme tel qu'il doit être à la fin de la journée. Le dossier
`defis` contient une solution pour chaque défi, et les lignes ajoutées y sont signalées par un
commentaire `DÉFI`.

Si ton carré ne bouge pas, ouvre la console avec F12 : une erreur y est sûrement affichée, avec son
numéro de ligne.
