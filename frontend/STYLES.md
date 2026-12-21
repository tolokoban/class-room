# Frontend styles guide

Reference for writing UI code in `frontend/`. Keep it up to date so the code
does not need to be rescanned to learn the conventions.

## The purpose of this application

This application helps teacher display exercices to students.
Teachers can do statistics with students anwers.

## Stack

- React + TypeScript, bundled with rspack.
- UI toolkit: `@tolokoban/ui` (theme, `Theme.classNames`, base components).
- Styling: **CSS Modules** (`Xxx.module.css`) with native CSS nesting.
- Font: `dosis` (see `src/fonts/dosis.css`), root font size from 12px to 20px, depending on the viewport width (see `src/index.css`).
- Units: prefer `em` for spacing, padding, radius and gaps.
- For typeguards, always use the `@tolokoban/type-guards` library.
- We use `oxlint` for linting and `oxfmt` for formatting.

## Notifications

There is a global oject `Notif` to deal with temporary notifications.
It's defined in file 'frontend/src/components/Notification/manager.tsx'.

## Dialogs

Global overrides of `<ViewDialog>` (from `@tolokoban/ui`, used by every modal) live in
`src/styles/dialog.module.css`: the hashed class of the library is imported with `@value`.

## Code editors

- `@/components/CodeEditor`: plain `<textarea>` where `Tab` indents.
- `@/components/CssEditor`: CodeMirror 6 editor of CSS declarations (and rules nested with `&`),
  with syntax highlighting (theme colors) and autocompletion (`Ctrl+Space`).
  In the value of `background`/`background-image`, optional `onPasteImage` (pasted images) and
  `imagePicker` (a hint after the cursor, and `Tab` opens a picker) insert images.
  As soon as `--` is typed, it suggests the variables of the closest `<CssVariablesContext value={…}>`
  (the `StylesEditor` provides the variables of the slides: `--slide-index`, `--tag-{TAG}-count`…,
  see `ViewSlide/variables.ts`).

## Confirmation dialogs

Never call `modal.confirm()` directly: use `const confirm = useConfirm()` from
`@/components/Confirm`. It gives the buttons translated captions ("Confirmer" / "Annuler")
instead of the content of the dialog and "Cancel".

## Imports

Imports must be grouped in three sections separated by a blank line:

1. External libraries
2. Internal `*.ts` or `*.tsx` files
3. `*.css`, `*.json`, images, etc.

Each section must be sorted alphabetically.

## Component layout

Each component lives in its own folder:

```
src/ui/comp/UiButton/
├── index.ts              # re-exports the component
├── UiButton.tsx
├── UiButton.module.css
└── translation/          # optional i18n strings
```

Component pattern:

```tsx
import { Theme } from "@tolokoban/ui";
import Styles from "./MyComp.module.css";

const $ = Theme.classNames;

export interface MyCompProps {
  className?: string;
  children: React.ReactNode;
}

export function MyComp({ className, children }: MyCompProps) {
  return <div className={$.join(className, Styles.myComp)}>{children}</div>;
}
```

- Always accept an optional `className` and merge it with `$.join(...)`.
- Root CSS class is the camelCase component name (`div.layoutSection`).
- Style inner elements through the root selector with nesting (`> header`, `> div`)
  rather than creating many extra classes.
- When a button is needed, use `<UiButton />` from `@/components/UiButton`, never `<ViewButton />` directly.
- Use the property `footer` as soon as there is need of buttons.
- Put only one component definition per file.
- If a component is only used in another component, it must be defined in a subfolder of the folder of that parent component.
- If the body of a component definition is more that 30 non-empty lines, create a file `hooks.ts` and move all the hooks and handlers in it to make the component definition shorter.

## Colors (theme variables)

Never hardcode colors: use the theme CSS variables from `@tolokoban/ui`.
Every background color has a matching foreground `on-` variable.

- Palettes with shades: `primary`, `secondary`, `tertiary`, `neutral`.
- `error` has NO shades: only `--theme-color-error` and `--theme-color-on-error` exist
  (`--theme-color-error-5` is undefined). For a pale error background, use
  `color-mix(in srgb, var(--theme-color-error) 25%, var(--theme-color-neutral-9))`.
- Shades: `-1` (darkest) … `-9` (lightest), e.g. `--theme-color-primary-5`.
- Pair them: `background: var(--theme-color-primary-5); color: var(--theme-color-on-primary-5);`
- App-specific extras (in `src/index.css`): `--theme-color-screen`,
  `--theme-color-primary`, `--theme-color-primary-light`, `--theme-color-primary-dark`,
  `--theme-color-folder`, `--theme-color-folder-dark` (yellow folders of the file explorers, see `FileIcon`),
  `--theme-color-highlight`, `--theme-color-on-highlight` (fluorescent marker of the emphasis in the slides, see `ViewSlide`).
- Page background: `neutral-1`.

Typical usage (see `LayoutSection`):

| Element         | Background   |
| --------------- | ------------ |
| Section header  | `primary-5`  |
| Section body    | `primary-3`  |
| Section footer  | `primary-2`  |

## Buttons and links colors

The color of the buttons and the links depends on the background they are put on:

- On a **neutral** background: **primary**.
- On a **primary** background: **secondary**.

It works with three cascading variables, defined on `body` in `src/index.css` for the neutral background
(not on `:root`: `Theme.apply()` puts the theme colors on `body`, so they would not resolve there):
`--theme-color-action`, `--theme-color-on-action` (background and text of `<UiButton />`)
and `--theme-color-link` (color of the `<a>`).
**Every rule that paints a primary background must override them**:

```css
background: var(--theme-color-primary-3);
/* Primary background: secondary buttons and links. */
--theme-color-action: var(--theme-color-secondary-5);
--theme-color-on-action: var(--theme-color-on-secondary-5);
--theme-color-link: var(--theme-color-secondary-7); /* secondary-3 on primary-6..9 */
```

- Don't set `color` on a `<UiButton />` unless it has a meaning (`error`, `tertiary-5`…):
  without `color`, it takes the colors of its context.
- Links use `color: var(--theme-color-link)`, never a hardcoded primary/secondary shade.
- File pickers: `<UiInputFile />` from `@/components/UiInputFile` instead of `<ViewInputFile />`.
- The footer buttons of `<ViewDialog>` (`buttonValidate`, `buttonCancel`) are created by the library:
  their color is the prop `buttonsColor` of `<ViewDialog>` (default `primary-5`, for the neutral footer).
  `src/styles/dialog.module.css` resets the context to neutral inside the dialogs.
- The shared class of `<UiButton />` and `<UiInputFile />` is `contextual` in `src/styles/button.module.css`.

## Spacing & shapes

- Small padding: `.125em .5em`; normal padding: `.5em`; gaps: `1em`.
- Border radius: `.25em`.
- Vertical margin between sections: `1em 0`.

## Translations

The translations must be kept close to the components that use them, as much as possible.
For typical definition, see `frontend/src/ui/comp/UiInputRoles/translation`.
We use translations with this hook: `const tr = useTranslation()`.
