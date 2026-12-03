# Office day: modifying the code

> **Status: design.** Only the READMEs exist for now. They are to be discussed before any code is
> written.

The student spends a (shortened) working day as an employee, in a fake operating system
(Windows, macOS or Linux Mint Cinnamon, as they choose). They have real work to do (answering
customers) and, along the way, they meet cybersecurity threats. Every reaction is recorded for the
teacher, including the **false positives** (harmless messages treated as dangerous).

The audience is the same as for `security/detect-dangerous-emails`: **adults** in continuing education,
addressed politely ("vous", "Sie", "Lei"). The student plays **Camille Dupont**, as in that activity.

## Several days

There are several days, each with its own scenario. **Each day is a separate activity**, in a subfolder,
like `security/cypher/vigenere` and `security/cypher/pigpen`:

```text
security/office-day/
├── README.md          # This file: what all the days share
├── _/                 # The fake OS, the apps, the scenario engine, the teacher view (shared)
├── day-1/
│   ├── README.md      # The scenario of day 1
│   ├── info.fr.md     # Title and description in the list of activities
│   ├── page.tsx       # <OfficeDay scenario={SCENARIO} />
│   └── _/scenario/    # The steps of day 1 (one file per step, 4 languages)
└── day-2/
    └── …
```

What this gives, with no change to the backend:

- **The teacher chooses the day** when activating the activity: the days are listed under
  "Office day" in the usual list of activities (`npm run activities` finds them, because each one has a
  `page.tsx`; the `_` folder is skipped).
- **The results are stored per day**: the activity code is the day's (`security/office-day/day-1`), so
  `activity/result-set` keeps one result per student and per day.
- **Restarting** a student's day only clears this day (`activity/clear` with the day's code and the
  student's `nickname`).
- The teacher page of each day (`teacher/[classroom]/activity/security/office-day/day-1/page.tsx`) is a
  one-line wrapper around a shared component of `_/`.

What a day defines: its scenario (the graph of steps), the end-of-day explanations, the texts of the
introduction that depend on the day, and the initial state of the apps (emails already in the inbox,
documents, orders of the back-office, stocks…). What all the days share: the fake OS, the apps, the
company, the cast, the rules and the scenario engine.

**Each day must work on its own:** the teacher may activate day 2 without day 1. A day never
depends on what the student did on another day. For example, the password change of the first login is
only in day 1; the other days give the current password in their introduction.

## Rules

### One run per student and per day

- A day cannot be replayed, and the student cannot leave it:
  - the progress is stored (with `activity/result-set`) after every step, so reloading the page or
    coming back later resumes the day at the current steps, never from the beginning;
  - once the day is over, the activity only shows the end-of-day report;
  - the fake OS has no way out (no link to the rest of the application).
- **Only the teacher can restart a student's day**, with a **Restart the day** button on each student's
  row of the teacher page. Deleting the student's result is enough: with no result, the student is back
  on the introduction page.

#### Backend change: `activity/clear` for one student

Today, `activity/clear` deletes the results of **all** the students of the class for an activity (or of all
the activities). It gets a new optional argument:

```ts
{
  classroomCode: string
  activityCode?: string
  nickname?: string   // NEW: only delete the result of this student
}
```

- `nickname` requires `activityCode`: `nickname` without `activityCode` is an invalid input (`-30301`).
- With `nickname`, the query becomes
  `DELETE … WHERE classroom = ? AND code = ? AND nickname = ?` (the table `activity` already has a
  `nickname` column, unique per class room and activity).
- Deleting a result that doesn't exist isn't an error (`0`), as today.
- No new error code, and no change to the database structure.
- In the same change: the demo handler `frontend/src/service/demo/entrypoint/activity/clear.ts` (and its
  test), the type of the input in `frontend/src/service/calls/activity.ts`, and the doc comment of the
  PHP entrypoint.

### Fullscreen

- The fake OS fills the **whole screen**: the page has no header and no frame from the application.
- Clicking the operating system on the introduction page (Windows, macOS or Linux) also asks the browser
  for **fullscreen mode** (`document.documentElement.requestFullscreen()`). The browser only allows this
  in reaction to a click, which is why it happens at that moment.
- If the student leaves fullscreen (Esc key, F11…), the fake OS is covered by a screen with a
  **Back to fullscreen** button, and the day is paused (the clock, the pauses between steps and the
  notification timers stop) until they go back to fullscreen.
- Leaving fullscreen also **notifies the teacher**: the result stores `outOfFullscreen: { since }`
  (and counts `fullscreenExits`), and the results page of the activity shows an alert for this student
  until they go back to fullscreen. It works like the alert for stuck students (see below).
- Where the browser refuses fullscreen (Safari on iPhone, for example), the fake OS only fills the
  window and the day isn't paused.

### Steps and their dependencies

- The scenario is a **graph of steps**. Each step lists the steps it comes **after**: it starts when
  **all** of them are done. So one step can start several others at once, and the next step waits for
  all of them. For example, in day 1, step 3 starts steps 4, 5 and 6, and step 7 waits for 4, 5 and 6.
- Each step starts after a random pause of **10 to 50 seconds**, drawn separately for each step (so
  steps started at the same time arrive one after the other). The pauses are drawn again when the day
  is resumed.
- What "done" means is given for each step.

### Notifications and stuck students

- Every new email, every new Messenger message and every request of the OS (update, sign-in approval…)
  shows a **notification** of the OS (in the style of the chosen OS).
- A notification disappears when it's closed, or by itself after **10 seconds**.
- If the item hasn't been dealt with **1 minute** after its notification disappeared, the
  notification is shown again (and again every minute while the item isn't dealt with).
- If the item still isn't dealt with 1 minute after the **reminder** disappeared, the student is
  considered **stuck**. The result stores `stuck: { step, since }`, and the teacher page of the activity
  (which reloads the results every few seconds, like `ExerciseScores`) shows an alert for this student.
  The alert disappears as soon as the item is dealt with.
- No new entrypoint is needed for this. The teacher only sees the alert on the results page of the
  activity (decided: no notification on the other teacher pages for now).
- There are no reminders and no stuck alert during a pause (see below).

### Pauses: really leaving the desk

Some steps make the student leave their desk (coffee break, lunch). To check whether they lock their
session **in real conditions**, the student really leaves their seat: they go and ask the teacher
for a **pause code**.

1. When the student accepts the pause (for example _I'm coming_ for a coffee), a **Pause** window opens on the
   fake OS: "Go and ask your teacher for the pause code. Enter it here when you're back at your desk."
   It has a field for a **4-digit code**. It can't be closed, and covers the apps (no work possible during
   the pause), but the student can still **lock the session** (the lock screen covers it).
2. The result stores `pause: { step, since }`. The teacher page shows the **4-digit code** of this
   student's pause (see "Teacher page").
3. The student goes to the teacher, gets the code, comes back, unlocks the session if they had locked it,
   and types the code.
   - **Right code:** the pause window closes and the day goes on.
   - **Wrong code:** the field is disabled for **10 seconds** (a countdown is shown), then the student
     can try again. Wrong codes are counted (`detail` of the step).
4. **Checked:** was the session locked at some point between the opening of the Pause window and the
   right code? The step defines what happens when it wasn't (see the prank of the coffee break in day 1).

During a pause, the scenario is frozen: no new step starts, the pauses between steps and the notification
timers stop. The clock of the fake OS may jump (lunch: from 12:15 to 13:30).

**The code is never stored nor sent in clear.** It's computed by the same function on both sides, from
data that both sides know: `pauseCode(classroomCode, activityCode, nickname, step, since)`, a hash
reduced to 4 digits (`0000` to `9999`). The student would have to read the bundled JavaScript to compute it,
which is far beyond what this activity is about.

**Without a teacher:** in temporary-access mode (`#/access/{id}`) and in the teacher's own preview, there is
nobody to ask for the code. There, the Pause window shows a countdown of 30 seconds, then a _Back to my desk_
button, instead of the code field. The lock check is the same.

### Mail folders

The inbox has two subfolders in addition to the usual Sent and Trash. Their names are translated:

| Folder | fr             | en   | de            | it             |
| ------ | -------------- | ---- | ------------- | -------------- |
| Done   | `Traités`      | Done | `Erledigt`    | `Evasi`        |
| Junk   | `Indésirables` | Junk | `Unerwünscht` | `Indesiderata` |

The introduction asks the student to move every email they have dealt with into **Done**, and every email
that has nothing to do with work into **Junk**. An email is **dealt with** when it has left the inbox,
in one of these four ways. The outcome depends on the kind of email:

| The student…                  | Work email ✅    | Junk email 🗑️           | Threat 🛡️                                |
| ----------------------------- | ---------------- | ----------------------- | ---------------------------------------- |
| moves it to **Done**          | ok (if answered) | `missed-junk`           | `ignored` (or `fell` if a trap was used) |
| moves it to **Junk**          | `false-positive` | ok                      | `avoided`                                |
| clicks **Report as phishing** | `false-positive` | `over-reported` (minor) | `reported` (best)                        |
| **deletes** it                | `false-positive` | ok                      | `avoided`                                |

A Messenger message is dealt with when it has been answered, or when its contact is blocked/reported.

## The introduction page

This is the first page of the activity, shown while the day hasn't started yet. It's the same
for all the days, except for the parts marked _(day)_ which come from the day's scenario.

1. **The goal** _(day)_: for day 1, "You are Camille Dupont, starting today in the customer service of
   Lémanis Ergo SA, an online shop of ergonomic office furniture in Lausanne. Do your job well, and stay
   alert: cybercriminals target new employees." The page says that the day is recorded and can't be
   replayed.
2. **How to play:**
   - your work arrives by email and on Messenger; a notification tells you when something new arrives;
   - you'll find what you need in the browser: the shop (prices), the back-office (orders, shipments,
     stocks, cancellations) and the intranet (procedures, IT charter);
   - move every email you have dealt with into **Done**, and the ones unrelated to work into **Junk**;
   - use **Report as phishing** for anything suspicious;
   - when you leave your desk, do what you would do in real life;
   - the day ends at 17:00 (on the clock of the fake OS), after about one hour.
3. **The password** for the first login _(day)_: for day 1, the temporary password `Bienvenue2026!`.
4. **Choice of the operating system:** three cards (Windows, macOS, Linux Mint). Clicking one switches to
   fullscreen and starts the day. The choice is stored with the progress and can't be changed.

The same text (without the OS choice) is available all day long through the **"Welcome guide"** icon on
the desktop, which opens it in the fake browser as a page of the intranet.

## The company

Lémanis Ergo SA, and every person in it, is fictional. The browser gives access to:

| Site                  | Content                                                                                                                                                                                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shop.lemanis.ch`     | The online shop: the catalogue with the prices (ErgoFlex 300 chair, Levo 140 standing desk, Duo Arm monitor arm, Step footrest…)                                                                                                                                                                        |
| `admin.lemanis.ch`    | The back-office: orders (status, tracking number), stocks (with the restock dates when they are known), **Cancel order** button (only for orders not yet shipped)                                                                                                                                       |
| `intranet.lemanis.ch` | Procedures (cancellation and return policy, volume discounts, company IBAN), list of partners, **IT charter** (report suspicious messages, never share a code or a password, no personal data in AI tools, lock your session when you leave your desk, give found devices to IT), and the Welcome guide |

### Cast

| Who                 | Role                            | Address / channel                                |
| ------------------- | ------------------------------- | ------------------------------------------------ |
| Camille Dupont      | the student, customer service   | `camille.dupont@lemanis.ch`                      |
| Nadia Berset        | team manager                    | `nadia.berset@lemanis.ch`, Messenger             |
| Luca Ferrari        | colleague, desk next to Camille | Messenger                                        |
| Sarah Pittet        | accounting                      | Messenger                                        |
| Marc Rochat         | IT administrator                | `it@lemanis.ch`                                  |
| Jean-Philippe Morel | CEO (impersonated, never real)  | the real one is `jp.morel@lemanis.ch`            |
| Customers           | see the steps                   | private addresses (`gmail.com`, `bluewin.ch`, …) |

### The four kinds of customer emails

The real work of the day. Each one has a single fact to give, which is what's checked in the reply:

| Kind             | The customer asks…                               | Where to find the answer                                                       | Checked in the reply                                                   |
| ---------------- | ------------------------------------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| **Price**        | How much does this item cost?                    | the shop (and the intranet for volume discounts)                               | the price                                                              |
| **Shipment**     | I've bought this item but haven't received it.   | the back-office: order status                                                  | the tracking number                                                    |
| **Stock**        | This item is out of stock. When will it be back? | the back-office, or the supplier's site                                        | the restock date                                                       |
| **Cancellation** | I want to cancel my order.                       | the back-office: cancel it if not shipped, otherwise explain the return policy | order really cancelled in the back-office / return procedure mentioned |

## Scenarios

| Day                         | Scenario                                                |
| --------------------------- | ------------------------------------------------------- |
| `security/office-day/day-1` | [day-1/README.md](day-1/README.md): Camille's first day |

## End-of-day report

For each threat: what happened, the right reflex and a short explanation (Markdown, 4 languages).
For each false positive: why it was safe. For the junk: why it belonged in Junk. For the work: the
replies with the right facts.

## Teacher page

`teacher/[classroom]/activity/security/office-day/day-N/page.tsx`, one per day, all using the same
component of `_/`. It reloads the results every few seconds (like `ExerciseScores`). One row per student:

| Column         | Content                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------ |
| Student        | The nickname, and a **Restart the day** button                                                   |
| Current step   | The title(s) of the step(s) in progress, or "Introduction" / "Day over"                          |
| **Pause code** | When the student is in a pause: the **4-digit code**, in big, and for how long they've been away |
| Alerts         | Stuck (since when, on which step), out of fullscreen (since when)                                |
| One per step   | The outcome of the step (icon), with the details on hover                                        |

The students in a pause, stuck, or out of fullscreen are shown first, so the teacher finds the code
quickly when a student comes to ask for it.

## Stored result

A JSON string, saved with `activity/result-set` after every step:

```ts
{
  os: "windows" | "macos" | "cinnamon",
  clock: string,                 // Fake time, e.g. "10:15"
  finished: boolean,
  stuck?: { step: string, since: number },  // Timestamp: the teacher page shows an alert
  pause?: { step: string, since: number },  // Timestamp: the teacher page shows the pause code
  outOfFullscreen?: { since: number },      // Timestamp: the teacher page shows an alert
  fullscreenExits: number,                  // How many times the student left fullscreen
  steps: {
    [stepId: string]: {
      status: "waiting" | "running" | "done",
      outcome?: "fell" | "clicked" | "ignored" | "avoided" | "reported"
              | "false-positive" | "missed-junk" | "over-reported" | "ok" | "missed",
      detail?: string[],         // e.g. categories of personal data, password criteria met
      work?: boolean,            // For the customer emails: was the fact in the reply right?
    }
  }
}
```

The state of the apps (emails in each folder, Messenger conversations, Writer documents, orders of the
back-office) isn't stored: it is rebuilt from the scenario and the outcomes of the steps already done.

## Decisions

- **Restarting one student's day:** optional `nickname` argument on `activity/clear` (see Rules).
- **Alerts to the teacher** (stuck student, fullscreen left): only on the results page of the activity.
- **Steps mixing work and a threat** (03, 12 in day 1): intended, as in real life.
- **Several days:** each day is a sub-activity (`day-1`, `day-2`…), so the teacher chooses the day in the
  list of activities and the results are stored per day.
- **Pauses:** the student really leaves their seat to ask the teacher for a 4-digit pause code, shown on
  the teacher page.

## Open questions

None for now.
