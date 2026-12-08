# Tree of the activities

[activities.ts](./activities.ts) is **auto-generated**: never edit it by hand.
It is rebuilt by [scripts/activities.mts](../../../../scripts/activities.mts) from the folders of
`frontend/src/app/student/[classroom]/activity/`:

```sh
cd frontend
npm run activities   # only activities.ts
npm run generate     # activities.ts + the routes (src/app/routes.ts…)
```

To change the tree, you change the **folders**, then run `npm run generate`.

## How the tree is built

- Every folder of `activity/` becomes a node of the tree, its name being the folder name.
  Siblings are sorted with the folders (nodes with children) first, then the leaves,
  each group alphabetically (case-insensitive) by **displayed title**
  (the title of `info.fr.md`, or the folder name if there is none).
- A folder with a `page.tsx` is an **activity** (a leaf, or a folder that is also an activity).
- A folder without `page.tsx` is only kept if it contains at least one activity (a "category").
- Ignored folders: `_` (private code of an activity) and the ones starting with `[`
  (generic activities configured by the teachers, like `written/[written]`).
- The **code** of an activity is its path in `activity/`, e.g. `security/cypher/vigenere`.
  It is the key of `INFOS`, the end of the URL `#/student/{classroom}/activity/{code}`,
  and the value stored in the database.

## Title and description

Put an `info.fr.md` file in the folder:

```md
# Title of the activity

Description of the activity (markdown), on as many lines as you want.
```

The first line starting with `# ` is the title, the rest is the description.
Both are optional: without a title, the folder name is displayed.
Then run `npm run activities`.

## Add an activity

1. Create a folder at the right place of the tree, e.g.
   `frontend/src/app/student/[classroom]/activity/security/my-activity/`.
2. Add a `page.tsx` in it (the page shown to the students), and its private code in a `_/` subfolder.
3. Add an `info.fr.md` with a title and a description.
4. Add a `README.md` explaining how to modify the activity.
5. Optional:
   - a teacher page in the same path of `frontend/src/app/teacher/[classroom]/activity/`;
   - a `quiz.tsx`, to have statistics in the results page of the teacher
     (see `frontend/src/app/teacher/[classroom]/results/quizzes.ts`).
6. Run `npm run generate`.

To create a new **category**, just create a folder (with an `info.fr.md` for its title)
and put at least one activity in it.

## Remove an activity

1. Delete its folder in `frontend/src/app/student/[classroom]/activity/`,
   and its teacher page in `frontend/src/app/teacher/[classroom]/activity/` if any.
2. Run `npm run generate`.
3. Search the code for its code (e.g. `grep -rn "security/my-activity" frontend/src`) and remove
   the remaining references.

A category that has no activity anymore disappears from the tree automatically.

## Rename or move an activity

Renaming or moving a folder **changes the code** of the activity (and of all the activities inside it).

1. Move/rename the folder in `frontend/src/app/student/[classroom]/activity/`
   (with `git mv` to keep its history), and the matching folder in
   `frontend/src/app/teacher/[classroom]/activity/` if any.
2. Run `npm run generate`.
3. Fix the imports and the references to the old code
   (`grep -rn "old/code" frontend/src`), then check with `npx tsc --noEmit`.
4. The old code may still be stored in the database. Update it if you want to keep the data:
   - `classroom_activity.code`: answers of the students (quiz results);
   - `classroom_class.activity`: activity currently displayed to a class;
   - `classroom_access.activity`: temporary accesses (`#/access/{id}`);
   - `classroom_activity_tree`: expanded folders of the tree (harmless: unknown paths are dropped at the next save).

   ```sql
   UPDATE classroom_activity SET code = 'new/code' WHERE code = 'old/code';
   UPDATE classroom_class SET activity = 'new/code' WHERE activity = 'old/code';
   UPDATE classroom_access SET activity = 'new/code' WHERE activity = 'old/code';
   ```

To only change the **displayed name**, don't rename anything: edit the title in `info.fr.md`.
