import AtomicState from "@tolokoban/react-state";
import { isString, isType } from "@tolokoban/type-guards";
import { getComputerId } from "./computer-id";
import { persistInSessionStorage } from "./session-storage";
import { shareWithOtherTabs } from "./tab-sync";

export const State = {
  language: new AtomicState(navigator.language, {
    storage: {
      id: "language",
      guard: isString,
    },
    transform(value: string) {
      const lang = value.trim().substring(0, 2).toLocaleLowerCase();
      return ["en", "fr", "it"].includes(lang) ? lang : "en";
    },
  }),
  /** Pseudo of the student, remembered for the next connection. */
  nickname: new AtomicState("", {
    storage: { id: "nickname", guard: isString },
  }),
  classroom: new AtomicState("", {
    storage: { id: "classroom", guard: isString },
  }),
  /**
   * Unique identifier of this computer, kept in the local storage.
   * `AtomicState` only writes in the storage when the value changes:
   * that's why `getComputerId()` stores it itself.
   */
  computer: new AtomicState(getComputerId()),
  /** A `Teacher`, the pseudo of a student, or `null` if nobody is connected. */
  user: new AtomicState<null | string | Teacher>(null),
  /**
   * Not `null` in temporary-access mode: a visitor has opened the link `#/access/{id}`
   * of a teacher, and sees one activity as a fake student (see `@/service/temporary-access`).
   */
  temporaryAccess: new AtomicState<TemporaryAccess | null>(null),
  /** `true` while we are asking the other tabs who is connected. */
  userPending: new AtomicState(false),
  /**
   * If `true`, a teacher sees the checkboxes over the right answers of a quiz.
   * Off by default, because the screen can be shown to the students on a videoprojector.
   */
  showQuizAnswers: new AtomicState(false),
};

export interface Teacher {
  id: number;
  name: string;
  login: string;
  roles: string[];
}
export function isTeacher(data: unknown): data is Teacher {
  return isType(data, {
    id: "number",
    name: "string",
    login: "string",
    roles: ["array", "string"],
  });
}

/** A temporary access opened by the visitor (see `State.temporaryAccess`). */
export interface TemporaryAccess {
  /** Field `id` of table `access`. */
  id: string;
  /** Code of the activity, e.g. `security/cypher/vigenere`. */
  activity: string;
  /** UNIX timestamp in seconds. */
  expiration: number;
}

export function isTemporaryAccess(data: unknown): data is TemporaryAccess {
  return isType(data, { id: "string", activity: "string", expiration: "number" });
}

function isConnectedUser(data: unknown): data is string | Teacher {
  return (isString(data) && data.trim() !== "") || isTeacher(data);
}

/**
 * Remember who is connected for the duration of the browser session,
 * so that a page refresh or a new tab does not ask for the login again.
 */
persistInSessionStorage(State.temporaryAccess, "temporary-access", isTemporaryAccess);
persistInSessionStorage(State.user, "user", isConnectedUser);
// The fake student of the temporary-access mode must stay in its tab,
// and must not be replaced by the user of another tab.
shareWithOtherTabs(
  State.user,
  State.userPending,
  "user",
  isConnectedUser,
  () => State.temporaryAccess.value === null,
);
