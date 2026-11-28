import { useServiceFolderCreate } from "@/service/hooks/file";

import { Library, useLibraryAction } from "../../hooks";

/**
 * @returns A function creating a root folder and selecting it. It resolves to `true` on success.
 */
export function useCreateRootFolder(library: Library) {
  const run = useLibraryAction();
  const create = useServiceFolderCreate();
  return (name: string) =>
    run(async () => {
      const id = await create.mutate({ parent: null, name });
      library.setSelection({ type: "folder", id });
    });
}
