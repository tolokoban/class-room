import React from "react";

import { normalizeText } from "../../../monoalphabet/_/cipher";
import { FABLE } from "../fable";
import {
  INTRO_KEY_LENGTH,
  type IntroProgress,
  introLetters,
  isValidIntroKey,
  shiftOfKeyLetter,
} from "../intro";
import {
  ACTIVITY_CODE,
  createRandomState,
  parseState,
  readSessionState,
  type VigenereState,
  writeSessionState,
} from "../state";
import { TEXTS } from "../texts";
import { useTranslation } from "../translation";
import {
  consecutiveGaps,
  countStreamLetters,
  decodeLetter,
  encode,
  findAllOccurrences,
  findOccurrences,
  findRepeatedGroups,
  getStream,
  isEnoughToGuess,
  MIN_GROUP_LENGTH,
  mostFrequentLetter,
  toLetters,
} from "../vigenere";
import type { FocusedStream, GroupInfo, StreamInfo, ToastMessage } from "./types";
import { useRouteParamAsString } from "@/app/routes";
import { useConfirm } from "@/components/Confirm";
import { Notif } from "@/components/Notification";
import { useServiceActivityResultGet, useServiceActivityResultSet } from "@/service/hooks/activity";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { State } from "@/state";

/**
 * Everything the page needs: the progress of the student, the encoded text,
 * the highlighted groups, the selection of groups, the streams, the decoded letters,
 * the introduction, and what the left column must show.
 */
export function useVigenerePage() {
  const vigenere = useVigenere();
  const { state, cipher, update } = vigenere;
  const infos = useGroupInfos(state, cipher);
  const streams = useStreams(state, cipher);
  const intro = useIntro();
  const decoded = useDecoded(state, cipher);
  const [focusedIndex, setFocusedIndex] = React.useState<number | null>(null);
  const [hoveredColor, setHoveredColor] = React.useState<number | null>(null);
  const focusedStream = focusedIndex === null ? undefined : streams[focusedIndex];
  const focused: FocusedStream | null = focusedStream
    ? { length: streams.length, index: focusedIndex ?? 0, mostFrequent: focusedStream.mostFrequent }
    : null;
  const step = state?.step ?? 0;
  return {
    ...vigenere,
    restart: async () => {
      if (await vigenere.restart()) intro.reset();
    },
    infos,
    enough: useEnough(infos, state?.key ?? ""),
    selection: useGroupSelection(state, cipher, update),
    streams,
    intro,
    /** What the left column shows: the fable in the introduction, the encoded text in the other steps. */
    view:
      step === 0
        ? { text: intro.plain, infos: [], decoded: intro.decoded, focused: intro.focused }
        : { text: cipher, infos: step < 3 ? infos : [], decoded, focused },
    setFocusedIndex,
    search: useSearch(cipher, step === 1),
    /** The group whose swatch the mouse is over (step 1), shown in the `DivisorsBox`. */
    hovered: step === 1 ? infos.find(({ color }) => color === hoveredColor) : undefined,
    setHoveredColor,
  };
}

/**
 * Search of letters in the encoded text (step 1): the typed letters, and where they appear
 * (overlaps included). `matches` is memoized: it changes only when the search changes.
 */
function useSearch(cipher: string, enabled: boolean) {
  const [value, setValue] = React.useState("");
  const query = enabled ? value : "";
  const matches = React.useMemo(() => findAllOccurrences(cipher, query), [cipher, query]);
  return {
    value,
    matches,
    /** Keeps only the letters typed, in uppercase. */
    setValue: (text: string) => setValue(normalizeText(text).replace(/[^A-Z]/g, "")),
  };
}

/** Delay (in milliseconds) between two shifts of the animation of the introduction. */
const INTRO_SHIFT_DELAY = 400;

/**
 * Introduction (step 0): the key typed by the student, then the animation that encrypts
 * the fable stream by stream, one shift at a time. Nothing of it is stored.
 */
export function useIntro() {
  const plain = React.useMemo(() => toLetters(FABLE), []);
  const [key, setKey] = React.useState("");
  const [encrypted, setEncrypted] = React.useState(false);
  const [animating, setAnimating] = React.useState(false);
  const [progress, setProgress] = React.useState<IntroProgress>(INTRO_START);
  React.useEffect(() => {
    if (!animating) return;

    if (progress.shift >= shiftOfKeyLetter(key[progress.stream])) {
      // This stream is encrypted: explain the next one, or finish.
      setAnimating(false);
      const next = progress.stream + 1;
      setProgress(
        next < INTRO_KEY_LENGTH
          ? { stream: next, shift: 0, done: false }
          : { ...progress, done: true },
      );
      return;
    }
    const timer = window.setTimeout(
      () => setProgress({ ...progress, shift: progress.shift + 1 }),
      INTRO_SHIFT_DELAY,
    );
    return () => window.clearTimeout(timer);
  }, [animating, progress, key]);
  const decoded = React.useMemo(
    () => (encrypted ? introLetters(plain, key, progress) : null),
    [encrypted, plain, key, progress],
  );
  return {
    plain,
    key,
    encrypted,
    animating,
    progress,
    decoded,
    /** The stream being explained or animated is highlighted in the left column. */
    focused:
      encrypted && !progress.done
        ? { length: INTRO_KEY_LENGTH, index: progress.stream, mostFrequent: "" }
        : null,
    /** Keeps only the uppercase letters typed, up to the length of the key. */
    setKey: (value: string) =>
      setKey(
        normalizeText(value)
          .replace(/[^A-Z]/g, "")
          .slice(0, INTRO_KEY_LENGTH),
      ),
    handleEncrypt: () => {
      if (isValidIntroKey(key)) setEncrypted(true);
    },
    handleContinue: () => setAnimating(true),
    /** Back to the input of the key. */
    reset: () => {
      setKey("");
      setEncrypted(false);
      setAnimating(false);
      setProgress(INTRO_START);
    },
  };
}

const INTRO_START: IntroProgress = { stream: 0, shift: 0, done: false };

/** What the steps get from the page. */
export type PageState = ReturnType<typeof useVigenerePage>;

/**
 * @returns For each letter of the key (step 3), the letters of the encoded text it has encrypted,
 * their frequencies and the most frequent one. Empty before step 3.
 */
export function useStreams(state: VigenereState | null, cipher: string): StreamInfo[] {
  const keyLength = state?.step === 3 ? state.keyLength : 0;
  return React.useMemo(
    () =>
      Array.from({ length: keyLength }, (_, index) => {
        const text = getStream(cipher, keyLength, index);
        return { frequencies: countStreamLetters(text), mostFrequent: mostFrequentLetter(text) };
      }),
    [keyLength, cipher],
  );
}

/** A selected group cannot be longer than this. */
const MAX_GROUP_LENGTH = 20;

/** The hint gives a group of `HINT_LENGTH` letters that occurs at least `HINT_MIN_COUNT` times. */
const HINT_LENGTH = 3;
const HINT_MIN_COUNT = 3;

/** Delay before storing the state in the database, to group fast changes (typing). */
const SAVE_DELAY = 800;

/**
 * Progress of the student, loaded from the database (entrypoint `activity/result-get`)
 * and stored after each change (`activity/result-set`). For teachers, or before the first
 * load, the session storage keeps it. A new random text and key are picked when nothing is stored.
 * @returns `state` is `null` while loading.
 */
export function useVigenere() {
  const tr = useTranslation();
  const confirm = useConfirm();
  const classroomCode = useRouteParamAsString("classroom");
  const user = State.user.useValue();
  const nickname = typeof user === "string" ? user : null;
  const stored = useStoredState(classroomCode, nickname);
  const [state, setState] = React.useState<VigenereState | null>(null);
  React.useEffect(() => {
    if (state || stored.isLoading) return;

    setState(parseState(stored.data) ?? readSessionState(classroomCode) ?? createRandomState());
  }, [state, stored.isLoading, stored.data, classroomCode]);
  useStateSaver(state, classroomCode, nickname, stored.data);
  const text = TEXTS.find(({ id }) => id === state?.text) ?? TEXTS[0];
  const plain = React.useMemo(() => toLetters(text.text), [text]);
  const cipher = React.useMemo(() => (state ? encode(plain, state.key) : ""), [plain, state]);
  return {
    state,
    cipher,
    source: text.title,
    /** The text to decipher as written, with its spaces, punctuation and line breaks. */
    sourceText: text.text,
    update: (patch: Partial<VigenereState>) =>
      setState((current) => (current ? { ...current, ...patch } : current)),
    /** @returns `true` if the student confirmed, and the activity started over. */
    restart: async (): Promise<boolean> => {
      if (!(await confirm({ content: tr.restartConfirm, accent: true }))) return false;

      setState(createRandomState());
      return true;
    },
  };
}

/**
 * The state stored in the database for the student `nickname`.
 * Nothing is loaded for teachers (`nickname === null`).
 */
function useStoredState(classroomCode: string, nickname: string | null) {
  const computer = State.computer.useValue();
  const stored = useServiceActivityResultGet(
    nickname ? { classroomCode, activityCode: ACTIVITY_CODE, computer, nickname } : null,
  );
  return {
    isLoading: nickname !== null && stored.data === undefined && !stored.error,
    data: stored.data,
  };
}

/**
 * Keeps `state` in the session storage, and stores it in the database (for students),
 * a short time after the last change. A pending save is done right away when the page is left.
 * Beware: nothing is sent if `state` is the one already stored (`storedJson`).
 */
function useStateSaver(
  state: VigenereState | null,
  classroomCode: string,
  nickname: string | null,
  storedJson: string | null | undefined,
) {
  const computer = State.computer.useValue();
  const service = useServiceActivityResultSet();
  const translateError = useApiErrorTranslator();
  const save = React.useRef<() => void>(() => {});
  save.current = () => {
    if (!state || !nickname) return;

    const result = JSON.stringify(state);
    if (result === storedJson) return;

    service
      .mutate({ classroomCode, activityCode: ACTIVITY_CODE, computer, nickname, result })
      .catch((error: unknown) => Notif.error(translateError(error)));
  };
  React.useEffect(() => {
    if (!state) return;

    writeSessionState(classroomCode, state);
    const timer = window.setTimeout(() => save.current(), SAVE_DELAY);
    return () => window.clearTimeout(timer);
  }, [state, classroomCode]);
  // Save the last changes when leaving the page.
  React.useEffect(() => () => save.current(), []);
}

/** @returns The groups highlighted by the student, with their occurrences and distances. */
export function useGroupInfos(state: VigenereState | null, cipher: string): GroupInfo[] {
  const groups = state?.groups;
  return React.useMemo(() => {
    const infos: GroupInfo[] = [];
    groups?.forEach((group, color) => {
      if (!group) return;

      const positions = findOccurrences(cipher, group);
      infos.push({ color, group, positions, gaps: consecutiveGaps(positions) });
    });
    return infos;
  }, [groups, cipher]);
}

/** @returns `true` if the distances of all the groups are enough to guess the length of `key`. */
export function useEnough(infos: GroupInfo[], key: string): boolean {
  return React.useMemo(
    () =>
      isEnoughToGuess(
        infos.flatMap(({ gaps }) => gaps),
        key.length,
      ),
    [infos, key],
  );
}

/**
 * Selection of the groups of letters (step 1): the active color, the first letter
 * chosen (`anchor`), and the message shown as a toast (an error about the last selection, or a hint).
 */
export function useGroupSelection(
  state: VigenereState | null,
  cipher: string,
  update: (patch: Partial<VigenereState>) => void,
) {
  const tr = useTranslation();
  const [chosenColor, setActiveColor] = React.useState<number | null>(null);
  const [anchor, setAnchor] = React.useState<number | null>(null);
  const [toast, setToast] = React.useState<ToastMessage | null>(null);
  const groups = state?.groups ?? [];
  // Until the student chooses a color, the first free one is active (a reload must not
  // make the next selection replace an existing group).
  const activeColor = chosenColor ?? Math.max(0, groups.indexOf(""));
  const error = (text: string) => setToast({ id: Date.now(), type: "error", text });
  /** Highlights the letters from `start` to `end` (in any order) with the active color. */
  const select = (start: number, end: number) => {
    setAnchor(null);
    const from = Math.min(start, end);
    const group = cipher.slice(from, Math.max(start, end) + 1);
    if (group.length < MIN_GROUP_LENGTH) return error(tr.errorTooShort$(`${MIN_GROUP_LENGTH}`));
    if (group.length > MAX_GROUP_LENGTH) return error(tr.errorTooLong$(`${MAX_GROUP_LENGTH}`));
    if (groups.some((item, color) => item === group && color !== activeColor)) {
      return error(tr.errorAlreadySelected$(group));
    }
    if (findOccurrences(cipher, group).length < 2) return error(tr.errorUnique$(group));

    const next = groups.map((item, color) => (color === activeColor ? group : item));
    update({ groups: next });
    setToast(null);
    // The next free color becomes the active one, ready for the next group.
    const free = next.findIndex((item) => !item);
    if (free > -1) setActiveColor(free);
  };
  return {
    activeColor,
    /** First letter of a group being selected (the student must now click on the last one). */
    anchor,
    toast,
    closeToast: () => setToast(null),
    /**
     * Shows a hint: a random group of 3 letters that occurs at least 3 times,
     * preferably one that is not highlighted yet.
     */
    handleHint: () => {
      const repeated = findRepeatedGroups(cipher, HINT_LENGTH, HINT_MIN_COUNT);
      const fresh = repeated.filter((group) => !groups.includes(group));
      const candidates = fresh.length > 0 ? fresh : repeated;
      const group = candidates[Math.floor(Math.random() * candidates.length)];
      const text = group
        ? tr.hint$(group, `${findOccurrences(cipher, group).length}`)
        : tr.noHint$(`${HINT_LENGTH}`, `${HINT_MIN_COUNT}`);
      setToast({ id: Date.now(), type: "info", text });
    },
    setActiveColor: (color: number) => {
      setActiveColor(color);
      setAnchor(null);
    },
    /** First click: remember the letter. Second click: select from the first letter to this one. */
    handleClick: (index: number) => {
      if (anchor === null) setAnchor(index);
      else select(anchor, index);
    },
    handleDrag: select,
    handleRemove: (color: number) => {
      update({ groups: groups.map((item, index) => (index === color ? "" : item)) });
      setActiveColor(color);
    },
  };
}

/**
 * @returns The plain letter of each position of the encoded text, decoded with the key letters
 * typed by the student (`""` where the letter of the key is not typed yet).
 * Wrong letters decode too: the student sees by themself if the text is French or not.
 */
export function useDecoded(state: VigenereState | null, cipher: string): string[] | null {
  return React.useMemo(() => {
    if (!state || state.step !== 3 || state.keyLength === 0) return null;

    const { letters, keyLength } = state;
    return cipher.split("").map((letter, index) => {
      const keyLetter = letters[index % keyLength];
      return keyLetter ? decodeLetter(letter, keyLetter) : "";
    });
  }, [state, cipher]);
}
