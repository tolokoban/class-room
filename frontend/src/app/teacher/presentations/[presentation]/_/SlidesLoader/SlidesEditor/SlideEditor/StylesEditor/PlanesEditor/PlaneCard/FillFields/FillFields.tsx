import { IconImage, Theme, ViewCombo } from "@tolokoban/ui";
import React from "react";

import { UiButton } from "@/components/UiButton";
import {
  isPlaneImage,
  isPlaneMarkdown,
  PlaneMode,
  PLANE_MODES,
  SlidePlane,
} from "@/components/ViewSlide";

import { setPlaneAttribute } from "../../planes";
import { useTranslation } from "./translation";

import Styles from "./FillFields.module.css";

const $ = Theme.classNames;

export interface FillFieldsProps {
  className?: string;
  value: SlidePlane;
  onChange(this: void, update: (plane: SlidePlane) => SlidePlane): void;
  /** Opens the choice of another image of the library, or `undefined` if it is empty. */
  onPickImage?(this: void): void;
}

/**
 * The fill of a plane: its color, or its image (that can be replaced by another one of the
 * library) and how it fills the plane. And its opacity (the only field for markdown).
 */
export function FillFields({ className, value, onChange, onPickImage }: FillFieldsProps) {
  const tr = useTranslation();
  const id = React.useId();
  const opacity = value.opacity ?? 1;
  const set = <K extends keyof SlidePlane>(key: K, attribute: SlidePlane[K] | undefined) =>
    onChange((plane) => setPlaneAttribute(plane, key, attribute));

  return (
    <div className={$.join(className, Styles.fillFields)}>
      {isPlaneImage(value.fill) ? (
        <>
          <UiButton icon={IconImage} enabled={!!onPickImage} onClick={onPickImage}>
            {tr.changeImage}
          </UiButton>
          <ViewCombo
            label={tr.mode}
            value={value.mode ?? "cover"}
            onChange={(mode) => set("mode", mode === "cover" ? undefined : (mode as PlaneMode))}
          >
            {PLANE_MODES.map((mode) => (
              <div key={mode}>{tr[mode]}</div>
            ))}
          </ViewCombo>
        </>
      ) : isPlaneMarkdown(value.fill) ? null : (
        <label>
          <span>{tr.color}</span>
          <input
            type="color"
            value={value.fill}
            onChange={(event) => set("fill", event.target.value)}
          />
        </label>
      )}
      <div>
        <label htmlFor={id}>{tr.opacity}</label>
        <input
          id={id}
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={opacity}
          onChange={(event) => {
            const next = event.target.valueAsNumber;
            set("opacity", next === 1 ? undefined : next);
          }}
        />
        <output htmlFor={id}>{Math.round(opacity * 100)} %</output>
      </div>
    </div>
  );
}
