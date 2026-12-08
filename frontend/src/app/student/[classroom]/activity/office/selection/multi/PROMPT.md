# Sélection multiple de fichiers (débutants)

I need a new activity in `frontend/src/app/student/[classroom]/activity/office/selection/multi/[page]`: "Sélection multiple de fichiers (débutants)".

## Layout

The main layout is the following:

```
+--------------------------------------+
| [-] Multi-sélection      [<] [>] [F] |
+--------------------------------------+
|                                      |
|                                      |
|                                      |
+--------------------------------------+
```

There is a **header** and a **body**.
In the header, I have represented small floating buttons in square brackets (ex.: `[-]`). Here are the details of these floating buttons:

- `[-]`: A _hamburger_ menu, only visible by the teacher, that displays the results (see below).
- `[<]`: Only for teachers, go back one page in this activity.
- `[>]`: Only for teachers, go to the next page in this activity.
- `[F]`: go fullscreen with this layout. Everything else is hidden in fullscreen mode.
  Reuse the code of `frontend/src/app/student/[classroom]/activity/security/office-day/_/os/fullscreen.ts`.

In temporary-access mode (see `frontend/src/service/temporary-access/`), there is no teacher:
the buttons `[<]` and `[>]` are accessible to the visitor, and they only change the page locally.

## Pages

This activity has several **pages** and the students always see the same page as the teacher.

### Synchronization

The page is part of the route: `.../office/selection/multi/[page]`, with `page` starting at 1.
Read it with `useRouteParamAsInt` (see `frontend/src/app/routes.ts`).

- The current page is stored in the current activity code of the class room
  (entrypoint `activity/current-set`), for instance `office/selection/multi/3`. No backend change is needed.
- When the teacher activates this activity, the activity code that is actually set is the one of page 1
  (`office/selection/multi/1`).
- The buttons `[<]` and `[>]` of the teacher set the activity code of the previous/next page.
- The students follow the current activity code with the existing watcher
  (`frontend/src/app/student/[classroom]/_/ActivityWatcher/hooks.ts`): its polling interval becomes **2 seconds**.
  Going from one page to another must not lose the results of the student.
- Check that the demo mode handles the activity codes with a page.

### Types of pages

There are two types of **pages**:

- **slides**: Readonly non-scrollable slides that use the component `<ViewSlide>` to display a markdown content (see below).
- **exercises**: the same kind of exercises as the ones in `frontend/src/app/student/[classroom]/activity/office/selection/file-explorer`.

### Common code with the activity `file-explorer`

Move `frontend/src/app/student/[classroom]/activity/office/selection/file-explorer/_/` into
`frontend/src/app/student/[classroom]/activity/office/selection/_/`, so that both activities share the same code
(explorer, files, solver, platform, scores…).

Add a **context menu** (right click on a selected file) to the explorer, following the Windows 11 conventions:
the menu item is "Compresser vers..." (on MacOS: "Compresser"). This is how the student validates the exercise,
in **both** activities (`file-explorer` included).

- If the selection is the expected one, the exercise is a success.
- Otherwise, the failure message tells the student that the selection is not the expected one, and gives them
  **one** hint: a single file that is missing, or a single file that is wrongly selected.

In all the exercises below, the selections described are always the **target** state that the student must reach.

### List of the pages

<slide1>
# Multi sélection de fichiers

> Créer une archive ZIP à partir d'une sélection de plusieurs fichiers

```text
https://classroom.tolokoban.org
```

</slide1>

<page2>
Here we display an exercise with only one file to select.
The exercise is a success when the correct file is selected and the student uses the context menu "Compresser vers...".
The results are stored, so the teacher can see how many students succeeded.
</page2>

<slide3>
# Multi sélection de fichiers

## Utilisez votre clavier

Dans le prochain exercice, essayez d'utiliser les touches suivantes de votre clavier pendant que vous cliquez sur les fichiers:

- `Maj` (aussi appelé `Shift`)
- `Control` (ou `Command` sur Mac)
</slide3>

<page4>
We display again the double file explorer with the following exercises:

1. Two files must be selected, with non-selected files between them.
2. Files 2 to 9 must be selected.

The student must succeed in an exercise to go to the next one. The results are stored, so the teacher can know how many students have reached each exercise.
In these exercises, we do not check the minimum number of clicks: as soon as the selection of the left file explorer is the same as the one of the right file explorer, and the student uses "Compresser vers...", the exercise is a success.
</page4>

<slide5>
# Multi sélection de fichiers

## Utilisez votre clavier

Qu'avez-vous découvert ?
</slide5>

<slide6>
# Multi sélection de fichiers

## `Control` (ou `Command`)

- Conserve la sélection courante
- On peut ajouter ou retirer un fichier

## `Maj` (aussi appelé `Shift`)

- Sélection d'une **plage** de fichiers
- Click sur le début de la plage et `Maj`-click sur la fin
</slide6>

<page7>
We display again the double file explorer with the following exercises:

- 3 exercises that need the `Control` key to select 2, then 3, then 4 disjoint files.
- 3 exercises that need the `Shift` key to select a range of files.
- 3 exercises with a range of files where 1, then 2, then 3 files near the center of this range are not selected.
- one final exercise where the student must select the first 5 files and the last 5 ones.
  With `N` files, 4 clicks are needed: click on file 1, `Shift`-click on file 5, `Ctrl`-click on file `N-4`,
  and `Ctrl+Shift`-click on file `N`.

The minimum number of clicks of each exercise is computed by the solver (`solver.ts`) and checked by the tests (`exercises.test.ts`).

When the student uses "Compresser vers..." with the right selection, we check if they used the minimum number of clicks.
If they did not, we tell them that they did great, but that there is a shorter solution (and we give the number of clicks to achieve).
This message allows them to retry the exercise. This is not stored for the teacher: only the success counts.
</page7>

<slide8>
# Multi sélection de fichiers

## Récapitulatif

### `Control` (ou `Command`)

- Conserve la sélection courante
- On peut ajouter ou retirer un fichier

### `Maj` (aussi appelé `Shift`)

- Sélection d'une **plage** de fichiers
- Click sur le début de la plage et `Maj`-click sur la fin

---

> Qui a réussi le défi ?

</slide8>

## Slides

The component `<ViewSlide>` goes in `frontend/src/components/ViewSlide/`, so that other activities can use it.

### Content

A slide depends on the previous ones (numbering of the titles, background).
So `<ViewSlide>` gets the whole deck, and the index of the slide to display:

```ts
value: (string | Record<string, string>)[];
index: number;
```

- A `string` is the URL of the markdown file, used for all the languages.
- A `Record<string, string>` gives one URL per language (`fr`, `en`, `de`, `it`).

The slides of this activity are stored as markdown files in `frontend/public/slides/office/selection/multi/`
(served as they are, so that the images can be next to them).
For now, the slides are only in French: they are not translated.

### Rendering

- A markdown is converted into a slide.
- The titles are numbered. So, if the first slide has a title `# Cat` and the second slide a title `# Dog`, then we display the first page with a big title `1. Cat` and the second with `2. Dog`.
  The titles `##` are numbered inside their `#`: `1.1`, `1.2`, etc.
  A title that is the same as the current one keeps its number. When such repeated titles are at the top of a slide,
  they are displayed small, as a breadcrumb.
- `---` is a horizontal rule.
- A slide is never scrollable: if the content is too tall, the font size is shrunk until it fits.

### Pragmas

The markdown source can contain **pragmas** starting with a `@` at the beginning of a line:

- `@background`: if followed by an image filename, the image covers the background.
  The path of the image is relative to the URL of the markdown file.
  We can also have a color in the hexadecimal format: `#fff`, `#f906`, `#ff6277`, `#326598ee`, etc.
  We can have multiple images/colors, separated by spaces (for instance `@background #fff paper.webp logo.png`).
  In this case, the order is important: the first one is below all the others.
  Once defined, the background stays the same until it is redefined. So, if you define a pink background in slide 1, and you don't define any in slide 2, then slide 2 will have a pink background anyway.
  There is no way to reset the background to a default one: it can only be overwritten by another `@background`.
  This forces the author of the slides to choose the background explicitly.

## _Hamburger_ menu for the teacher

Displays the list of the exercises of the activity and the number of students who succeeded. Example: `Exercice 1 : 3 / 12`.
Here, `12` is the number of students seated in the class room (entrypoint `room/students`).
