import { Theme, ViewSpinner, ViewTab, ViewTabs } from "@tolokoban/ui";

import { Md } from "@/components/Md";
import { UiButton } from "@/components/UiButton";

import { useNotesTab } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./NotesTab.module.css";

const $ = Theme.classNames;

export interface NotesTabProps {
  className?: string;
  /** Code of the class room. Beware: use it as `key` too, to reset the draft when it changes. */
  classroom: string;
}

/**
 * Markdown notes of the teacher for a class room. It fills the height of its container.
 * Drafts are kept in the session storage until they are saved on the server.
 */
export function NotesTab({ className, classroom }: NotesTabProps) {
  const tr = useTranslation();
  const notes = useNotesTab(classroom);

  if (notes.isLoading) return <ViewSpinner />;
  if (notes.error) return <div className={Styles.error}>{notes.error.message}</div>;

  return (
    <div className={$.join(className, Styles.notesTab)}>
      <ViewTabs className={Styles.tabs} color="primary-3">
        <ViewTab key="edit" label={tr.edit}>
          <textarea
            value={notes.content}
            placeholder={tr.placeholder}
            spellCheck
            onChange={(evt) => notes.update(evt.target.value)}
          />
        </ViewTab>
        <ViewTab key="view" label={tr.view}>
          {notes.content.trim() ? <Md value={notes.content} /> : <em>{tr.empty}</em>}
        </ViewTab>
      </ViewTabs>
      <footer>
        {notes.isModified && <em>{tr.modified}</em>}
        <UiButton enabled={notes.isModified} waiting={notes.isPending} onClick={notes.save}>
          {tr.save}
        </UiButton>
      </footer>
    </div>
  );
}
