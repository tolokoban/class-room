import {
  IconArrowLeft,
  IconArrowRight,
  Theme,
  ViewFloatingButton,
  ViewTooltip,
} from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useTranslation } from "../../translation";

import Styles from "./StepLayout.module.css";

const $ = Theme.classNames;

export interface StepLayoutProps {
  className?: string;
  /** 0 for the introduction, then 1 to 3. */
  step: number;
  title: string;
  children: React.ReactNode;
  /** Go back to the previous step. Omit it for the first step. */
  onPrevious?(): void;
  /** Go to the next step. Omit it for the last step. */
  onNext?(): void;
  /** The "next" button is disabled when `false`. */
  nextEnabled?: boolean;
}

/**
 * Right column of the page for one step: a header with its number, its title and
 * the floating buttons (arrows) to go to the previous or next step, then its content (scrollable),
 * ending with an "Étape suivante" button (if there is a next step).
 */
export function StepLayout({
  className,
  step,
  title,
  children,
  onPrevious,
  onNext,
  nextEnabled = true,
}: StepLayoutProps) {
  const tr = useTranslation();
  return (
    <section className={$.join(className, Styles.stepLayout)}>
      <header>
        {/* The introduction (step 0) is not counted: its title is shown alone. */}
        <div>{step > 0 ? tr.step$(`${step}`, title) : title}</div>
        {onPrevious && (
          <ViewTooltip content={tr.previous} attach="top-right">
            <span aria-label={tr.previous}>
              <ViewFloatingButton size="S" icon={IconArrowLeft} onClick={onPrevious} />
            </span>
          </ViewTooltip>
        )}
        {onNext && (
          <ViewTooltip content={tr.next} attach="top-right">
            <span aria-label={tr.next}>
              <ViewFloatingButton
                size="S"
                icon={IconArrowRight}
                enabled={nextEnabled}
                onClick={onNext}
              />
            </span>
          </ViewTooltip>
        )}
      </header>
      <div>
        {children}
        {/* Same action as the arrow in the header, for those who read the step to the end. */}
        {onNext && (
          <div className={Styles.next}>
            <UiButton iconRight={IconArrowRight} enabled={nextEnabled} onClick={onNext}>
              {tr.next}
            </UiButton>
          </div>
        )}
      </div>
    </section>
  );
}
