import FR from "./translation.fr";

const IT: typeof FR = {
  basicTitle: "Markdown di base",
  basic: `Separa i paragrafi con una riga vuota.

\`\`\`md
# Titolo
## Sottotitolo
### Titolo piccolo

**grassetto**, _corsivo_, \`codice\`
[un link](https://example.org)
![descrizione](image:12)
![descrizione](image:12){width: 10em; border-radius: .5em}

- elemento
- altro elemento

1. primo
2. secondo

> citazione

| A   | B   |
| --- | --- |
| 1   | 2   |
\`\`\``,
  titlesTitle: "Titoli e numerazione",
  titles:
    "I titoli `#` e `##` sono numerati automaticamente in tutta la presentazione. Per continuare una sezione nella diapositiva seguente, ripeti i suoi titoli in alto: mantengono il loro numero e sono mostrati in piccolo. I titoli `###` non sono numerati.",
  backgroundTitle: "Sfondo",
  background: `Colori e immagini, separati da spazi, dal più profondo al più vicino. Lo sfondo si applica anche alle diapositive seguenti, finché non viene ridefinito. Un'immagine può essere incollata direttamente su questa riga, o indicata con il suo indirizzo (\`image:12\`).

\`\`\`md
@background #fff image:12 #0004
\`\`\``,
  layoutTitle: "Impaginazione: colonne e immagini fluttuanti",
  layout: `Un blocco fluttuante, a sinistra (\`left\`) o a destra (\`right\`) del testo che lo segue:

\`\`\`md
@float right {
![descrizione](image:12)
@}

Il testo scorre a sinistra dell'immagine.
\`\`\`

Colonne, qui due volte più larga a destra. Ogni paragrafo, immagine o elenco è una cella:

\`\`\`md
@columns 1fr 2fr {
A sinistra

A destra
@}
\`\`\`

Per mettere più elementi nella stessa colonna, racchiudili tra \`@{\` e \`@}\`.`,
  boxesTitle: "Riquadri e stili",
  boxes: `Un riquadro ha uno o più nomi (\`@.giallo.grande{\`), il cui aspetto è definito in CSS con \`@class\`. Questi stili si applicano anche alle diapositive seguenti.

\`\`\`md
@class .giallo {
  background: #ff0;
  padding: 1em;
}

@.giallo{
Un riquadro giallo
@}
\`\`\``,
};

export default IT;
