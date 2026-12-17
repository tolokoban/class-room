import { DemoContext, field, hasField, isInt } from "../../context";
import {
  resolvePresentation,
  resolvePresentationFolder,
  sanitizePresentationName,
} from "../../lib/presentation";

/**
 * Translation of `backend/www/api/entrypoint/presentation/update/index.php`:
 * rename or move a presentation. Only the given attributes are changed.
 */
export default async function presentationUpdate(
  input: unknown,
  ctx: DemoContext,
): Promise<unknown> {
  const presentationId = field(input, "presentationId");
  const name = hasField(input, "name") ? sanitizePresentationName(field(input, "name")) : null;
  const folder = field(input, "folder");
  if (!isInt(presentationId) || name === false || (folder !== null && !isInt(folder))) {
    return -80301;
  }

  const presentation = await resolvePresentation(ctx, presentationId, 80300);
  if (isInt(presentation)) return presentation;
  if (folder !== null) {
    const resolved = await resolvePresentationFolder(ctx, folder, 80300);
    if (isInt(resolved)) return resolved;
  }

  await ctx.db.update("presentation", presentationId, {
    name: name ?? presentation.name,
    folder: hasField(input, "folder") ? folder : presentation.folder,
  });
  return 0;
}
