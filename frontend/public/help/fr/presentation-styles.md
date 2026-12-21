# Styles

L'onglet **Styles** de l'éditeur définit l'apparence de **toute la présentation** : les titres
et les pages. Ainsi, vous ne répétez pas la même mise en forme sur chaque diapositive.

L'onglet est divisé en deux :

- à gauche, l'**arbre des styles** : le style **Par défaut**, puis les styles appliqués selon
  les [étiquettes](#/help/presentation-editor) des diapositives ;
- à droite, le **détail** de l'élément sélectionné dans l'arbre.

Chaque style contient cinq rubriques :

- **Arrière-plan** : des calques de couleur, d'image ou de texte, sous le contenu des diapositives ;
- **Titres** : les cinq niveaux de titres, de `#` à `#####`, avec un aperçu de chacun ;
- **Page** : le CSS du conteneur des diapositives ;
- **Classes** : le CSS de vos propres classes, comme le ferait `@class` dans une diapositive ;
- **Overlay** : des calques au-dessus du contenu des diapositives (un logo, par exemple).

Toutes les modifications s'affichent immédiatement dans les aperçus de la colonne de gauche.

## Le style « Par défaut »

Il s'applique à toutes les diapositives. Il est toujours en premier dans l'arbre.

## L'arrière-plan et l'overlay

Ces deux rubriques empilent des **calques** sur toute la diapositive :

- ceux de l'**Arrière-plan** sont **sous** le contenu : un fond dégradé, une photo, un cadre… ;
- ceux de l'**Overlay** sont **au-dessus** du contenu : un logo dans un coin, un filigrane…
  Ils ne gênent pas les clics : les liens et les boutons de la diapositive restent utilisables.

### Ajouter un calque

- **Couleur** : un calque blanc, dont vous choisissez ensuite la couleur ;
- **Image** : choisissez une image déjà dans la présentation ;
- **Importer** : choisissez un fichier sur votre ordinateur ;
- **Markdown** : un calque de texte, écrit en markdown comme une diapositive ;
- ou **collez** une image (Ctrl + V) n'importe où dans la page (sauf dans un champ de saisie).

Les images importées ou collées sont ajoutées aux images de la présentation. Une image utilisée
par un calque ne peut pas être supprimée, comme celles des diapositives.

### L'ordre des calques

Le **premier** calque de la liste est **devant** les autres. Les flèches le font avancer ou
reculer d'un cran. La corbeille le supprime.

### Les réglages d'un calque

- **Couleur**, ou **Changer d'image** pour prendre une autre image de la présentation ;
- **Ajustement de l'image** :
  - **Couvrir** (par défaut) : l'image remplit tout le calque, quitte à être rognée ;
  - **Contenir** : l'image est entière dans le calque, quitte à laisser des bords vides ;
  - **Étirer** : l'image prend exactement la taille du calque, quitte à être déformée ;
- **Opacité** : de 0 % (invisible) à 100 % (par défaut) ;
- **Position** (gauche, haut, droite, bas) et **Taille** (largeur, hauteur), comme en CSS.
  Les unités sont `%`, `cqw`, `cqh`, `cqmin` et `cqmax` (voir « Les unités », plus bas).

### Les calques Markdown

Sa **largeur** et sa **hauteur** peuvent aussi être `auto` (dans la liste des unités) : le calque
prend alors la taille de son contenu. Comme pour une taille donnée, il est placé depuis la gauche
(ou le haut), sauf si seule la droite (ou le bas) est remplie.

En plus de l'opacité, de la position et de la taille, un calque **Markdown** a deux onglets :

- **Contenu** : le texte du calque, en markdown (titres, listes, images `image:12`…) ;
- **Style** : le CSS de l'élément du calque, comme pour la **Page** : par exemple
  `color: white; font-size: 3cqh; padding: 1em;`, ou des règles imbriquées avec `&`.
  Les classes définies dans la rubrique **Classes** s'appliquent aussi à son contenu.

Le contenu peut afficher les numéros de la diapositive, avec `${…}` : `Page ${slideIndex + 1}`
(voir [les numéros des diapositives](#/help/presentation-markdown)).

L'interrupteur **Accepter les clics** (désactivé par défaut) décide si le calque reçoit les clics.
Désactivé, le calque les laisse passer : on clique sur ce qui est dessous, même dans l'**Overlay**.
Activé, il les garde : ses liens sont utilisables.

Un champ vide prend sa valeur par défaut : `0` pour la position, `100%` pour la taille. Ainsi,
sans réglage, le calque couvre toute la diapositive. Sur chaque axe :

- sans **largeur**, le calque va de **gauche** à **droite** ;
- avec une **largeur**, il part de la **gauche**… sauf si seule la **droite** est remplie :
  il est alors placé depuis la droite. De même pour la hauteur, le haut et le bas.

Par exemple, un logo en bas à droite : **Droite** `2 cqmin`, **Bas** `2 cqmin`, **Largeur**
`10 cqw`, **Hauteur** `10 cqh`, et l'ajustement **Contenir**.

### Dans un style par étiquettes

Les calques d'un style par étiquettes s'**ajoutent au-dessus** de ceux des styles qui le
précèdent : ils ne les remplacent pas. Pour masquer l'arrière-plan du style « Par défaut »,
ajoutez un calque opaque qui couvre toute la diapositive.

L'arrière-plan défini dans une diapositive avec `@background` est au-dessus des calques de
l'arrière-plan, mais sous le contenu et l'overlay.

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

### Le centrage vertical

Au-dessus de l'éditeur, l'interrupteur **Auto centrage vertical** (activé par défaut) centre
verticalement le contenu des diapositives dans l'espace laissé libre sous les titres : le fil
d'Ariane et les titres du haut (`#`, `##`…) restent toujours en haut. Désactivez-le pour que le
contenu commence juste sous les titres.

Dans une couche, l'interrupteur montre d'abord la valeur du style par défaut : changez-le pour
que les diapositives de cette couche fassent autrement.

### Les unités

Une diapositive s'affiche en grand pendant la présentation, mais aussi en petit dans les
aperçus de l'éditeur, de la liste des présentations ou de l'export. Pour qu'elle ait le même
aspect partout, les tailles doivent dépendre de la **diapositive**, jamais de l'écran :

- `em` : relatif à la taille du texte, qui dépend elle-même de la taille de la diapositive.
  C'est l'unité à préférer ;
- `cqw` et `cqh` : 1 % de la **largeur** et de la **hauteur** de la diapositive ;
- `cqmin` et `cqmax` : 1 % de son plus **petit** et de son plus **grand** côté ;
- `%` : relatif à l'élément parent, comme d'habitude en CSS.

```css
/* Une bordure qui fait toujours 1 % du plus petit côté de la diapositive. */
border: 1cqmin solid #224;
```

N'utilisez **jamais** les unités `vw`, `vh`, `vmin` ou `vmax` : elles dépendent de la taille de
l'écran, pas de celle de la diapositive. Le résultat serait faux dans les aperçus, et
différent d'un écran à l'autre. Évitez aussi les `px`, qui ne suivent pas la taille de la
diapositive.

### Une image de fond

Les images de la présentation (celles de la colonne des images de l'onglet **Diapositive**)
peuvent servir de fond, après `background:` ou `background-image:` :

- **Collez** une image (Ctrl + V) : elle est ajoutée aux images de la présentation, et son
  adresse est écrite au curseur. Pendant l'envoi, un commentaire `/* Envoi de… */` la remplace.
- Ou appuyez sur **Tab** pour **choisir** une image déjà dans la présentation. Quand c'est
  possible, l'indication « Tab : choisir une image » s'affiche après le curseur : juste après
  les deux-points, une virgule ou une espace, et seulement si la présentation a des images.
  Ailleurs, **Tab** indente le texte, comme d'habitude.

L'image s'écrit `url(image:12)`, où `12` est son numéro :

```css
background: url(image:12) center / cover no-repeat;
```

Une image utilisée par un style ne peut pas être supprimée, comme celles des diapositives.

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

### Les variables des diapositives

Chaque diapositive définit des **variables CSS**, utilisables dans tous les CSS des styles
(page, classes, calques Markdown) :

- `--slide-index` : le numéro de la diapositive, **à partir de 0** ;
- `--slide-count` : le nombre de diapositives ;
- `--tag-ÉTIQUETTE-index` : son numéro parmi les diapositives qui ont l'étiquette `ÉTIQUETTE`,
  à partir de 0. Il n'existe que sur ces diapositives ;
- `--tag-ÉTIQUETTE-count` : le nombre de diapositives qui ont l'étiquette `ÉTIQUETTE`.

Seules les diapositives **activées** comptent, les activités comprises : ce sont les numéros
du diaporama. Une diapositive désactivée prend le numéro qu'elle aurait si elle était activée.

Dès que vous tapez `--`, l'éditeur propose ces variables, avec les étiquettes de la présentation.

Ce sont des **nombres** : utilisez-les dans `calc()`. Pour les afficher, passez par un
compteur :

```css
/* « Page 3 / 12 » en bas à droite. */
counter-reset: page calc(var(--slide-index) + 1) total var(--slide-count);
&::after {
  content: "Page " counter(page) " / " counter(total);
  position: absolute;
  right: 1em;
  bottom: 1em;
}
```

Dans un style `+CHAPITRE`, une règle avec un point par diapositive de l'étiquette, et une
flèche sur celui de la diapositive affichée :

```css
/* La règle : les points sont répartis sur sa hauteur. */
&::after {
  content: "";
  position: absolute;
  right: 1em;
  top: 10%;
  width: 1em;
  height: 80%;
  background: radial-gradient(circle, currentColor 25%, transparent 30%) top / 1em
    calc(100% / var(--tag-CHAPITRE-count)) repeat-y;
}

/* La flèche, devant les calques de l'arrière-plan. */
&::before {
  content: "▶";
  position: absolute;
  z-index: 1;
  right: 2.2em;
  top: calc(10% + 80% * (var(--tag-CHAPITRE-index) + 0.5) / var(--tag-CHAPITRE-count));
  translate: 0 -50%;
}
```

### Ce qui l'emporte

- Le CSS de chaque style qui s'applique à une diapositive est ajouté dans l'ordre de l'arbre :
  le dernier l'emporte.
- L'arrière-plan défini dans une diapositive avec `@background` l'emporte sur le CSS de la page,
  et sur les calques de l'**Arrière-plan**.
- Les classes définies dans une diapositive avec `@class` s'appliquent après les styles.
- Pour le centrage vertical, la dernière couche qui le change l'emporte.

## Les classes

La rubrique **Classes** définit des classes CSS pour toutes les diapositives du style, sans
répéter le même `@class` dans chacune d'elles.

1. Ouvrez la rubrique **Classes** du style.
2. Tapez le **nom** de la classe, **sans le point** : `jaune`, pas `.jaune`. Il contient des
   lettres, des chiffres, `-` et `_`, et ne commence pas par un chiffre.
3. Appuyez sur **Entrée**, ou cliquez sur le bouton **+**.
4. Cliquez sur la classe pour écrire son **CSS** à droite, avec le même éditeur que la page
   (couleurs, propositions, images collées ou choisies avec **Tab**).

Une classe `jaune` dont le CSS est :

```css
background: #ff06;
& p {
  margin: 0;
}
```

fait exactement comme ce pragma, écrit au début de chaque diapositive :

```
@class .jaune {
  background: #ff06;
  & p {
    margin: 0;
  }
}
```

Elle s'applique aux boîtes de cette classe (`@.jaune{` … `@}`, voir la
[mise en page](#/help/presentation-layout)).

- Dans un style par étiquettes, les classes s'ajoutent à celles des styles au-dessus : une
  classe du même nom complète la précédente, et l'emporte sur elle.
- Un `@class` écrit dans une diapositive l'emporte sur les classes des styles.
- Pour supprimer une classe, cliquez sur la corbeille à côté de son nom.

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
