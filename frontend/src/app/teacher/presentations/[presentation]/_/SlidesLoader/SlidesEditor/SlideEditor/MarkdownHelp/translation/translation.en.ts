import FR from "./translation.fr";

const EN: typeof FR = {
  basicTitle: "Basic markdown",
  basic: `Separate the paragraphs with an empty line.

\`\`\`md
# Title
## Subtitle
### Small title

**bold**, _italic_, \`code\`
[a link](https://example.org)
![description](image:12)
![description](image:12){width: 10em; border-radius: .5em}

- item
- another item

1. first
2. second

> quote

| A   | B   |
| --- | --- |
| 1   | 2   |
\`\`\``,
  titlesTitle: "Titles and numbering",
  titles:
    "The titles `#` and `##` are numbered automatically across the whole presentation. To continue a section on the next slide, repeat its titles at the top: they keep their number and are displayed in small. The titles `###` are not numbered.",
  backgroundTitle: "Background",
  background: `Colors and images, separated by spaces, from the deepest to the closest. The background also applies to the next slides, until it is redefined. An image can be pasted directly on this line, or given by its address (\`image:12\`).

\`\`\`md
@background #fff image:12 #0004
\`\`\``,
  layoutTitle: "Layout: columns and floating images",
  layout: `A floating block, on the left (\`left\`) or on the right (\`right\`) of the text that follows it:

\`\`\`md
@float right {
![description](image:12)
@}

The text flows on the left of the image.
\`\`\`

Columns, here twice as wide on the right. Each paragraph, image or list is a cell:

\`\`\`md
@columns 1fr 2fr {
Left

Right
@}
\`\`\`

To put several elements in the same column, surround them with \`@{\` and \`@}\`.`,
  boxesTitle: "Boxes and styles",
  boxes: `A box has one or more names (\`@.yellow.big{\`), whose look is defined in CSS with \`@class\`. These styles also apply to the next slides.

\`\`\`md
@class .yellow {
  background: #ff0;
  padding: 1em;
}

@.yellow{
A yellow box
@}
\`\`\``,
};

export default EN;
