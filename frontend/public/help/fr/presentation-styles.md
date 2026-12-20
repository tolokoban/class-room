# Styles

L'onglet **Styles** de l'éditeur définit l'apparence de **toute la présentation** : les titres
et les pages. Ainsi, vous ne répétez pas la même mise en forme sur chaque diapositive.

L'onglet est divisé en deux :

- à gauche, l'**arbre des styles** : le style **Par défaut**, puis les styles appliqués selon
  les [étiquettes](#/help/presentation-editor) des diapositives ;
- à droite, le **détail** de l'élément sélectionné dans l'arbre.

Chaque style contient deux rubriques :

- **Titres** : les cinq niveaux de titres, de `#` à `#####`, avec un aperçu de chacun ;
- **Page** : le CSS du conteneur des diapositives.

Toutes les modifications s'affichent immédiatement dans les aperçus de la colonne de gauche.

## Le style « Par défaut »

Il s'applique à toutes les diapositives. Il est toujours en premier dans l'arbre.

## Les titres

Cliquez sur un titre de la rubrique **Titres** pour régler :

- la **police** et la **taille** (en pourcentage de la taille du texte de la diapositive) ;
- la **mise en forme** : gras, italique, souligné, barré ;
- la **couleur du texte** et la **couleur du fond** ;
- la **marge intérieure** (haut et bas, gauche et droite) et la **marge extérieure** (haut, bas),
  en `em` : 1 em est la hauteur du texte du titre ;
- la **numérotation** : aucune, `1`, `a`, `A`, `i` ou `I`. Elle est la même pour toutes les
  diapositives : elle ne se règle que dans le style « Par défaut ».

Un champ laissé vide prend la valeur par défaut. Dans un style par étiquettes, il prend la
valeur du dernier style au-dessus qui s'applique à la diapositive, sinon celle de « Par défaut ».

Le bouton **Réinitialiser** remet toutes les valeurs du titre par défaut.

## La page

Cliquez sur **Page** pour écrire du **CSS** appliqué au conteneur de la diapositive : l'élément
qui porte l'arrière-plan. C'est l'endroit idéal pour choisir une police, une couleur de texte ou
un fond pour toute la présentation.

L'éditeur colore le CSS et propose les propriétés et leurs valeurs pendant que vous tapez. Pour
afficher les propositions à tout moment, appuyez sur **Ctrl + Espace**.

```css
font-family: Georgia, serif;
color: #224;
background: #fffbe8;
```

### Atteindre le contenu de la diapositive

Les règles imbriquées commencent par `&`. Elles atteignent les éléments à l'intérieur de la
diapositive :

```css
/* Le contenu : marges autour du texte. */
& > div {
  padding: 2em 4em;
}

/* Tous les paragraphes. */
& p {
  text-align: justify;
}

/* Les boîtes de classe « jaune » (voir @class). */
& .jaune {
  border: 2px solid orange;
}
```

Les marges autour du texte et sa taille sont définies sur le contenu (`& > div`), pas sur le
conteneur : pour les changer, utilisez une règle imbriquée comme ci-dessus.

### Ce qui l'emporte

- Le CSS de chaque style qui s'applique à une diapositive est ajouté dans l'ordre de l'arbre :
  le dernier l'emporte.
- L'arrière-plan défini dans une diapositive avec `@background` l'emporte sur le CSS de la page.
- Les classes définies dans une diapositive avec `@class` s'appliquent après les styles.

Le bouton **Réinitialiser** efface le CSS de la page de ce style.

## Les styles par étiquettes

Un style par étiquettes s'ajoute au style « Par défaut », mais seulement sur certaines
diapositives. Par exemple, un style `+EXERCICE` peut afficher les titres des exercices en vert.

### Ajouter un style

1. Cliquez sur **Ajouter un style**, en bas de l'arbre.
2. Choisissez une ou plusieurs étiquettes. Cliquez sur une étiquette pour inverser son signe :
   - `+ÉTIQUETTE` : la diapositive doit avoir cette étiquette ;
   - `-ÉTIQUETTE` : la diapositive ne doit pas l'avoir.
3. Validez avec **Ajouter**.

Le style s'applique aux diapositives qui ont **toutes** les étiquettes `+` et **aucune** des
étiquettes `-`. Par exemple, `+EXERCICE -CORRECTION` s'applique aux exercices, mais pas à leurs
corrections.

Deux styles ne peuvent pas avoir les mêmes étiquettes.

### Ordre des styles

Les styles s'appliquent de haut en bas : quand deux styles règlent la même valeur, celui du
bas l'emporte. **Faites glisser** un style (par son en-tête) pour changer sa place. Le style
« Par défaut » reste toujours en premier.

### Supprimer un style

Ouvrez le style dans l'arbre, puis cliquez sur **Supprimer ce style**, en bas de sa rubrique.
