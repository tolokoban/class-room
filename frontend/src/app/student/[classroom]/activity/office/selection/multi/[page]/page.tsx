import { ExercisePage } from "../_/ExercisePage";
import { MultiLayout } from "../_/MultiLayout";
import { getSlideIndex, PAGES, SLIDES } from "../pages";
import { useRouteParamAsInt } from "@/app/routes";
import { ViewSlide } from "@/components/ViewSlide";

/** Page `[page]` (starting at 1) of the activity, see `PAGES`. */
export default function Page() {
  const number = Math.max(1, Math.min(useRouteParamAsInt("page", 1), PAGES.length));
  const page = PAGES[number - 1];
  return (
    <MultiLayout page={number}>
      {page.kind === "slide" ? (
        <ViewSlide value={SLIDES} index={getSlideIndex(page.slide)} />
      ) : (
        <ExercisePage
          key={number}
          exercises={page.exercises}
          checkMinClicks={page.checkMinClicks}
        />
      )}
    </MultiLayout>
  );
}
