import { EditorState, Extension, Prec } from "@codemirror/state";
import {
  Decoration,
  DecorationSet,
  EditorView,
  keymap,
  ViewPlugin,
  ViewUpdate,
  WidgetType,
} from "@codemirror/view";

/** Choice of an image in the value of `background` (see `CssEditorProps.imagePicker`). */
export interface CssImagePicker {
  /** Displayed after the cursor when `Tab` opens the picker, e.g. "Tab: choose an image". */
  hint: string;
  /** @returns The text to insert at the cursor (e.g. `url(image:12)`), or `null` if canceled. */
  pick(this: void): Promise<string | null>;
}

/**
 * The text before the cursor ends in the value of `background` or `background-image`.
 * Only the end of the text is checked (see `LOOKBEHIND`).
 */
const RX_BACKGROUND_VALUE = /(?:^|[\s;{])background(?:-image)?\s*:[^;{}]*$/;
const LOOKBEHIND = 1000;

/** @returns `true` if the position `pos` is in the value of `background` or `background-image`. */
export function isInBackgroundValue(state: EditorState, pos: number): boolean {
  return RX_BACKGROUND_VALUE.test(state.sliceDoc(Math.max(0, pos - LOOKBEHIND), pos));
}

/**
 * @returns `true` if an image can be picked at the cursor: nothing is selected, and the cursor
 * is at the start of a new item of the value of `background` (after `:`, `,` or a space),
 * with nothing right after it.
 */
function canPickImage(state: EditorState): boolean {
  const { empty, head } = state.selection.main;
  if (!empty || !/[:,\s]$/.test(state.sliceDoc(Math.max(0, head - 1), head))) return false;
  if (!/^(?:$|[\s;}])/.test(state.sliceDoc(head, head + 1))) return false;

  return isInBackgroundValue(state, head);
}

/** The hint displayed after the cursor. */
class HintWidget extends WidgetType {
  constructor(private readonly hint: string) {
    super();
  }

  override eq(other: HintWidget): boolean {
    return other.hint === this.hint;
  }

  toDOM(): HTMLElement {
    const span = document.createElement("span");
    span.className = "cm-image-hint";
    span.textContent = this.hint;
    span.setAttribute("aria-hidden", "true");
    return span;
  }
}

function buildHint(view: EditorView, hint: string): DecorationSet {
  if (!view.hasFocus || !canPickImage(view.state)) return Decoration.none;

  const widget = Decoration.widget({ widget: new HintWidget(hint), side: 1 });
  return Decoration.set([widget.range(view.state.selection.main.head)]);
}

/** Insert the text given by `pick()` where the cursor was, and give the focus back. */
async function pickInto(view: EditorView, pick: () => Promise<string | null>) {
  const pos = view.state.selection.main.head;
  const text = await pick();
  if (!view.dom.isConnected) return;

  view.focus();
  if (!text) return;

  const from = Math.min(pos, view.state.doc.length);
  view.dispatch({
    changes: { from, insert: text },
    selection: { anchor: from + text.length },
    userEvent: "input",
  });
}

/**
 * @returns The extension that displays `picker.hint` after the cursor when an image can be
 * picked, and opens the picker with `Tab` (otherwise, `Tab` indents as usual).
 * @param getPicker Gives the current picker (it can change after the creation of the editor).
 */
export function makeImagePickerExtension(getPicker: () => CssImagePicker | undefined): Extension {
  const plugin = ViewPlugin.fromClass(
    class {
      decorations: DecorationSet;

      constructor(view: EditorView) {
        const picker = getPicker();
        this.decorations = picker ? buildHint(view, picker.hint) : Decoration.none;
      }

      update(update: ViewUpdate) {
        if (update.docChanged || update.selectionSet || update.focusChanged) {
          const picker = getPicker();
          this.decorations = picker ? buildHint(update.view, picker.hint) : Decoration.none;
        }
      }
    },
    { decorations: (value) => value.decorations },
  );
  const tab = keymap.of([
    {
      key: "Tab",
      run: (view) => {
        const picker = getPicker();
        if (!picker || !canPickImage(view.state)) return false;

        void pickInto(view, picker.pick);
        return true;
      },
    },
  ]);
  return [plugin, Prec.high(tab)];
}
