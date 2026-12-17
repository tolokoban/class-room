import { useServiceFileNotes } from "@/service/hooks/file";
import { useServiceRoomSeats } from "@/service/hooks/room";
import { useServiceWrittenClassroom } from "@/service/hooks/written";

/**
 * Data summarized in the overview of a class room.
 * Beware: `notes` are the saved ones, not the draft being edited in the "Notes" tab.
 */
export function useOverview(classroom: string) {
  return {
    written: useServiceWrittenClassroom(classroom, false),
    seats: useServiceRoomSeats(classroom),
    notes: useServiceFileNotes(classroom),
  };
}
