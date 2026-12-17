import { IconEdit, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { ApiError } from "@/service/calls/service";

import { useTranslation } from "./translation";

import Styles from "./OverviewCard.module.css";

const $ = Theme.classNames;

export interface OverviewCardProps {
  className?: string;
  title: string;
  /** If `true`, the title, the content and the buttons are on the same line. */
  inline?: boolean;
  /** Displayed above the content, if any. */
  error?: ApiError | null;
  /** If undefined, there is no "edit" button. */
  onEdit?(this: void): void;
  /** Other floating buttons, displayed before the "edit" button. */
  buttons?: React.ReactNode;
  children: React.ReactNode;
}

/** A section of the overview of a class: title, content and floating buttons. */
export function OverviewCard({
  className,
  title,
  inline = false,
  error,
  onEdit,
  buttons,
  children,
}: OverviewCardProps) {
  const tr = useTranslation();

  return (
    <section className={$.join(className, Styles.overviewCard, inline && Styles.inline)}>
      <header>{title}</header>
      <div>
        {error && <div className={Styles.error}>{error.message}</div>}
        {children}
      </div>
      <footer>
        {buttons}
        {onEdit && (
          <ViewTooltip attach="top-right" content={tr.edit}>
            <ViewFloatingButton size="S" icon={IconEdit} onClick={onEdit} />
          </ViewTooltip>
        )}
      </footer>
    </section>
  );
}
