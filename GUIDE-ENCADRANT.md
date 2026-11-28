# Guide de l'encadrant

Ce guide s'adresse à l'adulte qui accompagne un stagiaire de 3e pendant la semaine du Snake. Les tutos
`TUTO.md` sont écrits pour l'élève, qui peut avancer seul. Ce guide vous donne ce qu'ils ne disent
pas : la préparation des postes, les points à reprendre au tableau, les erreurs les plus fréquentes et
les réponses aux défis.

## Avant le stage

Préparez le poste de l'élève la veille, pour que la première matinée soit consacrée au code.

1. Installer Visual Studio Code et un navigateur, Firefox ou Chrome.
2. Pour le bonus git du jour 1, installer Git, puis lui donner un nom et une adresse avec
   `git config --global user.name "Prénom"` et `git config --global user.email "adresse"`. Sans
   ce réglage, le bouton Valider de Visual Studio Code échoue avec un message en anglais.
3. Copier ce dépôt sur le poste, par un clonage git ou en téléchargeant l'archive ZIP depuis GitHub.
4. Ouvrir une correction, par exemple `jour-4-pomme-et-score/correction/index.html`, pour vérifier que
   le navigateur affiche bien le jeu.

Aucune connexion internet n'est nécessaire pendant la semaine, sauf pour le défi Piskel du jour 5.
Les polices du jour 4 sont fournies dans le dossier `assets/polices`.

## Conseils pour toute la semaine

**Faites taper le code plutôt que le copier-coller.** Les fautes de frappe sont l'occasion d'apprendre
à lire un message d'erreur.

Montrez la console du navigateur dès le jour 2, avec F12 puis l'onglet Console. Les erreurs s'y
affichent avec le nom du fichier et le numéro de la ligne. Quand l'élève vous appelle parce que « ça
ne marche pas », demandez-lui d'abord ce que dit la console.

Après chaque étape, faites changer une valeur : une couleur, une vitesse, une taille. L'élève vérifie
ainsi qu'il a compris le rôle de chaque ligne.

Chaque soir, l'élève copie son dossier `mon-jeu` en `mon-jeu-jour1`, `mon-jeu-jour2`, et ainsi de suite.
Il peut toujours revenir en arrière, et ces copies serviront aux captures d'écran du rapport. Le bonus
du jour 1 montre aussi comment enregistrer une version avec git depuis Visual Studio Code.

Les défis sont facultatifs. Ils occupent l'élève qui avance plus vite, sans retarder celui qui prend
son temps.

## Jour par jour

### Jour 1 : la page perso

Les notions du jour sont les balises HTML et les règles CSS. Insistez sur l'emboîtement des balises,
que l'on peut dessiner comme des boîtes rangées les unes dans les autres. Montrez l'inspecteur du
navigateur, qui permet d'essayer des couleurs en direct.

| Erreur fréquente | Ce qui se passe | Correction |
| --- | --- | --- |
| Fichier non enregistré | La page ne change pas | Ctrl+S, puis F5 |
| Balise non fermée | La suite de la page est mal affichée | Comparer avec la correction |
| Lien vers `style.css` mal écrit | La page reste blanche et sans style | Vérifier le nom du fichier |

### Jour 2 : le carré qui bouge

C'est la journée la plus dense, car toutes les bases du JavaScript arrivent ensemble. Au tableau,
dessinez le repère du canvas : l'origine en haut à gauche, et `y` qui augmente vers le bas. Les élèves
s'attendent à l'inverse.

Expliquez la boucle de jeu avec l'image du dessin animé : 60 images par seconde, chacune un peu
différente de la précédente. Faites varier le 16 de `setInterval` pour la rendre visible.

Le rebond replace le carré contre le bord avant d'inverser sa vitesse. Une version plus courte avec
`||` existe, mais elle laisse le carré trembler contre le mur quand l'élève appuie sur la flèche vers
ce mur. Le tuto utilise donc quatre `if` séparés.

| Erreur fréquente | Ce qui se passe | Correction |
| --- | --- | --- |
| `=` au lieu de `===` dans un `if` | La touche ne réagit pas comme prévu | `===` compare, `=` range |
| `dessiner();` oublié dans `tour` | Le carré ne bouge pas à l'écran | Ajouter l'appel |
| Majuscule oubliée, `arrowUp` | La touche ne fait rien | Le nom exact est `ArrowUp` |

### Jour 3 : le serpent

Deux nouveautés : le tableau et l'objet. Le serpent est une liste de cases, et chaque case est un
objet `{ x, y }`. Dessinez le serpent au tableau sur un quadrillage, avec les numéros de cases, puis
jouez un tour à la main : ajouter une tête devant, retirer la queue.

Faites retirer la condition anti-demi-tour, comme le propose le tuto, pour que l'élève comprenne
pourquoi elle existe.

| Erreur fréquente | Ce qui se passe | Correction |
| --- | --- | --- |
| Virgule oubliée entre deux cases du tableau | Erreur de syntaxe dans la console | Une virgule entre chaque objet |
| `serpent[1]` pris pour la tête | La tête est mal calculée | La tête est `serpent[0]` |

### Jour 4 : la pomme et le score

Le tirage au hasard se comprend mieux en faisant afficher les étapes dans la console :
`console.log(Math.random() * nbCases)`. Pour la croissance du serpent, rejouez au tableau un tour où
il mange : on ajoute la tête, mais on ne retire pas la queue.

La fonction `collision` introduit `return`. Montrez qu'une fonction peut répondre vrai ou faux, et
qu'elle s'arrête dès qu'elle répond.

`collision` compare la nouvelle tête à toutes les cases du serpent, y compris le bout de la queue qui
va pourtant se libérer pendant ce tour. Entrer dans la case que la queue quitte fait donc perdre. Ce
choix garde le code simple. Un élève qui le remarque peut le corriger en ignorant le dernier morceau
quand la tête n'arrive pas sur la pomme.

L'étape 3 fait découvrir les polices web. C'est l'occasion de parler de lisibilité : laissez l'élève
essayer Press Start 2P sur tout le texte de la page, il constatera vite que ce n'est pas lisible.
Parlez aussi des droits : une police est une création protégée, et les cinq polices proposées sont
sous licence OFL, qui autorise à les redistribuer avec le jeu.

Le texte dessiné dans le canvas ne suit pas le CSS : `ctx.font` doit nommer la police. Le navigateur
ne charge une police que lorsqu'un élément de la page s'en sert. Si l'élève utilise dans le canvas une
police qui n'apparaît nulle part dans la page, le premier texte dessiné retombe sur la police par
défaut. Le tuto évite ce piège en utilisant la même police pour le titre `h1` et pour « Perdu ! ». Pour
la même raison, le message de l'écran d'accueil du jour 5 reste en `sans-serif` : il est dessiné dès
l'ouverture de la page, avant que la police ait fini de charger.

| Erreur fréquente | Ce qui se passe | Correction |
| --- | --- | --- |
| Test de collision placé après `unshift` | Le serpent perd au premier tour | Tester avant d'ajouter la tête |
| `return` oublié après `finDePartie()` | « Perdu ! » est effacé aussitôt par le dessin du serpent | Ajouter `return` |
| Chemin de police mal écrit dans `@font-face` | Le titre reste en Arial, sans erreur | Vérifier `assets/polices/` et le nom du fichier |
| Nom de police différent entre `@font-face` et `font-family` | Même effet | Recopier le nom à l'identique |

### Jour 5 : finitions, démo et rapport

Le matin, l'élève habille son jeu avec les images du dossier `assets`. Si une image ne s'affiche pas,
la console signale presque toujours un fichier introuvable : le dossier `assets` n'a pas été copié
dans `mon-jeu`, ou le nom du fichier est mal écrit.

Le défi 2, les sons, demande des haut-parleurs ou un casque. Le tuto fournit et explique la fonction
`jouerNote` : l'élève doit trouver où l'appeler dans son jeu et choisir ses notes.

Prévoyez la démo en début d'après-midi, cinq minutes par élève. Le tuto lui demande de montrer son jeu,
d'expliquer un morceau de code et de raconter un bug. Gardez la fin d'après-midi pour le rapport.

Le bug du demi-tour, défi 4 du jour 3, est encore présent dans le jeu final. Si l'élève ne l'a pas
corrigé, proposez-le parmi les défis du matin : il risque de le rencontrer pendant sa démo.

## Réponses aux défis

Chaque défi codé a sa solution dans le dossier `defis` du jour, dans un dossier jouable. Les lignes
ajoutées y sont signalées par un commentaire `DÉFI`.

| Jour | Défi | Solution |
| --- | --- | --- |
| 1 | À propos de moi, image, survol, dégradé | `jour-1-ma-page/defis/` |
| 2 | Couleur au rebond, grossir, deuxième carré | `jour-2-un-carre-qui-bouge/defis/` |
| 3 | Tête colorée, serpent plus long, traverser les murs | `jour-3-le-serpent/defis/` |
| 3 | Le bug du demi-tour | `jour-3-le-serpent/defis/defi-4-trouve-le-bug/`, expliqué ci-dessous |
| 4 | Pomme hors du serpent, accélérer, rejouer, murs, deuxième police | `jour-4-pomme-et-score/defis/` |
| 5 | Les sons | `jour-5-finitions/defis/defi-2-sons/` |
| 5 | Le sprite dessiné avec Piskel | Ci-dessous |

### Le bug du demi-tour

Le serpent va vers la droite. L'élève appuie sur la flèche du haut, puis sur celle de gauche, plus vite
qu'un tour de jeu, qui dure 150 millisecondes.

1. La flèche du haut est acceptée, car le serpent ne descend pas. `dx` passe à 0 et `dy` à -1.
2. La flèche de gauche est testée avec `dx !== 1`. Comme `dx` vaut déjà 0, elle est acceptée aussi.
3. Au tour suivant, le serpent n'est jamais monté et part directement à gauche, dans son propre corps.

Le test compare la touche à la direction **demandée**, alors qu'il faudrait la comparer à la direction
**réellement prise** au dernier tour. Une correction consiste à mémoriser cette direction dans `tour` :

```js
let dernierDx = 1;
let dernierDy = 0;

// au début de la fonction tour
dernierDx = dx;
dernierDy = dy;

// dans l'écouteur du clavier, on teste la direction réellement prise
if (e.key === "ArrowUp" && dernierDy !== 1) { dx = 0; dy = -1; }
```

Les trois autres flèches suivent le même modèle, avec `dernierDx` ou `dernierDy`.

### Le sprite dessiné avec Piskel

Le site piskelapp.com fonctionne dans le navigateur, sans compte. Pour une nouvelle pomme, l'élève
règle la taille du dessin sur 20 pixels par 20 avec l'outil Resize, dessine, puis exporte en PNG. Le
fichier remplace `assets/pomme.png` dans son dossier `mon-jeu`. Le jeu n'a pas besoin d'être modifié,
car il charge l'image par son nom.

Le même principe vaut pour les autres images, à condition de garder leur taille : 20 pixels par 20
pour la pomme, le corps et les têtes, 400 par 400 pour le terrain.
