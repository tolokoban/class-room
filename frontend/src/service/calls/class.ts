import { isType } from "@tolokoban/type-guards";

import { api, ApiError, ApiErrorTypeAssertion, ApiOptions, throwIfError } from "./service";

export interface ClassItem {
  id: number;
  /** The code to give the students to access the class. */
  code: string;
  name: string;
  /** Markdown description. */
  description: string;
  /** Maximum number of students that can join the class room at the same time. */
  maxStudents: number;
  /**
   * Code of the current activity (`presentation/12/3` while presentation 12 is broadcast),
   * or `null`.
   */
  activity: string | null;
}

/**
 * List all the class rooms of the current teacher, sorted by name.
 */
export async function classList(): Promise<ClassItem[]> {
  const result = await api("class/list");
  if (!isClassItemArray(result)) {
    throw new ApiErrorTypeAssertion('Invalid response for "class/list"');
  }
  return result;
}

export interface ClassAddInput {
  /** The code to give the students to access the class. Must be unique. */
  code: string;
  name: string;
  /** Markdown description (default to ""). */
  description?: string;
  /** Maximum number of students that can join the class room at the same time (default to 24). */
  maxStudents?: number;
}

/**
 * Create a new class room owned by the current teacher.
 * @returns The ID of the new class room.
 */
export async function classAdd(input: ClassAddInput): Promise<number> {
  const result = await api("class/add", input);
  throwIfError(result, {
    [ApiError.CLASS_ADD_INVALID_INPUT]: "Invalid input.",
    [ApiError.CLASS_ADD_CODE_USED]: `Code "${input.code}" is already used by another class room.`,
    [ApiError.CLASS_ADD_DATABASE_ERROR]: "Database error while creating the class room.",
  });
  if (typeof result !== "number") {
    throw new ApiErrorTypeAssertion('Invalid response for "class/add"');
  }
  return result;
}

export interface ClassUpdateInput {
  /** Field `id` of table `class`. */
  id: number;
  code?: string;
  name?: string;
  description?: string;
  maxStudents?: number;
}

/**
 * Update a class room owned by the current teacher. Only the given fields are updated.
 */
export async function classUpdate(input: ClassUpdateInput): Promise<void> {
  const result = await api("class/update", input);
  throwIfError(result, {
    [ApiError.CLASS_UPDATE_INVALID_INPUT]: "Invalid input.",
    [ApiError.CLASS_UPDATE_NOT_FOUND]: `There is no class room with ID #${input.id}.`,
    [ApiError.CLASS_UPDATE_FORBIDDEN]: `You are not the owner of class room #${input.id}.`,
    [ApiError.CLASS_UPDATE_CODE_USED]: `Code "${input.code}" is already used by another class room.`,
    [ApiError.CLASS_UPDATE_DATABASE_ERROR]: "Database error while updating the class room.",
  });
}

export interface ClassDeleteInput {
  /** Field `id` of table `class`. */
  id: number;
}

/**
 * Delete a class room owned by the current teacher,
 * with all the results of its activities.
 */
export async function classDelete(input: ClassDeleteInput): Promise<void> {
  const result = await api("class/delete", input);
  throwIfError(result, {
    [ApiError.CLASS_DELETE_INVALID_INPUT]: "Invalid input.",
    [ApiError.CLASS_DELETE_NOT_FOUND]: `There is no class room with ID #${input.id}.`,
    [ApiError.CLASS_DELETE_FORBIDDEN]: `You are not the owner of class room #${input.id}.`,
    [ApiError.CLASS_DELETE_DATABASE_ERROR]: "Database error while deleting the class room.",
  });
}

export interface ClassScreenSetInput {
  /** Field `code` of table `class`. */
  classroomCode: string;
  /**
   * Room of the signaling server where the screen is shared
   * (16 to 64 characters among "A-Z a-z 0-9 _ -"), or `null` to stop the screen sharing.
   */
  screen: string | null;
}

/**
 * Start, refresh (heartbeat) or stop the screen sharing of a class room owned by the current teacher.
 * Caution: without a new call within 60 seconds, the screen sharing is considered over.
 * Use `{ keepalive: true }` to stop the sharing while the page is being closed.
 */
export async function classScreenSet(
  input: ClassScreenSetInput,
  options?: ApiOptions,
): Promise<void> {
  const result = await api("class/screen-set", input, options);
  throwIfError(result, {
    [ApiError.CLASS_SCREEN_SET_INVALID_INPUT]: "Invalid input.",
    [ApiError.CLASS_SCREEN_SET_NOT_FOUND]: `Class room "${input.classroomCode}" does not exist.`,
    [ApiError.CLASS_SCREEN_SET_FORBIDDEN]: `You are not the owner of class room "${input.classroomCode}".`,
    [ApiError.CLASS_SCREEN_SET_DATABASE_ERROR]: "Database error while updating the screen sharing.",
  });
}

export interface ClassScreenGetInput {
  /** Field `code` of table `class`. */
  classroomCode: string;
}

/**
 * @returns The room of the signaling server where the teacher shares their screen,
 * or `null` if there is no (living) screen sharing in this class room.
 */
export async function classScreenGet(input: ClassScreenGetInput): Promise<string | null> {
  const result = await api("class/screen-get", input);
  throwIfError(result, {
    [ApiError.CLASS_SCREEN_GET_INVALID_INPUT]: "Invalid input.",
    [ApiError.CLASS_SCREEN_GET_NOT_FOUND]: `Class room "${input.classroomCode}" does not exist.`,
  });
  if (result !== null && typeof result !== "string") {
    throw new ApiErrorTypeAssertion('Invalid response for "class/screen-get"');
  }
  return result;
}

function isClassItemArray(data: unknown): data is ClassItem[] {
  return isType(data, [
    "array",
    {
      id: "number",
      code: "string",
      name: "string",
      description: "string",
      maxStudents: "number",
      activity: ["|", "null", "string"],
    },
  ]);
}
