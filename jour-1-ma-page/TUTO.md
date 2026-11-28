# Jour 1 : ma page perso

Aujourd'hui, tu construis une page web à ton nom. Elle contiendra un emplacement prêt à accueillir ton
Snake, que tu programmeras les jours suivants. Tu vas découvrir deux des trois langages du web : le
HTML, qui décrit le contenu de la page, et le CSS, qui décrit son apparence.

À la fin de la journée, ta page affiche ton titre, la zone de jeu, un carré noir encadré où le jeu
viendra s'afficher, puis un score et une courte règle du jeu.

Si un mot t'échappe, retrouve-le dans
[les mots du stage](../README.md#les-mots-du-stage), à la fin du README.

## Préparer ton dossier

Si ce n'est pas déjà fait, copie d'abord [les fichiers du
stage](../README.md#récupérer-les-fichiers-du-stage) sur ton ordinateur : tu y trouveras chaque soir
la correction de la journée. Ensuite, tout se passe sur ton ordinateur, sans connexion internet. Tu
as besoin de deux logiciels : Visual Studio Code pour écrire le code, et un navigateur comme Firefox
ou Chrome pour voir le résultat.

1. Crée un dossier `mon-jeu` à un endroit facile à retrouver, par exemple sur le bureau.
2. Ouvre ce dossier dans Visual Studio Code avec le menu **File**, puis **Open Folder**. Si une
   fenêtre demande si tu fais confiance aux auteurs des fichiers, clique sur
   **Yes, I trust the authors** : c'est toi l'auteur.
3. Crée trois fichiers vides dans ce dossier : `index.html`, `style.css` et `jeu.js`. Pour chacun,
   passe la souris sur le nom du dossier, dans la colonne de gauche : de petites icônes
   apparaissent. Clique sur la première, **New File**, puis tape le nom complet du fichier avec son
   extension.

Ton dossier ressemble alors à ceci :

```
mon-jeu/
├── index.html   ← la page (structure)
├── style.css    ← l'apparence (couleurs, tailles)
└── jeu.js       ← le jeu (programme)
```

Pour voir ta page, ouvre `index.html` dans le navigateur par un double-clic. Chaque fois que tu
modifies un fichier, enregistre-le avec **Ctrl+S**, puis recharge la page avec **F5**. Si tu oublies
l'une des deux, tu ne verras pas ta modification.

## Étape 1 : la structure HTML

Dans `index.html`, tape le code suivant. Prends le temps de le taper plutôt que de le copier : c'est
en tapant qu'on apprend à lire du code.

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Mon jeu</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Le Snake de Léa</h1>
    <p>Mon stage de 3e chez IPEOS</p>
  </header>

  <main>
    <canvas id="jeu" width="400" height="400"></canvas>
    <p>Score : <span id="score">0</span></p>

    <section>
      <h2>Comment jouer</h2>
      <p>Utilise les flèches du clavier pour diriger le serpent.</p>
    </section>
  </main>

  <script src="jeu.js"></script>
</body>
</html>
```

Remplace « Léa » par ton prénom, enregistre, puis ouvre la page dans le navigateur. Tu vois ton titre
et deux lignes de texte. La zone de jeu est encore invisible, parce qu'elle n'a pas de couleur.

#### Ce qu'il faut comprendre

Le HTML est fait de **balises**. Elles vont presque toujours par paires : `<p>` ouvre un paragraphe
et `</p>` le ferme. Les balises s'emboîtent comme des boîtes rangées les unes dans les autres. Le
`<header>` contient le titre, le `<main>` contient le jeu, et le tout est rangé dans le `<body>`.

Le haut du fichier prépare la page sans rien afficher. `<!DOCTYPE html>` annonce une page web. Le
`<head>` contient ses réglages : `<meta charset="UTF-8">` permet d'afficher les accents, et
`<title>` donne le nom écrit dans l'onglet du navigateur.

Une balise peut porter des **attributs** : des précisions écrites dans la balise ouvrante, sous la
forme `nom="valeur"`. Ainsi, `lang="fr"` indique que la page est écrite en français.

La balise `<canvas>` crée la **zone de jeu**, un rectangle de 400 pixels sur 400 où le programme
dessinera. Canvas veut dire « toile » en anglais. L'attribut `id="jeu"` donne à cette zone un nom
unique, qui permettra au programme de la retrouver. Le `<span id="score">` porte lui aussi un nom,
parce que le programme y écrira ton score.

Les deux lignes `<link>` et `<script>` relient la page à tes deux autres fichiers : `style.css` pour
l'apparence et `jeu.js` pour le programme.

## Étape 2 : l'apparence en CSS

Dans `style.css`, tape :

```css
body {
  font-family: Arial, sans-serif;
  background-color: #1e1e2e;
  color: white;
  text-align: center;
}

h1 {
  color: #7fdbff;
}

canvas {
  background-color: black;
  border: 4px solid #7fdbff;
  border-radius: 8px;
}

section {
  max-width: 400px;
  margin: 20px auto;
}
```

Enregistre et recharge la page. Le fond devient sombre, le texte est centré, et la zone de jeu
apparaît en noir avec un cadre bleu clair aux coins arrondis.

#### Ce qu'il faut comprendre

Une règle CSS commence par le nom des éléments qu'elle vise, ici `body`, `h1`, `canvas` ou `section`.
Entre les accolades, chaque ligne donne une **propriété** et sa valeur, puis se termine par un
point-virgule. Par exemple, `color: white;` écrit le texte en blanc.

Une couleur s'écrit par son nom anglais, comme `white` ou `black`, ou par un code qui commence par
`#`. Le code `#7fdbff` mélange du rouge, du vert et du bleu : chaque paire de caractères donne la
quantité d'une de ces trois couleurs.

La règle `margin: 20px auto;` laisse 20 pixels au-dessus et au-dessous de la section, et calcule
automatiquement les marges de gauche et de droite pour la centrer.

## Étape 3 : personnaliser ta page

C'est ta page, elle doit te ressembler. Change le titre et le sous-titre, puis choisis tes couleurs.

Pour essayer des couleurs sans modifier ton fichier, fais un clic droit sur la page puis choisis
Inspecter. Les **outils du navigateur** s'ouvrent : c'est une fenêtre réservée aux développeurs.
Clique sur un élément, puis sur un carré de couleur dans la partie Styles (Règles dans Firefox) :
une palette apparaît et la page change en direct. Quand une couleur te plaît, recopie son code dans
`style.css`, car les essais faits dans les outils du navigateur disparaissent au rechargement.

## Garder une copie de ta journée

Avant de partir, copie ton dossier `mon-jeu` et nomme la copie `mon-jeu-jour1`. Tu continueras demain
dans `mon-jeu`. Si quelque chose casse, tu pourras toujours revenir à la version d'aujourd'hui.

#### Bonus : garder l'historique comme un développeur

Les développeurs ne gardent pas des copies de dossiers. Ils utilisent un outil appelé git, qui
garde l'historique de chaque version. Visual Studio Code sait s'en servir sans que tu aies à taper de
commande.

1. Clique sur l'icône **Source Control**, dans la barre de gauche.
2. Clique sur **Initialize Repository**. Cette étape ne se fait qu'une fois.
3. Écris un message qui décrit ton travail, par exemple « Ma page du jour 1 ».
4. Clique sur **Commit**. Si Visual Studio Code te demande de tout inclure, réponds **Yes**.

Si Visual Studio Code propose **Download Git**, ou affiche une erreur quand tu cliques sur
**Commit**, git n'est pas prêt sur cet ordinateur. Demande à ton encadrant, ou passe ce bonus : il
est facultatif.

Chaque soir, tu refais les étapes 3 et 4. Garde quand même ta copie de dossier, elle reste la
sauvegarde la plus simple.

## Défis

Les défis sont facultatifs. Fais-les si tu as terminé avant les autres ou si tu as envie d'aller plus
loin. Ceux du jour 1 se font directement dans `mon-jeu` : demain, tu repars de ta page telle qu'elle
est, défis compris.

1. Ajoute une section « À propos de moi » avec trois choses que tu aimes. Une liste s'écrit avec la
   balise `<ul>`, et chaque élément avec `<li>`.
2. Ajoute une image avec la balise `<img src="...">`. Range le fichier de l'image dans ton dossier
   `mon-jeu`. Tu peux prendre une image du dossier `assets`, qui range les images et les polices,
   dans les [fichiers du stage](../README.md#récupérer-les-fichiers-du-stage). L'attribut `src`
   donne le nom du fichier : `<img src="pomme.png">` affiche l'image `pomme.png`, rangée à côté de
   `index.html`.
3. Fais changer la couleur du titre quand la souris passe dessus, avec une règle `h1:hover`.
4. Remplace la couleur de fond par un dégradé. Dans la règle `body`, remplace la ligne
   `background-color` par `background: linear-gradient(#3b1e5e, #1e1e2e) fixed;`. Le dégradé va de
   la première couleur, en haut, à la seconde, en bas : choisis les tiennes. Le mot `fixed` étire le
   dégradé sur toute la fenêtre.

## La correction

Le dossier `correction` contient la page telle qu'elle doit être à la fin de la journée. Ouvre son
`index.html` dans le navigateur pour comparer avec la tienne. Le dossier `defis` contient une solution
pour chaque défi, et les lignes ajoutées y sont signalées par un commentaire `DÉFI` : une note
laissée dans le code pour les humains, que le navigateur ignore.

Regarde la correction seulement après avoir cherché. Quand ta page ne marche pas, compare-la ligne par
ligne avec celle de la correction : l'erreur est souvent une balise mal fermée ou un point-virgule
oublié.
