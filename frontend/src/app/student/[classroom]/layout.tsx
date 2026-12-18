import { ActivityWatcher } from "./_/ActivityWatcher";
import { ScreenWatcher } from "./_/ScreenWatcher";
import { useRouteParamAsString } from "@/app/routes";
import { isEmbedded } from "@/utils/embedded";
import { useRoomEnter } from "./hooks";

export default function Layout({ children }: { children: React.ReactNode }) {
  const classroom = useRouteParamAsString("classroom");
  // In a frame (an activity slide of a broadcast presentation), the page is the one
  // of the slide: it must not follow the current activity (the presentation itself).
  const embedded = isEmbedded();
  useRoomEnter(embedded ? "" : classroom);
  if (embedded) return <>{children}</>;

  return (
    <>
      <ActivityWatcher classroom={classroom} />
      <ScreenWatcher classroom={classroom} />
      {children}
    </>
  );
}
