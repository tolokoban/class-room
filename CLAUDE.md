# Project notes for Claude

For any UI / styling work in the frontend, follow the conventions described here
instead of rescanning the code:

@frontend/STYLES.md

## Testing

If you need to test a PHP code, please use the PHP engine that is inside the Docker container
defined here: `backend/Dockerfile`.

## Backend

### Database

The structure of the database is described here: `backend/database/sql/structure.sql`.
And it's initially filled with this file: `backend/database/sql/data.sql`.
Whenever a table is created or changed in `structure.sql`, regenerate the diagram
(`structure.dot`, `structure.svg` and `structure.jpg`) with `node scripts/db-graph.mjs`.

### Entrypoints

The entrypoints are defined in folder `backend/www/api/entrypoint`.
They must define the variable `$ROLE` to specify access, and the function `entrypoint($input)` to implement the entrypoint behaviour.
The first think en entrypoint function must do is check the validity of the `$input`.
Errors are returned in the form of a negative number that should be unique among all entrypoints.
The error code is build with this formula : `- 10000*{group} + 100*{action} + {error}`.
For instance, with `backend/www/api/entrypoint/class/delete/index.php`, the `group` is "class" (2)
and the `action` is "delete" (4). Groups: user = 1, class = 2, activity = 3, room = 4, file = 5, written = 6, access = 7, presentation = 8.

### Demo mode

In demo mode (the fake "Demo Teacher", see `frontend/src/service/demo/`), nothing is sent to the backend:
every entrypoint is served by a TypeScript translation of it, on an IndexedDB replica of the database.
Whenever you add, remove or change an entrypoint (input, output, error codes) or the database structure,
update `frontend/src/service/demo/entrypoint/{group}/{action}.ts` (and `demo/db/tables.ts`) in the same change.
The test `frontend/src/service/demo/sync.test.ts` fails if an entrypoint has no demo handler.

## Frontend

### Translations

All messages displayed to the user must always be translated in the four languages: "fr", "en", "de" and "it".
Never hardcode a message in a component: put it in the `translation` folder next to it (`translation.{fr,en,de,it}.ts`),
the French file being the reference for the keys.

To fill the placeholders `$1`, `$2`… of a translation, use the function generated for each key (its name ends with `$`):
write `tr.deleted$(user.name)` or `tr.page$(page, pageCount, total)`, never `tr.deleted.replace("$1", user.name)`.
For this to type-check, `useTranslation()` in `translation/index.ts` must not declare a return type (no `: typeof FR`).

### Help

The documentation of the whole application is displayed under the route `#/help/[page]`.
Each page is a markdown file per language: `frontend/public/help/{lang}/{page}.md` (French is the
reference: a missing translation falls back to it). The pages, and the sections of the table of
contents, are listed in `frontend/src/app/help/_/pages.ts`; their titles are in
`frontend/src/app/help/_/HelpView/translation`. Keep the documentation out of the views: open the
right page with `<HelpButton page="…" />` (`frontend/src/components/HelpButton`), in the tab `HELP`.
When a feature changes, update its help page.

On every page, the key `F1` opens its help page in the tab `HELP` (`useHelpKey()` in `frontend/src/app/hooks.ts`,
called by the root layout). The page is the one of the mounted `<HelpButton />` if any (more precise, e.g. the tab
of the slides editor), else the one of the route in `HELP_PAGE_OF_ROUTE` (`frontend/src/app/help/_/pages.ts`).
Whenever you add a help page, map the routes it documents in `HELP_PAGE_OF_ROUTE` (or mount a `<HelpButton />`).
A component handling `F1` itself (with `preventDefault()`) keeps the priority.

### Route params

Always retrieve route params with the hooks of `frontend/src/app/routes.ts`:
`useRouteParamAsString`, `useRouteParamAsInt`, `useRouteParamAsFloat` or `useRouteParam` (for JSON params).
Never read them from the `params` prop of a layout or page.

### Components

Create omponents based on the template in `/Users/tolokoban/Code/class-room/@templates/component-css-module`. That means that every component is in its own folder. And if it uses sub-components that are not shared with others, the sub-component must be in a subfolder of this component.

The body of a component must be small. If it is too long, try to split it in meaningful sub-compoments.
The hooks should go in a file called `hooks.ts` in the same folder as the component that uses them.

### Temporary-access mode

A teacher can share one activity with a link `#/access/{id}` (table `access`), protected by a password
and an expiration. The visitor sees the activity as the fake student "Stagiaire" of the fake class room
"Atelier", with everything stored in IndexedDB (like the demo mode, see `frontend/src/service/temporary-access/`).
Leaving the page of the activity, or the expiration, disconnects them.
The teacher manages their accesses in `#/teacher/access` (copy the link, extend, change the password, delete).
