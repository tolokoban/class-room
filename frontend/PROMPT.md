For the slide editor, in tab "Styles" we have these section: "Titres", "Page" and "Classes".
I need a new section at the top of those three: "Arrière-plan".

It will manage the multilayered background of the slides.

Each layer is a div with absolute positionning.
It can be a plain color or an image (that we can just paste or select from the current library).
We can set these options:

- "mode": stretch, cover or contain
- "opacity": defautl to 1
- "left", "top", "bottom", "right": same as the CSS properties but accepting only the units `cqw`, `cqh`, `cqmin`, `cqmax` and `%`: Default to 0
- "width", "height". same units as the previous item. Default to "100%"

---

Using the same mechanism and options, we also nees a section at the bottom of sections "Titres", "Page" and "Classes": "Overlay".
That will ad layers of `<div>` elements above the slide. Useful to add a logo on top of each slide, for example.
