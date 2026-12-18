import { IconClose, ViewButton, ViewSpinner } from "@tolokoban/ui";

import { useTranslation } from "./translation";

export interface PhaseMessageProps {
  /** The broadcast is starting (`waiting`), or it is over (`ended`). */
  phase: "waiting" | "ended";
}

/** What covers the slide while it is not broadcast. */
export function PhaseMessage({ phase }: PhaseMessageProps) {
  const tr = useTranslation();
  if (phase === "waiting") return <ViewSpinner>{tr.waiting}</ViewSpinner>;

  return (
    <>
      <p>{tr.ended}</p>
      {/* Only works for a tab opened by a script, like this one (see `BroadcastButton`). */}
      <ViewButton icon={IconClose} onClick={() => globalThis.close()}>
        {tr.close}
      </ViewButton>
    </>
  );
}
