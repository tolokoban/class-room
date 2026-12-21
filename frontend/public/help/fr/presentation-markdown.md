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
- les listes entre crochets (`["Anne", "Bob"]`), dont on lit un élément par son numéro, à
  partir de 0 : `["Anne", "Bob"][1]` donne « Bob ». `1..5` est la liste des nombres de 1 à 5 ;
- les opérations `+`, `-`, `*`, `/` et `%` (le reste de la division), et les parenthèses.
  `+` colle les textes : `"Exercice " + (tagIndex("EXERCICE") + 1)` ;
- les comparaisons `==`, `!=`, `<`, `<=`, `>` et `>=`, et `&&` (et), `||` (ou), `!` (non) ;
- le choix `condition ? si vrai : si faux`. `0`, `""` et `[]` (la liste vide) sont faux, le
  reste est vrai ;
- `join(liste, séparateur)` : les éléments de la liste collés en un seul texte, séparés par le
  séparateur. `join(1..3, " | ")` donne « 1 | 2 | 3 » ;
- `split(texte, séparateur)` : la liste des morceaux du texte entre les séparateurs.
  `split("Anne,Bob", ",")` donne `["Anne", "Bob"]` ; avec `""`, la liste de ses caractères.
  Les morceaux sont toujours des textes, même s'ils ressemblent à des nombres ;
- `push(liste, élément)` : la liste avec l'élément ajouté à la fin. `push([1, 2], 3)` donne
  `[1, 2, 3]` ;
- `pop(liste)` : la liste sans son dernier élément. `pop([1, 2, 3])` donne `[1, 2]`.

Ces fonctions s'écrivent aussi après leur premier argument, avec un point : `cases.push(3)`,
`ligne.split(",")`, `notes.pop()`. Elles s'enchaînent : `[1].push(2).push(3)`. Pour une
liste `1..5`, ajoutez des parenthèses : `(1..5).join(", ")`.

`push` et `pop` ne modifient pas la liste : elles en donnent une nouvelle. Pour changer la
liste d'un nom, écrivez `@let cases = cases.push(3)`.

Une longue expression peut s'écrire sur plusieurs lignes : elle va de `${` jusqu'à son `}`.

```md
${slideIndex == slideCount - 1 ? "**Fin**" : "Page " + (slideIndex + 1)}
Exercice ${tagIndex("EXERCICE") + 1} sur ${tagCount("EXERCICE")}
```

Une expression incorrecte (un nom inconnu, une division par zéro, une accolade `}` oubliée…)
est remplacée par un **message d'erreur**, sur un fond de couleur, qui explique le problème :
« Erreur dans « ${3 * * 2} » : « * » est inattendu ici ». Les `${…}` du code (entre accents graves, ou dans
un bloc de code) ne sont jamais remplacés. Pour afficher `${…}` ailleurs, écrivez `\${…}`.

## Boucles, conditions et variables

Les lignes qui commencent par `@for`, `@if`, `@elif`, `@else`, `@let`, `@skip` ou `@end` ne
s'affichent pas : elles répètent, choisissent ou préparent les lignes qui les suivent, jusqu'au `@end`.

### Répéter : `@for`

```md
@for i in 1..10
- ${i} × 3 = ${3 * i}
@end
```

Les lignes entre `@for` et `@end` sont répétées pour chaque élément de la liste (ici, les
nombres de 1 à 10), qui s'appelle `i`. Avec deux noms, le premier est le numéro de l'élément,
à partir de 0 :

```md
@for numero, prenom in ["Anne", "Bob", "Chloé"]
${numero + 1}. ${prenom}
@end
```

### Sauter le premier ou le dernier tour : `@skip`

À l'intérieur d'une boucle, les lignes entre `@skip first` et `@end` sont affichées à chaque
tour, **sauf au premier** ; avec `@skip last`, sauf au dernier. C'est pratique pour mettre un
séparateur entre les éléments, mais pas avant le premier ni après le dernier :

```md
@for i in 1..3
## Question ${i}

@skip last
---
@end
@end
```

`@skip` s'applique à la boucle `@for` la plus proche qui l'entoure, même s'il est dans un `@if`.
En dehors d'une boucle, c'est une erreur.

### Choisir : `@if`

```md
@if slideIndex == 0
**Bienvenue !**
@elif slideIndex == slideCount - 1
**Merci de votre attention.**
@else
Page ${slideIndex + 1}
@end
```

Seules les lignes de la première condition vraie sont gardées ; celles de `@else` si aucune ne
l'est. `@elif` et `@else` sont facultatifs.

### Nommer une valeur : `@let`

```md
@let table = 7
@for i in 1..10
- ${i} × ${table} = ${i * table}
@end
```

`@let` donne un nom à une valeur, pour les lignes qui suivent. Si le nom existe déjà, sa valeur
est remplacée, même à l'intérieur d'une boucle : la nouvelle valeur reste après le `@end`.
Le nom de l'élément d'une boucle (`i` ci-dessus) existe aussi après son `@end`, avec sa
dernière valeur.

C'est ainsi qu'on accumule des valeurs, par exemple pour construire un tableau dont les
colonnes sont calculées :

```md
@let entete = "| × |"
@let separateur = "|---|"
@for j in 1..5
@let entete = entete + " " + j + " |"
@let separateur = separateur + "---|"
@end
${entete}
${separateur}
@for i in 1..5
@let cases = []
@for j in 1..5
@let cases = cases.push(i * j)
@end
| **${i}** | ${cases.join(" | ")} |
@end
```

Une ligne de tableau doit tenir sur **une seule ligne** : on la prépare dans un nom (un texte,
ou une liste avec `join()`), puis on l'affiche avec `${…}`. Pour repartir de zéro à chaque tour,
redonnez sa valeur de départ au début de la boucle, comme `@let cases = []` ci-dessus.

### Les règles à connaître

- Les instructions peuvent être **indentées** comme vous le voulez (pour les boucles
  imbriquées, ou à l'intérieur d'un élément de liste). Le contenu, lui, est recopié tel quel :
  écrivez-le comme du Markdown normal, sans le décaler (4 espaces en font du code).
- Les **lignes vides** et les instructions de [mise en page](#/help/presentation-layout) entre
  `@for` et `@end` sont répétées aussi. Pour faire une colonne par élément :

  ```md
  @columns 1fr 1fr 1fr {
  @for i in 1..3
  **Exercice ${i}**

  @end
  @}
  ```

- Une instruction incorrecte (un nom inconnu, un `@end` en trop ou qui manque…) est remplacée
  par un **message d'erreur**, sur sa propre ligne. Si c'est le `@end` qui manque, le contenu du
  bloc est quand même affiché. Pour afficher une ligne qui commence par `@for`, écrivez `\@for`.
- Les instructions dans un bloc de code ne sont jamais exécutées.

## Aller plus loin

- [Mise en page](#/help/presentation-layout) : arrière-plans, colonnes, images flottantes,
  boîtes et classes CSS.
- [Styles](#/help/presentation-styles) : les polices, tailles et couleurs des titres, et le
  CSS des pages, pour toute la présentation.
