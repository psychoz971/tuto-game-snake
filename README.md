# Programme ton Snake en cinq jours

Ce dépôt accompagne un stage d'observation de 3e. En cinq jours, tu construis ta propre page web avec
un Snake jouable : un serpent que tu diriges au clavier, qui grandit en mangeant des pommes et qui perd
s'il touche un mur ou sa propre queue.

Tu n'as besoin d'aucune connaissance en programmation pour commencer. Chaque journée a son tuto, à
suivre étape par étape, avec la correction et des défis pour aller plus loin.

![Le Snake terminé](jour-5-finitions/apercu.png)

## Le programme de la semaine

Chaque dossier correspond à une journée. Ouvre le `TUTO.md` du jour et suis-le dans l'ordre.

| Jour | Dossier | Ce que tu construis | Ce que tu découvres |
| --- | --- | --- | --- |
| 1 | [jour-1-ma-page](jour-1-ma-page/TUTO.md) | Ta page web, avec l'emplacement du jeu | HTML et CSS |
| 2 | [jour-2-un-carre-qui-bouge](jour-2-un-carre-qui-bouge/TUTO.md) | Un carré qui se déplace et rebondit | Variables, fonctions, boucle de jeu, clavier |
| 3 | [jour-3-le-serpent](jour-3-le-serpent/TUTO.md) | Un serpent qui avance sur une grille | Tableaux, objets, boucle `for` |
| 4 | [jour-4-pomme-et-score](jour-4-pomme-et-score/TUTO.md) | La pomme, le score, la fin de partie et ta police | Hasard, collisions, polices web |
| 5 | [jour-5-finitions](jour-5-finitions/TUTO.md) | Un jeu habillé d'images, ta démo, ton rapport | Images, écran d'accueil |

## Ce qu'il faut installer

Une fois les fichiers du stage copiés sur ton ordinateur, tout fonctionne sans connexion internet.
Il te faut deux logiciels :

- [Visual Studio Code](https://code.visualstudio.com/), pour écrire le code.
- Un navigateur, Firefox ou Chrome, pour voir le résultat.

L'extension Live Server de Visual Studio Code est facultative. Elle recharge la page toute seule chaque
fois que tu enregistres.

## Récupérer les fichiers du stage

Les corrections, les solutions des défis, les images et les polices sont rangées dans ce dépôt. Pour
t'en servir, copie-les d'abord sur ton ordinateur. Si ton encadrant a déjà mis un dossier
`tuto-game-snake-main` sur ton bureau, passe directement à la suite.

1. En haut de la page du dépôt, clique sur le bouton vert **Code**, puis sur **Download ZIP**.
2. Ouvre ton dossier Téléchargements. Fais un clic droit sur le fichier `tuto-game-snake-main.zip`, choisis
   **Extraire tout**, puis clique sur **Extraire**.
3. Déplace le dossier `tuto-game-snake-main` qui apparaît sur ton bureau.

Windows range souvent un second dossier `tuto-game-snake-main` à l'intérieur du premier. Ouvre-les jusqu'à
voir les dossiers `assets`, `jour-1-ma-page`, `jour-2-un-carre-qui-bouge`, et ainsi de suite : ce
sont les fichiers du stage. Tu y prendras les corrections, les images et les polices, mais tu ne
travailles pas dedans. Ton jeu, tu le construis dans ton propre dossier `mon-jeu`.

## Comment se servir de ce dépôt

Chaque dossier de journée contient trois choses :

| Élément | Son rôle |
| --- | --- |
| `TUTO.md` | Le tuto du jour, à suivre dans l'ordre |
| `correction/` | Ton jeu tel qu'il doit être à la fin de la journée |
| `defis/` | Une solution pour chaque défi codé, les lignes ajoutées signalées par `DÉFI` |

Pour voir une correction ou une solution fonctionner, ouvre son fichier `index.html` dans le
navigateur par un double-clic, dans ta copie des fichiers du stage. Sur la page GitHub, un clic sur
`index.html` montre seulement son code.

Tu travailles dans ton propre dossier `mon-jeu`, que tu crées au jour 1. Regarde la correction
seulement après avoir cherché : c'est en cherchant tes erreurs que tu apprends le plus.

## Les images et les polices

Le dossier `assets` contient les images du jeu : le terrain en herbe, la pomme, le corps du serpent
et sa tête dans les quatre directions. Elles ont été dessinées en pixel art spécialement pour ce stage,
à la taille exacte d'une case du jeu. Tu les utilises au jour 5.

Le dossier `assets/polices` contient cinq polices de style jeu vidéo : Press Start 2P, VT323,
Pixelify Sans, Orbitron et Bungee. Tu en choisis une au jour 4, en comparant leur rendu dans la page
`assets/polices/apercu.html`.

## L'encadrant

Le fichier [GUIDE-ENCADRANT.md](GUIDE-ENCADRANT.md) s'adresse à l'adulte qui accompagne le stage. Il
donne les points à expliquer chaque jour, les erreurs fréquentes et les réponses aux défis.

## Licence

Copyright (C) 2026 Laurent Vergerolle.

Ce dépôt est un logiciel libre, distribué sous la licence publique générale GNU, version 3 ou toute
version ultérieure (GPL-3.0-or-later). Le texte complet est dans le fichier [LICENSE](LICENSE). Cette
licence couvre le code, les tutos et les images.

Les polices du dossier `assets/polices` ne sont pas des créations de ce dépôt. Elles appartiennent à
leurs auteurs et sont distribuées sous la licence SIL Open Font License 1.1. Chaque police est
accompagnée de son fichier de licence, par exemple `bungee-OFL.txt`.
