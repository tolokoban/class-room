import { CLASSROOM_CODE } from "./mode";

/** Same default as the column `max_students` of table `class`. */
const MAX_STUDENTS = 24;

/**
 * Make sure that the fake class room "Atelier" exists in the IndexedDB database,
 * with `activity` as current activity (otherwise, the student pages would send the
 * fake student to another activity, see `ActivityWatcher`).
 * The database is shared with the demo mode: if the "Demo Teacher" has created
 * a class room with the same code, it is reused.
 */
export async function prepareWorkshop(activity: string) {
  // Loaded on demand, like in `api()`: the demo handlers are heavy.
  const { getDemoContext } = await import("@/service/demo/api");
  const { db, user } = getDemoContext();
  const code = CLASSROOM_CODE.toLowerCase();
  const found = await db.findOne("class", (row) => row.code.toLowerCase() === code);
  if (found) {
    await db.update("class", found.id, { activity });
    return;
  }

  await db.insert("class", {
    user: user.id,
    code: CLASSROOM_CODE,
    name: CLASSROOM_CODE,
    description: "",
    activity,
    max_students: MAX_STUDENTS,
  });
}
