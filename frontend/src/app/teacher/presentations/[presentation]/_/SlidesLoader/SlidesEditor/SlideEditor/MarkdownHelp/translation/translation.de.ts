import FR from "./translation.fr";

const DE: typeof FR = {
  basicTitle: "Markdown-Grundlagen",
  basic: `Trennen Sie Absätze durch eine leere Zeile.

\`\`\`md
# Titel
## Untertitel
### Kleiner Titel

**fett**, _kursiv_, \`Code\`
[ein Link](https://example.org)
![Beschreibung](image:12)
![Beschreibung](image:12){width: 10em; border-radius: .5em}

- Element
- weiteres Element

1. erstens
2. zweitens

> Zitat

| A   | B   |
| --- | --- |
| 1   | 2   |
\`\`\``,
  titlesTitle: "Titel und Nummerierung",
  titles:
    "Die Titel `#` und `##` werden in der ganzen Präsentation automatisch nummeriert. Um einen Abschnitt auf der nächsten Folie fortzusetzen, wiederholen Sie seine Titel ganz oben: Sie behalten ihre Nummer und werden klein angezeigt. Die Titel `###` werden nicht nummeriert.",
  backgroundTitle: "Hintergrund",
  background: `Farben und Bilder, durch Leerzeichen getrennt, vom hintersten zum vordersten. Der Hintergrund gilt auch für die nächsten Folien, bis er neu definiert wird. Ein Bild kann direkt in diese Zeile eingefügt oder mit seiner Adresse (\`image:12\`) angegeben werden.

\`\`\`md
@background #fff image:12 #0004
\`\`\``,
  layoutTitle: "Layout: Spalten und schwebende Bilder",
  layout: `Ein schwebender Block, links (\`left\`) oder rechts (\`right\`) vom nachfolgenden Text:

\`\`\`md
@float right {
![Beschreibung](image:12)
@}

Der Text fliesst links am Bild vorbei.
\`\`\`

Spalten, hier rechts doppelt so breit. Jeder Absatz, jedes Bild und jede Liste ist eine Zelle:

\`\`\`md
@columns 1fr 2fr {
Links

Rechts
@}
\`\`\`

Um mehrere Elemente in dieselbe Spalte zu setzen, umschliessen Sie sie mit \`@{\` und \`@}\`.`,
  boxesTitle: "Kästen und Stile",
  boxes: `Ein Kasten hat einen oder mehrere Namen (\`@.gelb.gross{\`), deren Aussehen mit \`@class\` in CSS definiert wird. Diese Stile gelten auch für die nächsten Folien.

\`\`\`md
@class .gelb {
  background: #ff0;
  padding: 1em;
}

@.gelb{
Ein gelber Kasten
@}
\`\`\``,
};

export default DE;
