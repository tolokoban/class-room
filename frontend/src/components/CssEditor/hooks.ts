import { indentWithTab } from "@codemirror/commands";
import { cssCompletionSource, cssLanguage } from "@codemirror/lang-css";
import { HighlightStyle, LanguageSupport, syntaxHighlighting } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import React from "react";

import { CssImagePicker, isInBackgroundValue, makeImagePickerExtension } from "./image-picker";
import { CssVariablesContext, makeVariablesCompletionSource } from "./variables";

/**
 * CSS where the top level is a list of declarations, like the attribute `style`,
 * where rules can be nested (`& > div { … }`).
 */
const cssDeclarations = cssLanguage.configure({ top: "Styles" });

/** The colors of the syntax come from the theme. */
const HIGHLIGHT = HighlightStyle.define([
  { tag: tags.propertyName, color: "var(--theme-color-primary-3)" },
  {
    tag: [tags.keyword, tags.atom, tags.modifier, tags.operatorKeyword],
    color: "var(--theme-color-secondary-3)",
  },
  { tag: [tags.number, tags.unit, tags.color], color: "var(--theme-color-tertiary-3)" },
  { tag: [tags.string, tags.special(tags.string)], color: "var(--theme-color-tertiary-1)" },
  {
    tag: [tags.className, tags.tagName, tags.labelName, tags.constant(tags.className)],
    color: "var(--theme-color-primary-1)",
    fontWeight: "bold",
  },
  { tag: tags.variableName, color: "var(--theme-color-secondary-1)" },
  { tag: tags.comment, color: "var(--theme-color-neutral-5)", fontStyle: "italic" },
  { tag: tags.invalid, color: "var(--theme-color-error)" },
]);

const THEME = EditorView.theme({
  "&": {
    height: "100%",
    fontSize: "1em",
    background: "var(--theme-color-neutral-9)",
    color: "var(--theme-color-on-neutral-9)",
  },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "monospace" },
  ".cm-content": { caretColor: "var(--theme-color-on-neutral-9)" },
  ".cm-gutters": {
    background: "var(--theme-color-neutral-8)",
    color: "var(--theme-color-on-neutral-8)",
    border: "none",
  },
  ".cm-activeLine, .cm-activeLineGutter": {
    background: "color-mix(in srgb, var(--theme-color-primary-5) 15%, transparent)",
  },
  ".cm-tooltip": {
    border: "1px solid var(--theme-color-neutral-5)",
    background: "var(--theme-color-neutral-8)",
    color: "var(--theme-color-on-neutral-8)",
  },
  ".cm-image-hint": {
    marginInlineStart: "0.5em",
    padding: "0 0.25em",
    borderRadius: "0.25em",
    fontSize: "0.8em",
    fontStyle: "italic",
    background: "var(--theme-color-neutral-8)",
    color: "var(--theme-color-neutral-4)",
    pointerEvents: "none",
  },
  ".cm-tooltip.cm-tooltip-autocomplete > ul > li[aria-selected]": {
    background: "var(--theme-color-primary-5)",
    color: "var(--theme-color-on-primary-5)",
  },
});

/** What to insert in the CSS when an image is pasted (see `CssEditorProps.onPasteImage`). */
export interface PastedImage {
  /** Text inserted at once at the cursor, during the upload. It must be unique. */
  placeholder: string;
  /** The text that replaces the placeholder (e.g. `url(image:12)`), or "" to remove it. */
  value: Promise<string>;
}

/**
 * @returns The ref of the element in which a CodeMirror editor of CSS declarations is created.
 * The editor is created once: then, `value` replaces its content only when it is different
 * (a change from the outside), which keeps the cursor and the history while typing.
 */
export function useCssEditor(
  value: string,
  onChange: (value: string) => void,
  maxLength: number | undefined,
  onPasteImage?: (image: File) => PastedImage,
  imagePicker?: CssImagePicker,
) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const viewRef = React.useRef<EditorView | null>(null);
  const onChangeRef = React.useRef(onChange);
  const onPasteImageRef = React.useRef(onPasteImage);
  const imagePickerRef = React.useRef(imagePicker);
  const variables = React.useContext(CssVariablesContext);
  const variablesRef = React.useRef(variables);
  React.useEffect(() => {
    onChangeRef.current = onChange;
    onPasteImageRef.current = onPasteImage;
    imagePickerRef.current = imagePicker;
    variablesRef.current = variables;
  }, [onChange, onPasteImage, imagePicker, variables]);
  React.useEffect(() => {
    const parent = ref.current;
    if (!parent) return;

    const view = new EditorView({
      parent,
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          keymap.of([indentWithTab]),
          new LanguageSupport(
            cssDeclarations,
            cssDeclarations.data.of({ autocomplete: cssCompletionSource }),
          ),
          cssDeclarations.data.of({
            autocomplete: makeVariablesCompletionSource(() => variablesRef.current),
          }),
          syntaxHighlighting(HIGHLIGHT),
          THEME,
          EditorView.lineWrapping,
          EditorState.changeFilter.of(
            (transaction) => maxLength === undefined || transaction.newDoc.length <= maxLength,
          ),
          makeImagePickerExtension(() => imagePickerRef.current),
          EditorView.domEventHandlers({
            paste: (event, view) => handlePaste(event, view, onPasteImageRef.current),
          }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) onChangeRef.current(update.state.doc.toString());
          }),
        ],
      }),
    });
    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // The editor is created only once: `value` is synchronized below.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [maxLength]);
  React.useEffect(() => {
    const view = viewRef.current;
    if (!view || view.state.doc.toString() === value) return;

    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } });
  }, [value]);

  return ref;
}

/**
 * If an image is pasted in the value of `background` or `background-image`, a placeholder is
 * inserted at the cursor, then replaced by the text given by `onPasteImage` once it is known.
 * @returns `true` if the event has been handled.
 */
function handlePaste(
  event: ClipboardEvent,
  view: EditorView,
  onPasteImage: ((image: File) => PastedImage) | undefined,
): boolean {
  const data = event.clipboardData;
  if (!onPasteImage || !data) return false;

  const image = [...data.files].find((file) => file.type.startsWith("image/"));
  // Office applications also give a picture of the text that is copied.
  if (!image || data.getData("text/plain").trim() !== "") return false;

  const { from, to } = view.state.selection.main;
  if (!isInBackgroundValue(view.state, from)) return false;

  event.preventDefault();
  const { placeholder, value } = onPasteImage(image);
  view.dispatch({
    changes: { from, to, insert: placeholder },
    selection: { anchor: from + placeholder.length },
    userEvent: "input.paste",
  });
  void value.then((text) => replacePlaceholder(view, placeholder, text));
  return true;
}

/** Replace `placeholder` by `text`, if the editor still exists and still contains it. */
function replacePlaceholder(view: EditorView, placeholder: string, text: string) {
  // The editor has been destroyed: its owner must replace the placeholder in its value.
  if (!view.dom.isConnected) return;

  const from = view.state.doc.toString().indexOf(placeholder);
  if (from < 0) return;

  view.dispatch({ changes: { from, to: from + placeholder.length, insert: text } });
}
