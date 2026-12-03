/** @returns The number of minutes since midnight of a time written "09:40". */
export function parseClock(time: string): number {
  const [hours, minutes] = time.split(":").map((part) => parseInt(part, 10));
  return (hours || 0) * 60 + (minutes || 0);
}

/** @returns The time "09:40" of a number of minutes since midnight. */
export function formatClock(minutes: number): string {
  const hours = Math.floor(minutes / 60) % 24;
  const rest = Math.floor(minutes % 60);
  return `${`${hours}`.padStart(2, "0")}:${`${rest}`.padStart(2, "0")}`;
}

/** Real seconds for one minute of the fake clock, between two steps. */
export const SECONDS_PER_FAKE_MINUTE = 12;

/** The fake clock never runs more than this, in minutes, ahead of the last step started. */
export const MAX_CLOCK_DRIFT = 15;
