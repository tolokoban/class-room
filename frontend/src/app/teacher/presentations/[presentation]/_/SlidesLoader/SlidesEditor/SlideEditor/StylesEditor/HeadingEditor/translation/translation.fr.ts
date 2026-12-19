const FR = {
  title: "Titre $1 ($2)",
  reset: "Réinitialiser",
  default: "Par défaut",
  defaultValue: "Par défaut ($1)",
  fontFamily: "Police",
  fontSize: "Taille",
  fontSizeHelp:
    "En pourcentage de la taille du texte de la diapositive. Laissez vide pour la valeur par défaut.",
  blankDefault: "Un champ laissé vide prend la valeur par défaut.",
  blankLayer:
    "Un champ laissé vide prend la valeur du dernier style au-dessus qui s'applique à la diapositive, sinon celle de « Par défaut ».",
  format: "Mise en forme",
  bold: "Gras",
  italic: "Italique",
  underline: "Souligné",
  strikethrough: "Barré",
  color: "Couleur du texte",
  background: "Couleur du fond",
  resetColor: "Revenir à la couleur par défaut",
  padding: "Marge intérieure",
  margin: "Marge extérieure",
  vertical: "Haut et bas",
  horizontal: "Gauche et droite",
  top: "Haut",
  bottom: "Bas",
  unit: "em",
  unitHelp: "1 em est la hauteur du texte du titre.",
  numbering: "Numérotation",
  noNumbering: "Aucune",
} satisfies Record<string, string>;

export default FR;
