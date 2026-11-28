# Programme ton Snake en cinq jours

Ce dépôt accompagne un stage d'observation de 3e. En cinq jours, tu construis ta propre page web
avec un Snake jouable : un serpent que tu diriges au clavier, qui grandit en mangeant des pommes et
qui perd s'il touche un mur ou sa propre queue.

Tu n'as besoin d'aucune connaissance en programmation pour commencer. Chaque journée a son tuto, à
suivre étape par étape, avec la correction et des défis pour aller plus loin.

![Le Snake terminé](jour-5-finitions/apercu.png)

## Le programme de la semaine

Chaque dossier correspond à une journée. Ouvre le `TUTO.md` du jour et suis-le dans l'ordre.

| Jour | Dossier | Ce que tu construis | Ce que tu découvres |
| --- | --- | --- | --- |
| 1 | [jour-1-ma-page](jour-1-ma-page/TUTO.md) | Ta page web, avec la zone de jeu | HTML et CSS |
| 2 | [jour-2-un-carre-qui-bouge](jour-2-un-carre-qui-bouge/TUTO.md) | Un carré qui se déplace et rebondit | Variables, fonctions, boucle de jeu, clavier |
| 3 | [jour-3-le-serpent](jour-3-le-serpent/TUTO.md) | Un serpent qui avance sur une grille | Listes, objets, boucle `for` |
| 4 | [jour-4-pomme-et-score](jour-4-pomme-et-score/TUTO.md) | La pomme, le score, la fin de partie et ta police | Hasard, collisions, polices web |
| 5 | [jour-5-finitions](jour-5-finitions/TUTO.md) | Un jeu habillé d'images, ta démo, ton rapport | Images, écran d'accueil, sons en défi |

## Ce qu'il faut installer

Une fois les fichiers du stage copiés sur ton ordinateur, tout fonctionne sans connexion internet.
Il te faut deux logiciels :

- [Visual Studio Code](https://code.visualstudio.com/), pour écrire le code.
- Un navigateur, Firefox ou Chrome, pour voir le résultat.

Visual Studio Code s'affiche en anglais. Le tuto écrit donc chaque menu et chaque bouton en gras,
tel que tu le vois à l'écran : **File**, puis **Open Folder** pour ouvrir un dossier.

## Récupérer les fichiers du stage

Les corrections, les solutions des défis, les images et les polices sont rangées dans ce dépôt. Pour
t'en servir, copie-les d'abord sur ton ordinateur. Si ton encadrant a déjà mis un dossier
`tuto-game-snake-main` sur ton bureau, passe directement à la suite.

1. En haut de la page du dépôt, clique sur le bouton vert **Code**, puis sur **Download ZIP**.
2. Ouvre ton dossier Téléchargements. Fais un clic droit sur le fichier `tuto-game-snake-main.zip`, choisis
   **Extraire tout**, puis clique sur **Extraire**.
3. Déplace le dossier `tuto-game-snake-main` qui apparaît sur ton bureau.

Windows range souvent un second dossier `tuto-game-snake-main` à l'intérieur du premier. Ouvre-les
jusqu'à voir les dossiers `assets`, `jour-1-ma-page`, `jour-2-un-carre-qui-bouge`, et ainsi de suite
: ce sont les fichiers du stage. Tu y prendras les corrections, les images et les polices, mais tu
ne travailles pas dedans. Ton jeu, tu le construis dans ton propre dossier `mon-jeu`.

## Comment se servir de ce dépôt

Chaque dossier de journée contient au moins ces trois éléments :

| Élément | Son rôle |
| --- | --- |
| `TUTO.md` | Le tuto du jour, à suivre dans l'ordre |
| `correction/` | Ton jeu tel qu'il doit être à la fin de la journée |
| `defis/` | Une solution pour chaque défi, les lignes ajoutées signalées par `DÉFI` |

Pour voir une correction ou une solution fonctionner, ouvre son fichier `index.html` dans le
navigateur par un double-clic, dans ta copie des fichiers du stage. Sur la page GitHub, un clic sur
`index.html` montre seulement son code.

La **correction** montre le jeu de toute une journée, alors qu'une **solution** répond à un seul
défi.

Tu travailles dans ton propre dossier `mon-jeu`, que tu crées au jour 1. Regarde la correction
seulement après avoir cherché : c'est en cherchant tes erreurs que tu apprends le plus.

## Les images et les polices

Le dossier `assets` contient les images du jeu : le terrain en herbe, la pomme, le corps du serpent
et sa tête dans les quatre directions. Elles ont été dessinées en pixel art spécialement pour ce
stage, à la taille exacte d'une case du jeu. Tu les utilises au jour 5.

Le dossier `assets/polices` contient cinq polices de style jeu vidéo : Press Start 2P, VT323,
Pixelify Sans, Orbitron et Bungee. Tu en choisis une au jour 4, en comparant leur rendu dans la page
`assets/polices/apercu.html`.

## L'encadrant

Le fichier [GUIDE-ENCADRANT.md](GUIDE-ENCADRANT.md) s'adresse à ton encadrant, l'adulte qui
t'accompagne pendant le stage. Il donne les points à expliquer chaque jour, les erreurs fréquentes
et les réponses aux défis.

## Et après ?

Tu as terminé ton Snake et tu veux aller plus loin ? Le tuto du
[Shoot'em up spatial](https://github.com/psychoz971/tuto-game-spaceshooter) est fait pour toi. En
cinq jours, tu y construis un jeu de tir spatial, avec des ennemis tirés au hasard, des météorites,
des bonus, trois boss et une animation de passage d'un monde à l'autre. Il part de ce que tu as appris
ici, et t'apprend à organiser un programme plus grand.

Tu peux aussi faire le [Casse-brique](https://github.com/psychoz971/tuto-game-brickbreaker), qui reprend les mêmes premiers jours avec un autre
jeu.

## Les mots du stage

Chaque mot nouveau est expliqué dans le tuto, le jour où il apparaît. Si tu l'as oublié,
retrouve-le ici, avec le jour où tu l'as rencontré.

| Mot | Ce qu'il veut dire | Jour |
| --- | --- | --- |
| Attribut | Une précision écrite dans une balise, sous la forme `nom="valeur"`, comme `id="jeu"` | 1 |
| Balise | Un mot entre chevrons, comme `<p>`, qui découpe la page HTML. Les balises vont presque toujours par paires : `<p>` ouvre, `</p>` ferme | 1 |
| Boucle de jeu | `setInterval`, qui appelle la fonction `tour` des dizaines de fois par seconde, sans jamais s'arrêter seule | 2 |
| Boucle `for` | Une boucle qui répète des instructions pour chaque élément d'une liste, ou en comptant, puis s'arrête | 3 |
| Commentaire | Une note pour les humains, que le navigateur ignore. En JavaScript, c'est la fin de ligne après `//` | 3 |
| Condition | Une question dont la réponse est vrai ou faux. `if` n'exécute son code que si elle est vraie | 2 |
| Console | L'onglet des outils du navigateur où s'affichent les messages et les erreurs de ton programme | 2 |
| Correction | Ton jeu tel qu'il doit être à la fin d'une journée, dans le dossier `correction` | 1 |
| Défi | Un exercice facultatif, en fin de journée. Sa **solution** est rangée dans le dossier `defis` | 1 |
| Dépôt | Un dossier de projet dont l'outil git garde l'historique, comme celui des fichiers du stage sur GitHub | 1 |
| Écouteur | Une fonction que le navigateur appelle chaque fois qu'un événement se produit. `addEventListener` l'installe | 2 |
| Événement | Ce que le navigateur signale à ton programme, comme une touche enfoncée : `keydown` | 2 |
| Fonction | Des instructions regroupées sous un nom. On l'appelle pour les exécuter, par exemple `dessiner();` | 2 |
| Liste | Des valeurs rangées dans l'ordre, entre crochets `[ ]`. Les développeurs disent aussi « tableau » | 3 |
| Message de fin | Le texte écrit dans la zone de jeu quand la partie s'arrête : « Perdu ! » | 4 |
| Nombre à virgule | Dans le code, la virgule s'écrit avec un point : 0,6 s'écrit `0.6` | 4 |
| Numéro | La place d'un élément dans une liste, ou d'un caractère dans un texte. Le premier porte le numéro 0 | 3 |
| Objet | Une boîte qui range plusieurs valeurs sous un même nom, entre accolades : `{ x: 10, y: 10 }` | 3 |
| Outils du navigateur | La fenêtre des développeurs, ouverte avec F12 ou par un clic droit puis Inspecter | 1 |
| Paramètre | Un nom écrit entre les parenthèses d'une fonction. Il reçoit la valeur donnée à chaque appel | 3 |
| Point | Il relie un nom à ce qui est rangé dedans : `canvas.width` se lit « la largeur (width) de canvas » | 2 |
| Police | Le dessin des lettres d'un texte. La police de secours, comme `sans-serif`, sert si la tienne est introuvable | 4 |
| Propriété | En CSS, un réglage d'apparence suivi de sa valeur, comme `color: white;` | 1 |
| Variable | Une boîte qui porte un nom et contient une valeur, créée avec `let` ou `const` | 2 |
| Zone de jeu | Le rectangle de 400 pixels sur 400 où le jeu se dessine. Son nom en HTML est `canvas` | 1 |

## Licence

Copyright (C) 2026 Laurent Vergerolle.

Ce dépôt est un logiciel libre, distribué sous la licence publique générale GNU, version 3 ou toute
version ultérieure (GPL-3.0-or-later). Le texte complet est dans le fichier [LICENSE](LICENSE). Cette
licence couvre le code, les tutos et les images.

Les polices du dossier `assets/polices` ne sont pas des créations de ce dépôt. Elles appartiennent à
leurs auteurs et sont distribuées sous la licence SIL Open Font License 1.1. Chaque police est
accompagnée de son fichier de licence, par exemple `bungee-OFL.txt`.
