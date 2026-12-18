import { gotoTarget } from "@/app/routes";
import { useConfirm } from "@/components/Confirm";
import { useModalDialog } from "@/components/ModalDialog";
import { Notif } from "@/components/Notification";
import { ClassItem } from "@/service/calls/class";
import {
  makePresentationActivityCode,
  parsePresentationActivityCode,
} from "@/service/calls/presentation";
import { useServiceActivityCurrentSet } from "@/service/hooks/activity";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServiceClassList } from "@/service/hooks/class";

import { RoomPicker } from "./RoomPicker";
import { useTranslation } from "./translation";

/**
 * Start and stop the broadcast of a presentation to the students of a class room:
 * its current activity becomes `presentation/{id}/{page}` (see `makePresentationActivityCode()`).
 * The teacher controls the slideshow from another tab.
 */
export function useBroadcastButton(presentationId: number) {
  const tr = useTranslation();
  const confirm = useConfirm();
  const dialog = useModalDialog();
  const classes = useServiceClassList();
  const currentSet = useServiceActivityCurrentSet();
  const translateError = useApiErrorTranslator();
  const fail = (error: unknown) => Notif.error(translateError(error));
  // Usually one, unless the teacher has started it from several tabs.
  const rooms = (classes.data ?? []).filter(
    (room) => parsePresentationActivityCode(room.activity)?.presentationId === presentationId,
  );
  const start = (room: ClassItem) => {
    dialog.hide();
    // Still in the click handler: the browser allows opening a new tab.
    openSlideshowTab(presentationId, room.code);
    currentSet
      .mutate({
        classroomCode: room.code,
        activityCode: makePresentationActivityCode(presentationId, 1),
      })
      .catch(fail);
  };

  return {
    /** Must be rendered. */
    dialog: dialog.element,
    /** The class rooms this presentation is broadcast to. */
    rooms,
    isPending: currentSet.isPending,
    pick: () => dialog.show(<RoomPicker onPick={start} onCancel={dialog.hide} />),
    open: (room: ClassItem) => openSlideshowTab(presentationId, room.code),
    /** Stop the broadcast in all the class rooms, after a confirmation. */
    stop: async () => {
      const names = rooms.map(({ name }) => name).join(", ");
      if (!(await confirm({ title: tr.stop, content: tr.stopConfirm$(names) }))) return;

      try {
        for (const room of rooms) {
          await currentSet.mutate({ classroomCode: room.code, activityCode: null });
        }
      } catch (error) {
        fail(error);
      }
    },
  };
}

/**
 * Open (or focus) the tab where the teacher controls the slideshow broadcast to a class room.
 * Caution: browsers only allow it in the handler of a user action (a click...).
 */
function openSlideshowTab(presentationId: number, classroomCode: string) {
  gotoTarget(
    `classroom-slideshow-${classroomCode}`,
    "/teacher/presentations/[presentation]/broadcast/[classroom]",
    presentationId,
    classroomCode,
  );
}
