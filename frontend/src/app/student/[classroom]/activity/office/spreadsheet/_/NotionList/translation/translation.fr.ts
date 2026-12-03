const FR = {
  header: "Notions utiles pour cet exercice :",
  /** Name of the Ctrl key on a Windows/Linux keyboard. */
  keyCtrl: "Ctrl",
  /** Name of the Enter key on a Windows/Linux keyboard. */
  keyEnter: "Entrée",
  notion1: "Référencer une autre cellule (`A1`, `B5`, ...)",
  notion2: "Poignée de recopie (`$1`, `$2`, `$3`)",
  notion3: "Somme (`SOMME()`)",
  notion4: "Référence absolue (`$A$1`, `$B$5`, ...)",
  notion5: "Référence semi-absolue (`A$1`, `$B5`, ...)",
  notion6: "Copier/Coller",
  notion7: "Opérations arithmétiques (`+`, `-`, `*`, `/`)",
  notion8: "Priorité des opérations et parenthèses (`=(A1+B1)*2`)",
  notion9: 'Texte dans une formule (`"CHF"`)',
  notion10: "Concaténation (`&`)",
  notion11: "Plage de cellules (`A1:B5`)",
  notion12: "Plusieurs arguments / plages disjointes (`SOMME(A1:A3; C1:C3)`)",
  notion13: "Moyenne (`MOYENNE()`)",
  notion14: "Compter les nombres (`NB()`)",
  notion15: "Compter les cellules non vides (`NBVAL()`)",
  notion16: "Opérateurs de comparaison (`=`, `<>`, `<`, `>`, `<=`, `>=`)",
  notion17: "Valeurs logiques (`VRAI`, `FAUX`)",
  notion18: "Condition (`SI()`)",
  notion19: "Opérateurs logiques (`ET()`, `OU()`, `NON()`)",
  notion20: "Compter selon un critère (`NB.SI()`)",
  notion21: 'Critère avec opérateur (`">=10"`, `"<>abc"`)',
  notion22: "Caractères jokers dans un critère (`*`, `?`)",
  notion23: "Compter selon plusieurs critères (`NB.SI.ENS()`)",
  notion24: "Fonctions imbriquées (`SI(MOYENNE(A1:A5)>=4; ...)`)",
  notion25: "Erreurs de calcul (`#DIV/0!`, `#VALEUR!`)",
} satisfies Record<string, string>;

export default FR;
