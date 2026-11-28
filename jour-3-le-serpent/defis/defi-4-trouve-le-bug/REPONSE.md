# Réponse du défi 4 : le bug du demi-tour

Lis cette réponse seulement après avoir cherché. Le bug se trouve en relisant la fonction `tour` et
l'écouteur du clavier.

## Ce qui se passe

Le serpent va vers la droite. Tu appuies sur la flèche du haut, puis sur celle de gauche, plus vite
qu'un tour de la boucle de jeu, qui dure 150 millisecondes.

1. La flèche du haut est acceptée, car le serpent ne descend pas. `dx` passe à 0 et `dy` à -1.
2. La flèche de gauche est testée avec `dx !== 1`. Comme `dx` vaut déjà 0, elle est acceptée aussi.
   `dx` passe à -1 et `dy` à 0.
3. Au tour suivant, le serpent n'est jamais monté. Il part directement à gauche, dans son propre
   corps.

Le clavier peut changer `dx` et `dy` plusieurs fois entre deux tours. L'écouteur compare donc la
touche à la direction **demandée**, alors qu'il faudrait la comparer à la direction **réellement
prise** au dernier tour.

## La correction

Retiens la direction prise à chaque tour dans deux nouvelles variables, `dernierDx` et `dernierDy`,
et compare les flèches à ces deux variables. Le fichier `jeu.js` de ce dossier contient le programme
corrigé, avec les lignes ajoutées signalées par un commentaire `DÉFI`. Ouvre `index.html` dans le
navigateur pour vérifier que le demi-tour est devenu impossible.
