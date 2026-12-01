import { AccessRow } from "../db/tables";
import { DemoContext, isInt } from "../context";

/**
 * Translation of `backend/www/api/access.php`.
 */

/** Number of seconds in a day. */
export const ACCESS_SECONDS_PER_DAY = 86400;

/** Maximum number of days of validity of a temporary access. */
export const ACCESS_MAX_DAYS = 365;

const RX_ACCESS_ID = /^[0-9a-f]{32}$/;
const RX_ACTIVITY_CODE = /^[\w-]+(\/[\w-]+)*$/;
const RX_WRITTEN = /^written(\/|$)/;
const ACTIVITY_CODE_MAX_LENGTH = 255;

/** Is `id` a valid ID of temporary access (32 hexadecimal chars)? */
export function isAccessId(id: unknown): id is string {
  return typeof id === "string" && RX_ACCESS_ID.test(id);
}

/**
 * Is `code` the code of an activity that can be shared with a temporary access?
 * The written productions are excluded: they depend on data of a class room.
 */
export function isShareableActivityCode(code: unknown): code is string {
  return (
    typeof code === "string" &&
    code.length <= ACTIVITY_CODE_MAX_LENGTH &&
    RX_ACTIVITY_CODE.test(code) &&
    !RX_WRITTEN.test(code)
  );
}

/** Is `days` a valid number of days of validity? */
export function isAccessDays(days: unknown): days is number {
  return isInt(days) && days >= 1 && days <= ACCESS_MAX_DAYS;
}

/** `bin2hex(random_bytes(16))` in PHP. */
export function createAccessId(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/**
 * Replaces `password_hash()` of PHP, which does not exist in the browser.
 * A SHA-256 without salt is enough here: the demo database never leaves the browser.
 * @returns The SHA-256 of `password`, in hexadecimal.
 */
export async function hashAccessPassword(password: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** @returns The access with this ID, or `undefined`. */
export async function getAccess(ctx: DemoContext, id: string): Promise<AccessRow | undefined> {
  return ctx.db.get("access", id);
}
