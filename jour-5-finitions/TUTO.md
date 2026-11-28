# Jour 5 : finitions, démo et rapport

C'est le dernier jour. Ce matin, tu habilles ton Snake avec de vraies images et tu lui ajoutes un
écran d'accueil. En début d'après-midi, tu présentes ton jeu à l'équipe. Tu termines par la partie de
ton rapport de stage qui raconte ce que tu as fait.

Tu repars de ton dossier `mon-jeu` d'hier. Si tu ne l'as plus, copie les fichiers du dossier
`correction` du jour 4, dans les
[fichiers du stage](../README.md#récupérer-les-fichiers-du-stage).

Si un mot t'échappe, retrouve-le dans
[les mots du stage](../README.md#les-mots-du-stage), à la fin du README.

## Le matin : habiller ton jeu

### Étape 1 : découvrir les images

Hier, en installant ta police, tu as copié le dossier `assets` dans ton dossier `mon-jeu`. Il contient
aussi les images du jeu, dessinées en pixel art :

| Fichier | Ce qu'il représente |
| --- | --- |
| `herbe.png` | Le terrain, de la taille de la zone de jeu |
| `pomme.png` | La pomme |
| `corps.png` | Un morceau du corps du serpent |
| `tete-haut.png`, `tete-bas.png`, `tete-gauche.png`, `tete-droite.png` | La tête, tournée dans les quatre directions |

Vérifie que ton dossier ressemble à ceci. S'il te manque les images (`corps.png`, `herbe.png`…),
copie le dossier `assets` complet des [fichiers du
stage](../README.md#récupérer-les-fichiers-du-stage) à la place du tien. C'est le cas si tu as copié
la correction du jour 4 : son dossier `assets` ne contient que les polices.

```
mon-jeu/
├── assets/
│   ├── polices/
│   ├── corps.png
│   ├── herbe.png
│   └── ...
├── index.html
├── style.css
└── jeu.js
```

### Étape 2 : charger les images

Juste sous la fonction `placerPomme`, ajoute :

```js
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
```

Rien ne change encore à l'écran. Les images sont chargées, mais le programme ne les dessine pas.

#### Ce qu'il faut comprendre

`new Image()` crée une image vide, et `src` lui indique le fichier à charger. Le signe `+` colle deux
textes l'un à l'autre : `"assets/" + "herbe.png"` donne `"assets/herbe.png"`, le chemin du fichier
depuis ton dossier `mon-jeu`.

La fonction `chargerImage` t'évite d'écrire ces trois lignes sept fois. Si une image ne s'affiche pas
tout à l'heure, regarde la console : elle signale un fichier introuvable quand le chemin ou le nom
est mal écrit.

### Étape 3 : dessiner avec les images

Remplace toute la fonction `dessinerCase` par ces deux fonctions :

```js
function dessinerImage(image, x, y) {
  ctx.drawImage(image, x * tailleCase, y * tailleCase);
}

function imageDeLaTete() {
  if (dx === 1) { return imageTeteDroite; }
  if (dx === -1) { return imageTeteGauche; }
  if (dy === -1) { return imageTeteHaut; }
  return imageTeteBas;
}
```

Remplace ensuite toute la fonction `dessiner` par :

```js
function dessiner() {
  ctx.drawImage(imageHerbe, 0, 0);
  dessinerImage(imagePomme, pomme.x, pomme.y);
  for (const morceau of serpent) {
    dessinerImage(imageCorps, morceau.x, morceau.y);
  }
  dessinerImage(imageDeLaTete(), serpent[0].x, serpent[0].y);
}
```

Recharge la page. Le serpent avance maintenant sur de l'herbe, il mange une vraie pomme et sa tête
regarde dans la direction où il va.

#### Ce qu'il faut comprendre

`drawImage(image, x, y)` colle une image dans la zone de jeu, son coin en haut à gauche placé au point
`(x, y)`. Les images du serpent et de la pomme font exactement la taille d'une case, et l'image de
l'herbe celle de toute la zone de jeu. Il n'y a donc rien à agrandir ni à réduire.

L'herbe remplace le fond noir : comme elle couvre toute la zone, elle efface aussi l'image précédente.

La fonction `imageDeLaTete` choisit la tête selon la direction. Elle s'arrête au premier `return`
exécuté. Si aucune des trois conditions n'est vraie, le serpent descend, et la dernière ligne renvoie
la tête tournée vers le bas.

Le corps est dessiné en entier, puis la tête est redessinée par-dessus la première case. L'ordre des
dessins compte : ce qui est dessiné en dernier passe devant.

### Étape 4 : un message de fin lisible

Sur l'herbe claire, le texte blanc « Perdu ! » se lit mal. Dans la fonction `finDePartie`, juste sous
la ligne `clearInterval(boucle);`, ajoute :

```js
  ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
```

Perds une partie exprès : le terrain s'assombrit derrière le message.

#### Ce qu'il faut comprendre

`rgba` décrit une couleur par sa quantité de rouge, de vert et de bleu, puis par son opacité. Une
opacité de 1 donne une couleur pleine, et 0 une couleur invisible. Avec 0,6, écrit `0.6` dans le
code, le noir est semi-transparent : on voit encore le terrain à travers, comme à travers des
lunettes de soleil.

### Étape 5 : un écran d'accueil

Pour l'instant, la partie démarre dès l'ouverture de la page. Ajoute un écran d'accueil qui attend que
le joueur soit prêt.

Repère les deux lignes qui précèdent l'écouteur du clavier :

```js
dessiner();
const boucle = setInterval(tour, 150);
```

Remplace-les par :

```js
let boucle;
ctx.fillStyle = "white";
ctx.font = "20px sans-serif";
ctx.textAlign = "center";
ctx.fillText("Appuie sur Entrée pour jouer", canvas.width / 2, canvas.height / 2);

document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && !boucle) {
    dx = 1; // le serpent part toujours vers la droite,
    dy = 0; // même si une flèche a été pressée avant
    dessiner();
    boucle = setInterval(tour, 150);
  }
});
```

Recharge la page. L'écran d'accueil s'affiche, et la partie commence quand tu appuies sur Entrée.

#### Ce qu'il faut comprendre

`let boucle;` crée la variable sans rien mettre dedans. Le point d'exclamation de `!boucle` veut dire
« non » : la condition se lit « si on appuie sur Entrée et que la boucle n'existe pas encore ». Une
fois la partie lancée, `boucle` contient la boucle de jeu, et un nouvel appui sur Entrée ne fait plus
rien.

Les lignes `dx = 1;` et `dy = 0;` remettent le serpent en route vers la droite au moment du départ.
Sans elles, une flèche pressée pendant l'écran d'accueil pourrait l'envoyer tout droit dans son propre
corps dès le premier tour.

L'écran d'accueil a un autre avantage. Le navigateur charge les images pendant que le joueur lit le
message, si bien qu'elles sont prêtes quand la partie commence.

Le message s'écrit ici dans une police ordinaire. Tu peux y mettre ta police de jeu vidéo, comme
pour le message de fin : `ctx.font = "20px Bungee, sans-serif";`.

### Étape 6 : un jeu qui te ressemble

Il te reste la fin de la matinée pour soigner ton jeu. Vérifie d'abord ta page : ton prénom dans le
titre, tes couleurs, et une règle du jeu à jour dans la section « Comment jouer ». Pense à y
indiquer la touche Entrée.

Choisis ensuite deux ou trois défis que tu n'as pas encore faits, parmi ceux qui vont avec ton jeu
d'aujourd'hui :

| Jour | Défis possibles |
| --- | --- |
| 3 | Défi 2, le serpent de six cases, et défi 4, le bug du demi-tour |
| 4 | Les cinq défis : pomme hors du serpent, accélérer, rejouer, murs, deuxième police |

Les défis 1 et 3 du jour 3 ne s'appliquent plus. La tête a maintenant sa propre image, et toucher un
bord fait perdre.

Les solutions partent du programme de leur jour. Recopie leurs lignes `DÉFI` dans ton jeu, mais là
où elles appellent `dessinerCase`, qui n'existe plus, dessine avec `ctx.fillStyle` et
`ctx.fillRect`, comme au jour 2.

## Le début d'après-midi : la démo

Tu as cinq minutes pour présenter ton jeu à l'équipe. Prépare ces trois moments :

1. Montrer ton jeu en jouant une partie.
2. Expliquer un morceau de code dont tu es fier, en l'affichant dans Visual Studio Code.
3. Raconter un bug que tu as rencontré, et comment tu l'as trouvé.

Fais ensuite jouer les autres stagiaires à ton jeu, et joue aux leurs.

## La fin d'après-midi : ton rapport de stage

Ta semaine fournit la matière de la partie « ce que j'ai fait » de ton rapport. Voici un plan
possible :

1. L'entreprise et le métier de développeur.
2. Les outils : Visual Studio Code, le navigateur et la console.
3. Les trois langages du web : le HTML pour le contenu, le CSS pour l'apparence et le JavaScript pour le
   programme.
4. Ton jeu, étape par étape, avec des captures d'écran. Tes copies `mon-jeu-jour1` à `mon-jeu-jour4`
   te permettent de refaire celles des jours précédents.
5. Une difficulté que tu as rencontrée, et comment tu l'as résolue.
6. Ce que tu retiens de ce stage.

Pour une capture d'écran sous Windows, appuie sur Windows + Maj + S, puis sélectionne la zone voulue.
La capture est copiée : colle-la dans ton rapport avec Ctrl+V.

## Emporter ton jeu

Avant de partir, garde ton jeu. Copie ton dossier `mon-jeu` sur une clé USB, ou compresse-le pour
te l'envoyer : fais un clic droit sur le dossier, puis choisis Compresser vers et Fichier ZIP. Sous
Windows 10, c'est Envoyer vers, puis Dossier compressé. Ton jeu marche sur n'importe quel
ordinateur, même sans internet : il suffit d'ouvrir `index.html`.

## Défis

1. Dessine ta propre image pour remplacer la pomme, par exemple une fraise ou une étoile.
2. Ajoute une note aiguë quand le serpent mange, et une note grave quand il perd.
3. Reprends un défi des jours précédents que tu n'as pas eu le temps de faire, parmi ceux de
   l'étape 6.

### Aide pour le défi 1 : dessiner une image

Le site [Piskel](https://www.piskelapp.com/p/create/sprite) permet de dessiner en pixel art dans le
navigateur, sans créer de compte. Il est en anglais, et une image y fait 32 pixels sur 32 au
départ. Voici le chemin :

1. Ouvre le lien. L'éditeur s'affiche directement.
2. Clique sur la deuxième icône de la colonne de droite, **Resize**. Tape 20 dans la
   première case : la seconde suit seule. Clique sur le bouton **Resize**.
3. Dessine avec le crayon, en haut de la colonne de gauche.
4. Clique sur la quatrième icône de la colonne de droite, **Export**. Choisis l'onglet **PNG**, puis
   clique sur **Download**.
5. Le fichier arrive dans ton dossier Téléchargements. Renomme-le, puis range-le dans ton dossier
   `assets` sous le nom `pomme.png`, à la place de l'ancienne.

Une image de 32 pixels déborderait de sa case : vérifie bien le 20 sur 20.

### Aide pour le défi 2 : fabriquer un son

Tu n'as besoin d'aucun fichier de son : le navigateur sait fabriquer des notes tout seul.

Un son, c'est de l'air qui vibre. Plus il vibre vite, plus la note est aiguë. Le nombre de vibrations
par seconde s'appelle la **fréquence**, et elle se mesure en hertz (Hz). Une note à 440 Hz vibre 440
fois par seconde : c'est le la que donne un diapason.

Pour jouer une note, le navigateur assemble trois pièces, reliées l'une à l'autre comme les câbles
d'une chaîne hi-fi :

| Pièce | Son rôle |
| --- | --- |
| L'oscillateur | Il vibre à la fréquence choisie et produit la note |
| Le volume | Il règle la force du son |
| La destination | Ce sont les haut-parleurs ou le casque |

Ces pièces vivent dans un `AudioContext`, l'atelier du son du navigateur. Le navigateur refuse de
jouer un son tant que le joueur n'a ni appuyé sur une touche, ni cliqué. C'est ce qui empêche une page
de se mettre à faire du bruit dès qu'on l'ouvre. Tu crées donc cet atelier au moment où le joueur
appuie sur Entrée.

Juste sous les lignes qui chargent les images, ajoute :

```js
let audio;

function jouerNote(frequence, duree) {
  const oscillateur = audio.createOscillator();
  const volume = audio.createGain();
  oscillateur.type = "square";
  oscillateur.frequency.value = frequence;
  volume.gain.value = 0.1;
  oscillateur.connect(volume);
  volume.connect(audio.destination);
  oscillateur.start();
  oscillateur.stop(audio.currentTime + duree);
}
```

Dans l'écouteur de la touche Entrée, juste au-dessus de `dessiner();`, ajoute ensuite :

```js
    audio = new AudioContext();
```

Lis la fonction `jouerNote` ligne par ligne :

- `createOscillator` et `createGain` fabriquent l'oscillateur et le volume.
- `type = "square"` donne un son carré, celui des consoles de jeu des années 80. Essaie aussi
  `"sine"`, `"triangle"` ou `"sawtooth"` : chacun a son timbre.
- `frequency.value` reçoit la fréquence de la note.
- `gain.value = 0.1` règle le volume à un dixième de la force maximale. Au-delà, le son devient vite
  désagréable dans un casque.
- Les deux `connect` branchent les câbles : l'oscillateur vers le volume, puis le volume vers la
  destination.
- `start` lance la note. `stop` l'arrête `duree` secondes plus tard, car `audio.currentTime` donne
  l'heure de l'atelier du son.

À toi de jouer maintenant. Écris `jouerNote(880, 0.1);` à l'endroit où le serpent mange la pomme :
c'est une note aiguë qui dure un dixième de seconde. Trouve ensuite où il perd, et joue une note grave
et plus longue. Pour choisir tes notes, garde ces repères en tête : vers 150 Hz le son est grave, à
440 Hz il est moyen, et à partir de 880 Hz il est aigu.

Si tu n'entends rien, vérifie d'abord le volume de l'ordinateur, puis regarde la console. Un message
qui contient `createOscillator` et `undefined` veut dire que `audio` est encore vide : la ligne
`audio = new AudioContext();` manque, ou elle n'est pas dans l'écouteur de la touche Entrée.

Pour aller plus loin, la documentation de référence des développeurs web, MDN, présente ces pièces en
français : <https://developer.mozilla.org/fr/docs/Web/API/Web_Audio_API>. Elle est écrite pour des
développeurs confirmés, alors ne t'inquiète pas si tout n'y est pas clair. Certaines de ses pages
sont encore en anglais. MDN n'emploie pas les mêmes mots que ce tuto : les pièces y sont des nœuds
(`AudioNode`), et l'atelier du son un contexte audio. La page de l'oscillateur,
<https://developer.mozilla.org/fr/docs/Web/API/OscillatorNode>, liste les types de son que tu peux
essayer, sauf `"custom"`, qui demande un réglage de plus et provoque une erreur.

## La correction

Le dossier `correction` contient le jeu final, avec sa propre copie des images et de la police. Le
dossier `defis` contient la solution du défi 2, et les lignes ajoutées y sont signalées par un
commentaire `DÉFI`. Le défi 1 n'a pas de solution unique : c'est ton dessin.
