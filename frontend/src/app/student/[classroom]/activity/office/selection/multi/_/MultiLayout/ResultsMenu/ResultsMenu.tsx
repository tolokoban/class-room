import { Theme, ViewDialog } from "@tolokoban/ui";

import { ConfirmReset } from "./ConfirmReset";
import { useResultsMenu } from "./hooks";
import { ModalDialog } from "@/components/ModalDialog";

import Styles from "./ResultsMenu.module.css";

const $ = Theme.classNames;

export interface ResultsMenuProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
  /** Number (starting at 1) of the current page. */
  page: number;
  onClose(): void;
}

/**
 * For each exercise of the current page, the number of students (seated in the class room)
 * who succeeded in it, like `Exercice 1 : 3 / 12`. The numbers are refreshed every few seconds.
 * The button "Réinitialiser" deletes the results of all the students (all the pages),
 * after a confirmation.
 */
export function ResultsMenu({ className, classroom, page, onClose }: ResultsMenuProps) {
  const { tr, exercises, seated, reset } = useResultsMenu(classroom, page);
  return (
    <ViewDialog
      className={$.join(className, Styles.resultsMenu)}
      title={tr.title$(`${page}`)}
      buttonCancel={{ children: tr.reset, onClick: reset.ask, waiting: reset.isPending }}
      buttonValidate={{ children: tr.close, onClick: onClose }}
    >
      <ModalDialog open={reset.asking} onCancel={reset.cancel}>
        <ConfirmReset onCancel={reset.cancel} onConfirm={reset.confirm} />
      </ModalDialog>
      <table>
        <tbody>
          {exercises.map(({ id, number, title, count }) => (
            <tr key={id}>
              <td>{tr.exercise$(`${number}`)}</td>
              <td>{title}</td>
              <td>
                <b>{count}</b> / {seated}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ViewDialog>
  );
}
