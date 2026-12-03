import { isType } from "@tolokoban/type-guards";

/**
 * What the student typed and must never be sent to the backend: the bodies of the emails sent
 * and the texts of the documents. The password is here too, but it's also stored in the result
 * (`DayResult.password`), for the teacher page.
 * It is kept in the session storage, so a reload of the page doesn't lose it.
 */
export interface SessionData {
  password?: string;
  /** Bodies of the sent emails, per id of `SentMail`. */
  bodies: Record<string, string>;
  /** Texts of the documents saved in Writer, per path. */
  documents: Record<string, string>;
}

/**
 * Session storage of the private data of a day, for one student.
 * Every access is wrapped in try/catch: the storage can be unavailable.
 */
export class SessionStore {
  private readonly key: string;
  readonly data: SessionData;

  constructor(key: string) {
    this.key = `office-day/${key}`;
    this.data = this.load();
  }

  save() {
    try {
      sessionStorage.setItem(this.key, JSON.stringify(this.data));
    } catch (error) {
      console.error("Unable to save the session of the office day:", error);
    }
  }

  clear() {
    this.data.password = undefined;
    this.data.bodies = {};
    this.data.documents = {};
    try {
      sessionStorage.removeItem(this.key);
    } catch (error) {
      console.error("Unable to clear the session of the office day:", error);
    }
  }

  private load(): SessionData {
    try {
      const data: unknown = JSON.parse(sessionStorage.getItem(this.key) ?? "null");
      if (
        isType(data, {
          password: ["?", "string"],
          bodies: ["map", "string"],
          documents: ["map", "string"],
        })
      ) {
        return data;
      }
    } catch (error) {
      console.error("Unable to load the session of the office day:", error);
    }
    return { bodies: {}, documents: {} };
  }
}
