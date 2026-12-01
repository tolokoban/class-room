import { useTemporaryAccessGuard } from "./hooks";

/**
 * In temporary-access mode, disconnect the fake student and go back to the home page
 * if they leave the page of the activity, or once the access expires
 * (or is deleted by the teacher). Renders nothing.
 */
export function TemporaryAccessGuard() {
  useTemporaryAccessGuard();

  return null;
}
