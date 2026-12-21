# Écrire une diapositive

Le contenu d'une diapositive s'écrit en **Markdown** dans l'onglet **Diapositive** de
l'éditeur. L'aperçu, dans la colonne de gauche, se met à jour pendant que vous tapez.

La taille du texte dépend uniquement de la taille de la diapositive, jamais de son contenu :
une diapositive s'affiche de la même façon sur tous les écrans. Si le contenu est trop long, la
diapositive défile.

## Le Markdown de base

Séparez les paragraphes par une ligne vide.

```md
# Titre
## Sous-titre
### Petit titre

**gras**, _mis en évidence_, ~~barré~~, `code`
[un lien](https://example.org)

- élément
- autre élément

1. premier
2. deuxième

> citation

| A   | B   |
| --- | --- |
| 1   | 2   |
```

- Le texte mis en évidence (`_mot_` ou `*mot*`) n'est pas en italique : il est surligné, comme
  avec un marqueur fluo. Seuls les titres peuvent être en italique.
- Les citations (`> …`) s'affichent avec une police à empattements.
- Les liens vers d'autres sites s'ouvrent dans un nouvel onglet.
- Les blocs de code s'écrivent entre deux lignes de trois accents graves (` ``` `).

## Les images

Chaque présentation a ses propres images, affichées dans la colonne à droite du texte.

Pour ajouter une image :

- **collez-la** (Ctrl + V) directement dans le texte : elle est placée au curseur ;
- ou **déposez** un fichier image sur le texte ;
- ou utilisez le bouton **Ajouter des images** de la colonne des images, puis
  **double-cliquez** sur une image pour l'insérer au curseur.

Une image insérée s'écrit ainsi : `![description](image:12)`, où `12` est son numéro.
Écrivez une courte description entre les crochets : elle est lue par les lecteurs d'écran.

Un clic droit sur une image de la colonne permet de l'afficher en grand, de la remplacer
(**Mettre à jour**) ou de la supprimer. Seules les images qu'aucune diapositive ni aucun
[style](#/help/presentation-styles) n'utilise peuvent être supprimées.

### Taille et style d'une image

Ajoutez du CSS entre accolades, juste après l'image (sans espace) :

```md
![schéma](image:12){width: 10em}
![photo](image:13){width: 50%; border-radius: .5em}
```

L'unité `em` correspond à la hauteur du texte de la diapositive.

## Les titres

Les titres s'écrivent avec des `#` en début de ligne : `#` pour le plus grand, jusqu'à
`#####` pour le plus petit.

### Numérotation

Les titres sont numérotés automatiquement dans **toute la présentation** : `1.`, `1.1`, `1.2`,
`2.`, `2.1`… Par défaut, seuls les titres `#` et `##` sont numérotés. Vous pouvez changer la
numérotation de chaque niveau (aucune, `1`, `a`, `A`, `i` ou `I`) dans les
[styles](#/help/presentation-styles).

Un nouveau titre recommence la numérotation des niveaux en dessous de lui.

### Continuer une section sur plusieurs diapositives

Pour continuer une section sur la diapositive suivante, **répétez ses titres en haut** de la
diapositive. Ils gardent leur numéro et s'affichent en petit, comme un fil d'Ariane :

```md
# Les fractions

## Additionner

Suite de l'explication…
```

Si `# Les fractions` et `## Additionner` sont déjà les titres en cours, ils ne sont pas
numérotés à nouveau.

### L'en-tête de la diapositive

Les titres placés tout en haut de la diapositive (avant tout paragraphe, image ou liste)
restent en haut. Le reste du contenu est centré verticalement dans l'espace restant.

## Les numéros des diapositives

Un texte `${…}` est remplacé par la valeur de l'expression entre les accolades. Par exemple,
`Page ${slideIndex + 1} / ${slideCount}` affiche « Page 3 / 12 » sur la troisième diapositive.
Cela fonctionne aussi dans les calques Markdown des [styles](#/help/presentation-styles) :
c'est pratique pour numéroter toutes les pages d'un coup.

Les valeurs disponibles (comme les variables CSS des styles, sans le `--`) :

- `slideIndex` : le numéro de la diapositive, **à partir de 0** ;
- `slideCount` : le nombre de diapositives ;
- `tagIndex("ÉTIQUETTE")` : son numéro parmi les diapositives qui ont cette étiquette,
  à partir de 0, ou `-1` si elle ne l'a pas ;
- `tagCount("ÉTIQUETTE")` : le nombre de diapositives qui ont cette étiquette.

Seules les diapositives **activées** comptent, les activités comprises.

Dans une expression, vous pouvez utiliser :

- les nombres (`2`, `0.5`) et les textes entre guillemets (`"Bravo !"`), qui peuvent contenir
  du Markdown ;
- les opérations `+`, `-`, `*`, `/` et `%` (le reste de la division), et les parenthèses.
  `+` colle les textes : `"Exercice " + (tagIndex("EXERCICE") + 1)` ;
- les comparaisons `==`, `!=`, `<`, `<=`, `>` et `>=`, et `&&` (et), `||` (ou), `!` (non) ;
- le choix `condition ? si vrai : si faux`. `0` et `""` sont faux, le reste est vrai.

Une longue expression peut s'écrire sur plusieurs lignes : elle va de `${` jusqu'à son `}`.

```md
${slideIndex == slideCount - 1 ? "**Fin**" : "Page " + (slideIndex + 1)}
Exercice ${tagIndex("EXERCICE") + 1} sur ${tagCount("EXERCICE")}
```

Une expression incorrecte (un nom inconnu, une division par zéro…) reste affichée telle
quelle : vous voyez tout de suite l'erreur. Les `${…}` du code (entre accents graves, ou dans
un bloc de code) ne sont jamais remplacés. Pour afficher `${…}` ailleurs, écrivez `\${…}`.

## Aller plus loin

- [Mise en page](#/help/presentation-layout) : arrière-plans, colonnes, images flottantes,
  boîtes et classes CSS.
- [Styles](#/help/presentation-styles) : les polices, tailles et couleurs des titres, et le
  CSS des pages, pour toute la présentation.
