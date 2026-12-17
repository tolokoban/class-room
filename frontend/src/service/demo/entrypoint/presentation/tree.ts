import { DemoContext } from "../../context";
import { collectPresentationGarbage, listPresentationFolders } from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/tree/index.php`.
 */
export default async function presentationTree(
  _input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  await collectPresentationGarbage(ctx);
  const user = ctx.user.id;
  const folders = await listPresentationFolders(ctx, user);
  const presentations = await ctx.db.where("presentation", (row) => row.user === user);
  const slides = await ctx.db.all("presentation_slide");
  return {
    folders: [...folders.values()].map(({ id, parent, name }) => ({ id, parent, name })),
    presentations: presentations
      .sort((a, b) => a.id - b.id)
      .map(({ id, folder, name }) => ({
        id,
        folder,
        name,
        slideCount: slides.filter((slide) => slide.presentation === id).length,
      })),
  };
}
