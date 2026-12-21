import { IconHelp, Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { countVisibleColors } from "../../state";
import { useTranslation } from "../../translation";
import type { PageState } from "../hooks";
import { StepLayout } from "../StepLayout";
import { GroupRow } from "./GroupRow";

import Styles from "./StepGroups.module.css";

const $ = Theme.classNames;

export interface StepGroupsProps {
  className?: string;
  page: PageState;
}

/**
 * Step 1: explanations, one row per color (with its group of letters),
 * a reminder while a group is being selected, whether the groups are enough to go on,
 * and a "Donnez-moi un indice" button.
 * The errors about a selection and the hints are not here: they are shown as a toast by the page.
 */
export function StepGroups({ className, page }: StepGroupsProps) {
  const tr = useTranslation();
  const { state, infos, enough, selection, update } = page;
  if (!state) return null;

  return (
    <StepLayout
      className={$.join(className, Styles.stepGroups)}
      step={1}
      title={tr.step1Title}
      nextEnabled={enough}
      onPrevious={() => update({ step: 0 })}
      onNext={() => update({ step: 2 })}
    >
      <p>{tr.step1}</p>
      <p>{tr.step1How}</p>
      <p>
        <em>{tr.step1Hint}</em>
      </p>
      {state.groups.slice(0, countVisibleColors(state.groups)).map((_, color) => (
        <GroupRow
          key={color}
          color={color}
          info={infos.find((info) => info.color === color)}
          active={color === selection.activeColor}
          onSelect={() => selection.setActiveColor(color)}
          onRemove={() => selection.handleRemove(color)}
          onHover={(hovered) => page.setHoveredColor(hovered ? color : null)}
        />
      ))}
      {selection.anchor !== null && (
        <p className={Styles.message} data-type="info">
          {tr.pickEnd}
        </p>
      )}
      {infos.length > 0 && (
        <p className={Styles.message} data-type={enough ? "success" : "info"}>
          {enough ? tr.enough : tr.notEnough}
        </p>
      )}
      <div className={Styles.hint}>
        <UiButton variant="outlined" icon={IconHelp} onClick={selection.handleHint}>
          {tr.hintButton}
        </UiButton>
      </div>
    </StepLayout>
  );
}
