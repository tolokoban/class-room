const FR = {
  basicTitle: "Markdown de base",
  basic: `Séparez les paragraphes par une ligne vide.

\`\`\`md
# Titre
## Sous-titre
### Petit titre

**gras**, _italique_, \`code\`
[un lien](https://example.org)
![description](image:12)
![description](image:12){width: 10em; border-radius: .5em}

- élément
- autre élément

1. premier
2. deuxième

> citation

| A   | B   |
| --- | --- |
| 1   | 2   |
\`\`\``,
  titlesTitle: "Titres et numérotation",
  titles:
    "Les titres `#` et `##` sont numérotés automatiquement dans toute la présentation. Pour continuer une section sur la diapositive suivante, répétez ses titres en haut : ils gardent leur numéro et sont affichés en petit. Les titres `###` ne sont pas numérotés.",
  backgroundTitle: "Arrière-plan",
  background: `Couleurs et images, séparées par des espaces, de la plus profonde à la plus proche. L'arrière-plan s'applique aussi aux diapositives suivantes, jusqu'à ce qu'il soit redéfini. Une image peut être collée directement sur cette ligne, ou désignée par son adresse (\`image:12\`).

\`\`\`md
@background #fff image:12 #0004
\`\`\``,
  layoutTitle: "Mise en page : colonnes et images flottantes",
  layout: `Un bloc flottant, à gauche (\`left\`) ou à droite (\`right\`) du texte qui le suit :

\`\`\`md
@float right {
![description](image:12)
@}

Le texte passe à gauche de l'image.
\`\`\`

Des colonnes, ici deux fois plus large à droite. Chaque paragraphe, image ou liste est une case :

\`\`\`md
@columns 1fr 2fr {
À gauche

À droite
@}
\`\`\`

Pour mettre plusieurs éléments dans la même colonne, entourez-les de \`@{\` et \`@}\`.`,
  boxesTitle: "Boîtes et styles",
  boxes: `Une boîte porte un ou plusieurs noms (\`@.jaune.grand{\`), dont l'apparence est définie en CSS avec \`@class\`. Ces styles s'appliquent aussi aux diapositives suivantes.

\`\`\`md
@class .jaune {
  background: #ff0;
  padding: 1em;
}

@.jaune{
Une boîte jaune
@}
\`\`\``,
} satisfies Record<string, string>;

export default FR;
