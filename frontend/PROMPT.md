# Slides presentations

Teachers can create slides presentations, stored in the database, and display them in any of their class rooms.
A presentation is a list of slides. Each slide is either written in markdown, or an existing activity.

Existing code to look at first:

- `frontend/src/components/ViewSlide/` (and its `README.md`): display of a markdown slide.
- `frontend/src/app/student/[classroom]/activity/office/selection/multi/` (and its `README.md`):
  hard-coded sequence of slides and exercises, where the students follow the page of the teacher.

Implement this in three steps, in this order. Stop after each step, so that I can test it.

## Step 1: storage and management page

### Data

- A presentation belongs to one teacher, and has a name, a folder (or none: it is at the root) and an ordered list of slides.
- A slide holds either its markdown, or the code of an activity (`AI/RAG`, `written/12`...).
- The folders are new and can be nested. They are not those of the file library.
- The content of the slides exists in only one language: the one of the teacher.
- The new entrypoints are in the group `presentation` (8).

### Management page

The teacher can:

- create, rename and delete a presentation (with confirmation), and open it in the editor;
- create, rename and delete folders;
- move presentations and folders into another folder.

Deleting an empty folder only needs a simple confirmation. If it is not empty, a dialog offers three choices:

- delete the folder and everything in it (subfolders included);
- move its content to the parent folder (or to the root), then delete the folder;
- cancel.

Deleting a presentation that is the current activity of a class room also clears this current activity.

## Step 2: editor

```text
+---------+-----------------+
| Slide 1 | Markdown editor |
| Slide 2 |                 |
| ...     |                 |
|         +-----------------+
| [Add]   | Online help     |
+---------+-----------------+
```

The user can resize the three panels with the mouse.

### List of slides (left)

- Each slide is represented by a preview with an aspect ratio of 16/9. Its width is the one of the column, minus `2em`.
- The preview of a markdown slide must look exactly like the real slide: `<ViewSlide>` fits the font to its container,
  so render it at a fixed size, then scale it down.
- The preview of an activity is just a card with the name of the activity.
  If the activity does not exist anymore, the card says so.
- `[Add]` asks for the type of the slide (markdown or activity), and adds it after the selected one.
- A small floating icon in a corner of the preview deletes the slide, after confirmation.
- The slides are reordered with drag & drop.

### Right side

Clicking on a preview selects the slide. The right side depends on its type:

- **Markdown**: the markdown editor, and the online help below it (smaller).
  The help describes basic markdown and the special syntax of `<ViewSlide>` (titles, `@background`, `@float`,
  `@columns`, boxes and `@class`), in the four languages.
- **Activity**: the list of the activities, to change the selected one. It includes the written productions of the teacher.
  For now, it does not include the activities that have their own pages (`isPagedActivity()`).

### Saving

Everything is saved automatically, shortly after the last change and when leaving the page.
The state is visible (saving, saved, error), and a failed save is retried without losing the text.

### Display of the markdown

- `<ViewSlide>` currently only accepts URLs: it must also accept the markdown itself.
- A slide depends on the previous ones (numbers of the titles, background, CSS): an activity slide
  is skipped by this computation, and editing a slide also updates the previews of the next ones.

### Images

As in the GitHub editor, an image can be pasted in the markdown editor, dropped on it, or chosen with an upload button.

- The browser converts it to WebP (quality 80%), then sends it to the backend, and its markdown reference
  is inserted at the position of the cursor. A placeholder is displayed during the upload.
- An image belongs to a presentation. It can be used by several slides, and also in `@background`.
- When no slide of the presentation references an image anymore, the backend deletes the file.
  Wait 24 hours before that, and cancel the deletion if the reference comes back: otherwise, undoing a change
  or cutting a text to paste it in another slide would lose the image.
- Deleting a presentation deletes its images.
- The images can only be read by the owner of the presentation, and by the students of a class room
  where this presentation is the current activity. The same applies to the content of the slides.

## Step 3: display in a class room

The teacher displays a presentation to the students from the same place as any other activity.

- The current activity of the class room is `presentation/{id}/{page}`, where `page` starts at 1.
- The teacher changes the page with the buttons `[<]` and `[>]`, or with the keyboard: left arrow for the previous page,
  right arrow or space for the next one, with the same exceptions as `useKeyboardNavigation()` in `selection/multi`
  (text fields, modifiers, open dialogs). Share this code instead of copying it.
- The page changes on the screen of every student too. The students cannot change it themselves.

### Activity slides

- The current activity remains `presentation/{id}/{page}`, but the students see the real activity.
  They stay on it until the teacher changes the page.
- The teacher sees the activity too, and keeps the buttons `[<]` and `[>]`.
- The results are stored under the usual code of the activity, as if it had been displayed without a presentation.
- A written production must work as usual (description, attachments, timer, uploads). Beware: the backend currently
  compares the current activity with `written/{id}` to give access to it. It must also accept a presentation
  whose current page is this written production.
- Starting a presentation assigns its written productions to the class room, if they are not assigned yet.
  It does not start their timers: the teacher does it.

### Out of scope

A presentation cannot be shared with a temporary access (`#/access/{id}`) for now.
