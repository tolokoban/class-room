import { EXERCISES } from "./exercises";
import { type SlideSource } from "@/components/ViewSlide";

/** Folder of the markdown files of the slides (in `frontend/public/`). */
const SLIDES_FOLDER = "slides/office/selection/multi";

export type MultiPage =
  | {
      kind: "slide";
      /**
       * Name of the markdown file in `SLIDES_FOLDER`, without the `.md` extension.
       * For now, the slides only exist in French.
       */
      slide: string;
    }
  | {
      kind: "exercises";
      /** Ids of `EXERCISES`, in order: the student must succeed in one to get the next one. */
      exercises: (keyof typeof EXERCISES)[];
      /** If `true`, the student is told when there is a solution with fewer clicks. */
      checkMinClicks: boolean;
    };

/** The pages of the activity. The page `n` of the route is `PAGES[n - 1]`. */
export const PAGES: MultiPage[] = [
  { kind: "slide", slide: "slide1" },
  { kind: "slide", slide: "slide1-1" },
  { kind: "exercises", exercises: ["oneFile"], checkMinClicks: false },
  { kind: "slide", slide: "slide3" },
  { kind: "exercises", exercises: ["twoFiles", "secondToNinth"], checkMinClicks: false },
  { kind: "slide", slide: "slide5" },
  { kind: "slide", slide: "slide6" },
  {
    kind: "exercises",
    exercises: [
      "ctrlTwo",
      "ctrlThree",
      "ctrlFour",
      "shiftSmall",
      "shiftMedium",
      "shiftLarge",
      "holeOne",
      "holeTwo",
      "holeThree",
      "firstAndLast",
    ],
    checkMinClicks: true,
  },
  { kind: "slide", slide: "slide8" },
];

/**
 * The slides of the activity, in the order of `PAGES` (the deck is needed as a whole by
 * `<ViewSlide>`, to number the titles and carry the backgrounds over).
 * Caveat: a slide must appear only once in `PAGES`, otherwise its index is ambiguous.
 */
export const SLIDES: SlideSource[] = PAGES.flatMap((page) =>
  page.kind === "slide" ? [`${SLIDES_FOLDER}/${page.slide}.md`] : [],
);

/**
 * Returns the index in `SLIDES` of the slide displayed by a page of kind `"slide"`.
 */
export function getSlideIndex(slide: string): number {
  return SLIDES.indexOf(`${SLIDES_FOLDER}/${slide}.md`);
}
