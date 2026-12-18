import { Theme, ViewDialog, ViewSpinner } from "@tolokoban/ui";

import { ClassItem } from "@/service/calls/class";
import { useServiceClassList } from "@/service/hooks/class";

import { useTranslation } from "./translation";

import Styles from "./RoomPicker.module.css";

const $ = Theme.classNames;

export interface RoomPickerProps {
  className?: string;
  /** Called in the click handler: it can open a new tab. */
  onPick(this: void, room: ClassItem): void;
  onCancel(this: void): void;
}

/** Dialog listing the class rooms of the teacher: a click on one of them picks it. */
export function RoomPicker({ className, onPick, onCancel }: RoomPickerProps) {
  const tr = useTranslation();
  const { isLoading, error, data } = useServiceClassList();

  return (
    <ViewDialog title={tr.title} buttonCancel={{ children: tr.cancel, onClick: onCancel }}>
      <div className={$.join(className, Styles.roomPicker)}>
        <p>{tr.hint}</p>
        {isLoading && <ViewSpinner />}
        {error && <p>{error.message}</p>}
        {data?.length === 0 && <p>{tr.empty}</p>}
        <ul>
          {data?.map((room) => (
            <li key={room.id}>
              <button type="button" onClick={() => onPick(room)}>
                <strong>{room.name}</strong>
                <code>{room.code}</code>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </ViewDialog>
  );
}
