import React from "react";

import { getStyleLayerKey, MAX_STYLE_RULES } from "@/components/ViewSlide";
import { sanitizeSlideTag } from "@/service/calls/presentation-tags";

export type RuleSign = "+" | "-";

/** Why the rules can't be validated (a key of the translations). */
export type RulesError = "errorEmpty" | "errorDuplicate";

/**
 * State of `LayerDialog`: the rules, the sign of the next one, and the text of the input.
 * @param existing Keys of the existing layers.
 * @param onValidate Called with the rules, plus the text of the input if it is not empty
 * (the user may validate without pressing `Enter` first), if they are valid.
 */
export function useLayerDialog(existing: string[], onValidate: (rules: string[]) => void) {
  const [rules, setRules] = React.useState<string[]>([]);
  const [sign, setSign] = React.useState<RuleSign>("+");
  const [text, setText] = React.useState("");
  /** The user has tried to validate: the error of the empty rules is displayed. */
  const [tried, setTried] = React.useState(false);
  const error = getRulesError(rules, existing);

  return {
    rules,
    /** The tags of the rules. */
    tags: rules.map((rule) => rule.slice(1)),
    sign,
    setSign,
    text,
    setText,
    /** No more rules can be added. */
    full: rules.length >= MAX_STYLE_RULES,
    error: error === "errorEmpty" && !tried ? null : error,
    /** Add a rule with the current sign, and empty the input. */
    add: (tag: string) => {
      setText("");
      setRules((current) => addRule(current, sign, tag));
    },
    /** `+TAG` becomes `-TAG`, and vice versa. */
    invert: (rule: string) =>
      setRules((current) =>
        current.map((item) =>
          item === rule ? `${rule.startsWith("+") ? "-" : "+"}${rule.slice(1)}` : item,
        ),
      ),
    remove: (rule: string) => setRules((current) => current.filter((item) => item !== rule)),
    removeLast: () => setRules((current) => current.slice(0, -1)),
    validate: () => {
      const final = addRule(rules, sign, text);
      setRules(final);
      setText("");
      setTried(true);
      if (!getRulesError(final, existing)) onValidate(final);
    },
  };
}

/**
 * @returns `rules` with the rule `sign` + `value` (sanitized) at the end. If a rule already
 * has this tag, its sign is replaced. `rules` itself is returned if `value` is empty,
 * or if there are already `MAX_STYLE_RULES` rules.
 */
export function addRule(rules: string[], sign: RuleSign, value: string): string[] {
  const tag = sanitizeSlideTag(value);
  if (!tag) return rules;

  const index = rules.findIndex((rule) => rule.slice(1) === tag);
  if (index >= 0) return rules.map((rule, position) => (position === index ? sign + tag : rule));
  if (rules.length >= MAX_STYLE_RULES) return rules;

  return [...rules, sign + tag];
}

/** @returns Why these rules can't be the ones of a new layer, or `null` if they can. */
function getRulesError(rules: string[], existing: string[]): RulesError | null {
  if (rules.length === 0) return "errorEmpty";

  return existing.includes(getStyleLayerKey(rules)) ? "errorDuplicate" : null;
}
