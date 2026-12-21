# Mise en page

Au-delà du Markdown, les diapositives comprennent des **instructions** : des lignes qui
commencent par `@`. Elles ne s'affichent jamais, mais changent la mise en page.

Les instructions écrites dans un bloc de code sont ignorées. Elles peuvent être précédées de 3
espaces au plus (avec 4, la ligne fait partie d'un bloc de code).

Les instructions `@for`, `@if` et `@let` répètent ou choisissent des lignes : voir
[Markdown](#/help/presentation-markdown).

## Arrière-plan : `@background`

```md
@background #fff image:12 #0004
```

Une liste de couleurs et d'images, séparées par des espaces, de la plus profonde à la plus
proche. Ici : un fond blanc, puis l'image 12, puis un voile noir transparent qui l'assombrit.

- Une couleur s'écrit `#rgb`, `#rgba`, `#rrggbb` ou `#rrggbbaa` (le dernier chiffre est la
  transparence).
- Une image peut être collée directement sur cette ligne, ou désignée par son adresse
  (`image:12`). Elle couvre toute la diapositive.

L'arrière-plan s'applique à cette diapositive **et aux suivantes**, jusqu'à ce qu'il soit
redéfini.

## Image flottante : `@float`

```md
@float right {
![schéma](image:12)
@}

Le texte passe à gauche de l'image.
```

Le contenu entre `@float right {` (ou `@float left {`) et `@}` flotte à droite (ou à gauche)
du contenu qui le suit. Il occupe au maximum la moitié de la largeur.

## Colonnes : `@columns`

```md
@columns 1fr 2fr {
À gauche

À droite
@}
```

Le contenu entre `@columns … {` et `@}` est réparti en colonnes. Ce qui est écrit entre
`@columns` et `{` donne la largeur des colonnes :

- `1fr 1fr` : deux colonnes égales ;
- `1fr 2fr` : la colonne de droite est deux fois plus large ;
- `repeat(3, 1fr)` : trois colonnes égales.

Chaque paragraphe, image ou liste est une case : séparez les cases par des lignes vides. Les
cases sont centrées.

Pour mettre plusieurs éléments dans la même case, entourez-les d'une boîte (`@{` et `@}`,
voir ci-dessous).

## Boîtes : `@{`

```md
@columns 1fr 1fr {
@{
### Avantages

- rapide
- simple
@}

@{
### Inconvénients

- fragile
@}
@}
```

Le contenu entre `@{` et `@}` forme une **boîte**. Une boîte peut contenir des titres, des
paragraphes, des listes, d'autres boîtes… Dans des colonnes, une boîte est **une seule case**.

Une boîte peut porter un ou plusieurs noms de classes, chacun précédé d'un point :
`@.important{` ou `@.jaune.grand{`. Leur apparence se définit avec `@class`.

## Classes CSS : `@class`

```md
@class .jaune {
  background: #ff0;
  padding: 1em;
  border-radius: .5em;

  h3 {
    margin-top: 0;
  }
}

@.jaune{
### Attention

Une boîte jaune.
@}
```

`@class` définit l'apparence d'une classe en CSS. Les règles imbriquées sont permises (ici, les
titres `###` dans les boîtes jaunes).

- Les règles s'appliquent à cette diapositive **et aux suivantes**, comme `@background`.
  Une nouvelle définition de la même classe remplace l'ancienne.
- Elles ne s'appliquent qu'à l'intérieur des diapositives : elles ne peuvent pas changer le
  reste de l'application.
- Pour une règle courte, une seule ligne suffit : `@class .rouge { color: red }`.
- Pour les tailles, utilisez `em`, ou `cqw`, `cqh`, `cqmin` (des pourcentages de la taille de
  la diapositive), mais **jamais** `vw` ni `vh` : ils dépendent de l'écran, et seraient faux
  dans les aperçus (voir [les unités](#/help/presentation-styles)).
- Attention aux accolades : une accolade dans un texte ou un commentaire CSS fausse le compte.
  Une `@class` qui n'est pas fermée avale la fin de la diapositive.

Pour changer l'apparence de **toutes** les diapositives (ou de toutes celles qui ont une
étiquette), utilisez plutôt les [styles](#/help/presentation-styles). Leur rubrique **Classes**
définit des classes une seule fois pour toute la présentation.

## Règles des conteneurs

- `@}` ferme le dernier conteneur ouvert (`@float`, `@columns` ou boîte).
- Un `@float` ou des `@columns` ne peuvent pas en contenir d'autres : un nouveau `@float` ou
  `@columns` ferme celui qui est ouvert.
- Les conteneurs qui ne sont pas fermés se terminent avec la diapositive.
- Une instruction mal écrite (`@float center {`, `@columns {`…) est ignorée.
