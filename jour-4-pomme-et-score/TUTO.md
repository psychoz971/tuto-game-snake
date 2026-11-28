# Jour 4 : la pomme et le score

Aujourd'hui, ton serpent devient un vrai jeu. À la fin de la journée, une pomme apparaît au hasard
dans la zone de jeu. Le serpent grandit chaque fois qu'il la mange, ton score s'affiche sous le jeu,
et la partie s'arrête si le serpent touche un mur ou se mord la queue.

Tu repars de ton dossier `mon-jeu` d'hier. Si tu ne l'as plus, copie les fichiers du dossier
`correction` du jour 3, dans les
[fichiers du stage](../README.md#récupérer-les-fichiers-du-stage).

Si un mot t'échappe, retrouve-le dans
[les mots du stage](../README.md#les-mots-du-stage), à la fin du README.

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

Pour tirer une case au hasard, le programme enchaîne trois calculs, appliqués ici à
un exemple :

| Calcul | Ce qu'il fait | Exemple |
| --- | --- | --- |
| `Math.random()` | Tire un nombre au hasard entre 0 et 1 | 0,47 |
| `Math.random() * nbCases` | Le multiplie par le nombre de cases | 9,4 |
| `Math.floor(...)` | L'arrondit à l'entier inférieur | 9 |

Le résultat est toujours un numéro de case entier, de la première à la dernière colonne.

Si tu affiches ces nombres dans la console, tu verras `0.47` et non 0,47 : en JavaScript, la virgule
des nombres s'écrit avec un point.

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
gauche, ou à droite, ou en haut, ou en bas. Il suffit qu'une seule de ces quatre situations soit
vraie. Le signe `>=` veut dire « supérieur ou égal à » : avec 20 cases numérotées de 0 à 19, une
tête en colonne 20 est déjà sortie.

Une fonction peut renvoyer une réponse à celui qui l'appelle, avec le mot `return`. Ici, `collision`
répond `true`, vrai, si la tête touche quelque chose, et `false`, faux, sinon. Dès qu'un `return`
est exécuté, la fonction s'arrête. Dans `tour`, le `return` sert à sortir tout de suite, pour ne pas
déplacer un serpent qui vient de perdre.

`clearInterval(boucle)` arrête la boucle de jeu créée par `setInterval`. C'est pour cela que tu avais
rangé la boucle dans une variable au jour 3. `fillText` écrit un texte dans la zone de jeu, et
`textAlign = "center"` le centre sur le point donné.

## Étape 3 : une police de jeu vidéo

Ton jeu fonctionne, mais son titre et son message « Perdu ! » utilisent encore les polices de
caractères ordinaires de l'ordinateur. Une police donne une grande
partie de son ambiance à un jeu. Tu vas en choisir une et l'embarquer dans ta page.

Commence par copier le dossier `assets` des [fichiers du
stage](../README.md#récupérer-les-fichiers-du-stage) en entier dans ton dossier `mon-jeu`. Il
contient les polices dans `assets/polices`, et les images dont tu te serviras demain.

Ouvre ensuite le fichier `assets/polices/apercu.html` dans le navigateur. Il montre cinq polices de
style jeu vidéo. Tape le titre de ton jeu dans la case : il s'affiche dans chacune d'elles.

| Police | Fichier | Son style |
| --- | --- | --- |
| Press Start 2P | `press-start-2p.ttf` | Les bornes d'arcade des années 80, très marquée |
| VT323 | `vt323.ttf` | Un vieux terminal d'ordinateur, fine |
| Pixelify Sans | `pixelify-sans.ttf` | Du pixel art moderne, la plus facile à lire |
| Orbitron | `orbitron.ttf` | Un style futuriste, comme dans l'espace |
| Bungee | `bungee.ttf` | Des capitales épaisses, idéales pour un titre ou « Perdu ! » |

L'exemple ci-dessous utilise Bungee. Si tu en choisis une autre, remplace partout `Bungee` par son
nom et `bungee.ttf` par son fichier, tous deux donnés dans le tableau. La page `apercu.html` les
écrit aussi en bleu au-dessus de chaque exemple.

Dans `ctx.font`, entoure d'apostrophes un nom qui contient un chiffre ou une espace, par exemple
`ctx.font = "32px 'Press Start 2P', sans-serif";`. Sans elles, le navigateur ignore toute la
ligne, taille comprise, et n'affiche aucune erreur.

En haut de `style.css`, ajoute :

```css
@font-face {
  font-family: "Bungee";
  src: url("assets/polices/bungee.ttf");
}
```

Dans la règle `h1`, ajoute la ligne `font-family` :

```css
h1 {
  font-family: "Bungee", sans-serif;
  color: #7fdbff;
}
```

Il reste le message de fin, que le programme écrit dans la zone de jeu. Dans la fonction
`finDePartie` de `jeu.js`, remplace la ligne `ctx.font = "32px sans-serif";` par :

```js
  ctx.font = "32px Bungee, sans-serif";
```

Recharge la page. Le titre s'affiche dans ta nouvelle police, et le message de fin aussi quand tu
perds.

#### Ce qu'il faut comprendre

La règle `@font-face` déclare une police : elle lui donne un nom avec `font-family` et indique où
trouver son fichier avec `src`. Ensuite, n'importe quelle règle peut utiliser ce nom. Comme le fichier
est rangé dans ton dossier, ta page n'a pas besoin d'internet pour l'afficher.

Après le nom de la police, `sans-serif` est une **police de secours**, une police de remplacement.
Si le fichier est introuvable, le navigateur prend une police ordinaire au lieu d'afficher n'importe
quoi. Une faute dans le chemin du fichier ne provoque donc pas d'erreur : le titre reste simplement
dans l'ancienne police.

Le texte dessiné dans la zone de jeu ne suit pas le CSS. C'est pourquoi `ctx.font` doit nommer la
police lui aussi. Le navigateur ne charge une police que lorsqu'une partie de la page s'en sert. Ici,
le titre l'utilise dès l'ouverture, si bien qu'elle est prête quand « Perdu ! » s'affiche.

Choisir une police, c'est aussi penser à la lecture. Une police très marquée convient à un titre ou à
un score, mais un paragraphe entier écrit avec elle devient pénible à lire. C'est pour cela que le
texte de ta page reste en Arial.

Enfin, une police est une création, protégée comme un dessin ou une musique. Les cinq polices
proposées sont sous licence OFL, qui autorise à les utiliser et à les partager avec ton jeu. Chacune
est accompagnée de son fichier de licence, qui doit rester à côté d'elle.

## Garder une copie de ta journée

Ton Snake est jouable. Copie ton dossier `mon-jeu` et nomme la copie `mon-jeu-jour4`. Demain matin,
tu l'habilleras avec les images du dossier `assets`.

## Défis

Fais tes défis dans une copie de ton dossier, par exemple `mon-jeu-defis`. Le tuto de demain part du
programme de la correction, sans les défis : s'ils sont dans `mon-jeu`, certaines consignes ne
tomberont plus juste.

1. Empêche la pomme d'apparaître sur le serpent.
2. Fais accélérer le serpent toutes les 5 pommes.
3. Permets de rejouer avec la touche Espace au lieu de recharger la page.
4. Pour les experts : ajoute des murs au milieu de la zone de jeu, décrits par une liste de cases.
5. Utilise une deuxième police pour afficher le score en grand.

### Indices

Lis l'indice d'un défi seulement si tu bloques.

**Défi 1.** Écris une fonction `surLeSerpent(x, y)` qui répond `true` si un morceau du serpent occupe
cette case, sur le modèle de la boucle `for` de `collision`. À la fin de `placerPomme`, si la pomme
est tombée sur le serpent, appelle de nouveau `placerPomme()` : elle tire une autre case.

**Défi 2.** Remplace `const boucle` par `let boucle`, puis arrête la boucle avec `clearInterval` et
relance-la avec un `setInterval` plus rapide.

**Défi 3.** Remplace `const boucle` par `let boucle`. Écris une fonction `nouvellePartie` qui remet
`serpent`, `dx`, `dy`, `pomme`, `score` et son affichage à leur valeur de départ, puis relance
`boucle = setInterval(tour, 150);`. Appelle-la quand on appuie sur Espace, mais seulement si la
partie est finie. Une variable `partieFinie`, mise à `true` dans `finDePartie`, te le dira.

**Défi 4.** Range les cases des murs dans une liste `murs`, comme le serpent. Dessine-les dans
`dessiner`, et ajoute-les aux collisions dans `collision`.

**Défi 5.** Déclare la deuxième police avec un second `@font-face`, puis ajoute dans `style.css` la
règle `#score { font-family: "VT323", monospace; font-size: 32px; }`. Le `#` vise l'élément dont
l'`id` est `score`, et `font-size` règle la taille du texte.

## La correction

Le dossier `correction` contient le programme tel qu'il doit être à la fin de la journée. Il
n'embarque que la police dont il se sert, dans son propre dossier `assets`. Le dossier `defis`
contient une solution pour chaque défi, et les lignes ajoutées y sont signalées par un commentaire
`DÉFI`.
