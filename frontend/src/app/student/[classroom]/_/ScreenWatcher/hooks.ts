import React from "react";

import { useServiceClassScreen } from "@/service/hooks/class";
import { getScreenViewerWindowName, openInTab } from "@/service/screen-share";
import { State } from "@/state";

/**
 * @returns The room of the screen sharing to propose to the student (`null` if none),
 * and the handlers of their answer. Each sharing is only proposed once per page load.
 */
export function useScreenWatcher(classroom: string) {
  const user = State.user.useValue();
  const isStudent = typeof user === "string";
  const screen = useServiceClassScreen(isStudent ? classroom : "");
  // Rooms the student has already answered (accepted or refused).
  const [answered, setAnswered] = React.useState<string[]>([]);
  const room =
    isStudent && typeof screen.data === "string" && !answered.includes(screen.data)
      ? screen.data
      : null;
  const answer = () => {
    if (room) setAnswered((rooms) => [...rooms, room]);
  };
  return {
    room,
    accept() {
      // Called in the click handler: the browser allows opening a new tab.
      if (room) openInTab(`/screen/${room}`, getScreenViewerWindowName(room));
      answer();
    },
    refuse: answer,
  };
}
