import { useApiAction } from "@/service/hooks/apiAction";
import { useServiceFolderCreate } from "@/service/hooks/file";

import { Library } from "../../hooks";

/**
 * @returns A function creating a root folder and selecting it. It resolves to `true` on success.
 */
export function useCreateRootFolder(library: Library) {
  const run = useApiAction();
  const create = useServiceFolderCreate();
  return (name: string) =>
    run(async () => {
      const id = await create.mutate({ parent: null, name });
      library.setSelection({ type: "folder", id });
    });
}
