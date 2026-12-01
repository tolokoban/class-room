import { isNumber, isString, isType } from "@tolokoban/type-guards";

import { api, ApiError, ApiErrorTypeAssertion, backendApi, throwIfError } from "./service";

/** A temporary access to an activity (table `access`). */
export interface AccessItem {
  /** Random token: the link is `#/access/{id}`. */
  id: string;
  /** Short title, for the teacher to remember the purpose of this access. */
  title: string;
  /** Code of the activity, e.g. `security/cypher/vigenere`. */
  activity: string;
  /** UNIX timestamp in seconds. */
  expiration: number;
}

export interface AccessAddInput {
  title: string;
  /** Code of the activity, e.g. `security/cypher/vigenere` (no written production). */
  activity: string;
  password: string;
  /** Number of days of validity, from now (between 1 and 365). */
  days: number;
}

/**
 * Create a temporary access to an activity, owned by the current teacher.
 * @returns The ID of the new access.
 */
export async function accessAdd(input: AccessAddInput): Promise<string> {
  const result = await api("access/add", input);
  throwIfError(result, {
    [ApiError.ACCESS_ADD_INVALID_INPUT]: "Invalid input.",
    [ApiError.ACCESS_ADD_DATABASE_ERROR]: "Database error while creating the temporary access.",
  });
  if (!isString(result)) throw new ApiErrorTypeAssertion('Invalid response for "access/add"');
  return result;
}

/**
 * List the temporary accesses of the current teacher (the expired ones too),
 * the most recent expiration first.
 */
export async function accessList(): Promise<AccessItem[]> {
  const result = await api("access/list");
  if (
    !isType(result, [
      "array",
      { id: "string", title: "string", activity: "string", expiration: "number" },
    ])
  ) {
    throw new ApiErrorTypeAssertion('Invalid response for "access/list"');
  }
  return result;
}

export interface AccessDeleteInput {
  /** Field `id` of table `access`. */
  id: string;
}

/**
 * Delete a temporary access of the current teacher: its link does not work anymore.
 */
export async function accessDelete(input: AccessDeleteInput): Promise<void> {
  const result = await api("access/delete", input);
  throwIfError(result, {
    [ApiError.ACCESS_DELETE_INVALID_INPUT]: "Invalid input.",
    [ApiError.ACCESS_DELETE_NOT_FOUND]: "This temporary access does not exist.",
    [ApiError.ACCESS_DELETE_FORBIDDEN]: "You are not the owner of this temporary access.",
    [ApiError.ACCESS_DELETE_DATABASE_ERROR]: "Database error while deleting the temporary access.",
  });
}

export interface AccessExtendInput {
  /** Field `id` of table `access`. */
  id: string;
  /** Number of days of validity, from now (between 1 and 365). */
  days: number;
}

/**
 * Set the expiration of a temporary access of the current teacher to `days` days from now.
 * @returns The new expiration (UNIX timestamp in seconds).
 */
export async function accessExtend(input: AccessExtendInput): Promise<number> {
  const result = await api("access/extend", input);
  throwIfError(result, {
    [ApiError.ACCESS_EXTEND_INVALID_INPUT]: "Invalid input.",
    [ApiError.ACCESS_EXTEND_NOT_FOUND]: "This temporary access does not exist.",
    [ApiError.ACCESS_EXTEND_FORBIDDEN]: "You are not the owner of this temporary access.",
    [ApiError.ACCESS_EXTEND_DATABASE_ERROR]: "Database error while extending the temporary access.",
  });
  if (!isNumber(result)) throw new ApiErrorTypeAssertion('Invalid response for "access/extend"');
  return result;
}

export interface AccessPasswordInput {
  /** Field `id` of table `access`. */
  id: string;
  /** The new password (not empty). */
  password: string;
}

/**
 * Change the password of a temporary access of the current teacher.
 * The visitors who have already opened it are not disconnected.
 */
export async function accessPassword(input: AccessPasswordInput): Promise<void> {
  const result = await api("access/password", input);
  throwIfError(result, {
    [ApiError.ACCESS_PASSWORD_INVALID_INPUT]: "Invalid input.",
    [ApiError.ACCESS_PASSWORD_NOT_FOUND]: "This temporary access does not exist.",
    [ApiError.ACCESS_PASSWORD_FORBIDDEN]: "You are not the owner of this temporary access.",
    [ApiError.ACCESS_PASSWORD_DATABASE_ERROR]:
      "Database error while changing the password of the temporary access.",
  });
}

export interface AccessCheckInput {
  /** Field `id` of table `access`. */
  id: string;
}

/**
 * Check that a temporary access exists and has not expired.
 * It is always sent to the backend, even in temporary-access mode.
 * @returns The expiration (UNIX timestamp in seconds).
 */
export async function accessCheck(input: AccessCheckInput): Promise<number> {
  const result = await backendApi("access/check", input);
  throwIfError(result, {
    [ApiError.ACCESS_CHECK_INVALID_INPUT]: "Invalid input.",
    [ApiError.ACCESS_CHECK_NOT_FOUND]: "This temporary access does not exist.",
    [ApiError.ACCESS_CHECK_EXPIRED]: "This temporary access has expired.",
  });
  if (!isNumber(result)) throw new ApiErrorTypeAssertion('Invalid response for "access/check"');
  return result;
}

export interface AccessOpenInput {
  /** Field `id` of table `access`. */
  id: string;
  password: string;
}

export interface AccessOpenOutput {
  /** Code of the activity, e.g. `security/cypher/vigenere`. */
  activity: string;
  /** UNIX timestamp in seconds. */
  expiration: number;
}

/**
 * Open a temporary access with its password.
 * It is always sent to the backend, even in demo mode.
 */
export async function accessOpen(input: AccessOpenInput): Promise<AccessOpenOutput> {
  const result = await backendApi("access/open", input);
  throwIfError(result, {
    [ApiError.ACCESS_OPEN_INVALID_INPUT]: "Invalid input.",
    [ApiError.ACCESS_OPEN_NOT_FOUND]: "This temporary access does not exist.",
    [ApiError.ACCESS_OPEN_EXPIRED]: "This temporary access has expired.",
    [ApiError.ACCESS_OPEN_WRONG_PASSWORD]: "Wrong password.",
  });
  if (!isType(result, { activity: "string", expiration: "number" })) {
    throw new ApiErrorTypeAssertion('Invalid response for "access/open"');
  }
  return result;
}
