I need two new activities in `frontend/src/app/student/[classroom]/activity/security/cypher/monoalphabet`:

- `discover`: title "Chiffrement par substitution monoalphabétique (exploration)"
- `frequencies`: title "Chiffrement par substitution monoalphabétique"

Both are used to make the student learn how a cipher that replaces each letter with another letter works.

We start with a text in uppercase with no accent nor cédilles, and we choose a random transposition table for all the 26 letters in the alphabet.

The left column shows the text encoded wutg this transposition.

The right column shows two rows:

- `auto`:
  - One row with the letters of the alphabet from the first to the 13th.
  - One row with 13 input boxes to write the replacement letter.
  - One row with the letters of the alphabet from the 14th to the 26th.
  - One row with 13 input boxes to write the replacement letter.
- `1fr`: list, in order, the letters of the encoded text that occurs more often first. And put a bar with a number of occurences. One letter per line.

<texte>
— Eh bien ! monsieur le procureur du roi, dit Villefort, vous le voyez, les lettres de l'île d'Elbe sont sérieuses, et votre zèle nous a rendus un grand service en nous révélant ce que nous ignorions encore.
— C'est donc vrai ? demanda Noirtier avec une voix sourde qui fit tressaillir le jeune magistrat.
— Quoi ?
— Que l'usurpateur a quitté l'île d'Elbe et qu'il marche sur la France ?
— Oui, monsieur, répondit Villefort, il a débarqué au golfe Juan avec un millier d'hommes.
— Et personne ne s'en doutait à Paris ?
— Personne, du moins parmi les amis du roi. Mais vous, monsieur, vous paraissez bien calme devant un événement qui menace de bouleverser tout l'État.
— C'est que je n'ai pas été pris au dépourvu, dit le vieillard en relevant la tête avec une fierté sombre. Ce débarquement, je l'attendais, je l'avais préparé.
— Vous ! s'écria Villefort en reculant d'un pas. Vous étiez dans le complot ?
— J'en étais l'âme. Les lettres que vous venez de saisir ne sont qu'une faible partie de la correspondance qui circule depuis des mois entre l'île d'Elbe et nos amis.
— Malheureux ! murmurait Villefort, si l'on découvrait que le père de celui qui doit épouser mademoiselle de Saint-Méran conspire contre les Bourbons, ma carrière est brisée, mon mariage est rompu, mon avenir est perdu !
— Votre avenir est peut-être entre mes mains bien plus que dans celles du roi, répliqua Noirtier. L'Empereur avance vite, et ses partisans sont déjà prêts à se soulever.
<texte>

Dans le texte, les apostrophe doivent etre remplacées par des espaces.

Le texte encodé doit être écrit en monospace.
