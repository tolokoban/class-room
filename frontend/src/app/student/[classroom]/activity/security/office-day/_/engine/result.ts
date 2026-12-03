import { isType } from "@tolokoban/type-guards";

import { type DayResult, OS_KINDS, type OsKind } from "../types";

/** @returns The result of a day that has just started. */
export function createResult(os: OsKind, clock: number): DayResult {
  return {
    version: 1,
    os,
    finished: false,
    clock,
    steps: {},
    world: {
      mails: {},
      sent: [],
      chats: {},
      blocked: [],
      requests: {},
      files: [],
      usbPlugged: false,
      cancelledOrders: [],
      passwordChanged: false,
    },
  };
}

/**
 * @returns The result stored with `activity/result-set`, or `null` if there's none
 * or if it's invalid (only the main fields are checked).
 */
export function parseResult(json: string | null | undefined): DayResult | null {
  if (!json) return null;

  try {
    const data: unknown = JSON.parse(json);
    if (
      isType(data, {
        version: "number",
        os: "string",
        finished: "boolean",
        clock: "number",
        steps: ["map", { status: "string" }],
        world: { mails: ["map", "unknown"], chats: ["map", "unknown"] },
      }) &&
      data.version === 1 &&
      OS_KINDS.includes(data.os as OsKind)
    ) {
      return data as unknown as DayResult;
    }
  } catch (error) {
    console.error("Invalid result of the office day:", json, error);
  }
  return null;
}
