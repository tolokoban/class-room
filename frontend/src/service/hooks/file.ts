import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";

import { API } from "@/service/calls";
import {
  ClassroomReader,
  ClassroomTree,
  FileNotesSetInput,
  LibraryTree,
} from "@/service/calls/file";
import { ApiError } from "@/service/calls/service";

import { useApiError } from "./apiError";

export interface FileQueryResult<Data> {
  isLoading: boolean;
  error: ApiError | null;
  data: Data | undefined;
}

export interface FileMutationResult<Input, Output> {
  isPending: boolean;
  error: ApiError | null;
  mutate(input: Input): Promise<Output>;
}

const FILE_TREE_KEY = "file/tree";
const FILE_CLASSROOM_TREE_KEY = "file/classroom-tree";
const FILE_VERSION_KEY = "file/version";
const FILE_NOTES_KEY = "file/notes-get";

/** Delay (in ms) between two checks of the version of a library (see `useFilesVersionWatcher()`). */
const VERSION_POLLING_INTERVAL = 4000;

/**
 * Fetch the whole library of the current teacher.
 */
export function useServiceFileTree(): FileQueryResult<LibraryTree> {
  const { data, isLoading, error } = useQuery({
    queryKey: [FILE_TREE_KEY],
    queryFn: () => API.file.tree(),
  });

  return { isLoading, error: useApiError(error), data };
}

/**
 * Fetch the library of the owner of a class room, as it is seen in this class room.
 * Give `computer` for a student.
 */
export function useServiceClassroomTree(reader: ClassroomReader): FileQueryResult<ClassroomTree> {
  const { data, isLoading, error } = useQuery({
    queryKey: [FILE_CLASSROOM_TREE_KEY, reader.classroomCode, reader.computer ?? ""],
    queryFn: () => API.file.classroomTree(reader),
  });

  return { isLoading, error: useApiError(error), data };
}

/**
 * Poll the version of a library every few seconds, and refresh the trees
 * (`useServiceFileTree()` and `useServiceClassroomTree()`) when it changes.
 * Network errors are ignored: we try again at the next tick.
 * @param reader A class room to watch the library of its owner,
 * or `undefined` for the library of the current teacher.
 */
export function useFilesVersionWatcher(reader?: ClassroomReader) {
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: [FILE_VERSION_KEY, reader?.classroomCode ?? "", reader?.computer ?? ""],
    queryFn: () => API.file.version(reader ?? {}),
    refetchInterval: VERSION_POLLING_INTERVAL,
    retry: false,
  });
  const previous = React.useRef<number | undefined>(undefined);
  React.useEffect(() => {
    if (data === undefined) return;

    if (previous.current !== undefined && previous.current !== data) {
      void queryClient.invalidateQueries({ queryKey: [FILE_TREE_KEY] });
      void queryClient.invalidateQueries({ queryKey: [FILE_CLASSROOM_TREE_KEY] });
    }
    previous.current = data;
  }, [data, queryClient]);
}

/**
 * A mutation of the library: every tree is refreshed on success.
 */
function useLibraryMutation<Input, Output>(
  mutationFn: (input: Input) => Promise<Output>,
): FileMutationResult<Input, Output> {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn,
    onSuccess() {
      void queryClient.invalidateQueries({ queryKey: [FILE_TREE_KEY] });
      void queryClient.invalidateQueries({ queryKey: [FILE_CLASSROOM_TREE_KEY] });
    },
  });

  return { isPending, error: useApiError(error), mutate: mutateAsync };
}

/** Create a folder (see `API.file.folderCreate()`). */
export function useServiceFolderCreate() {
  return useLibraryMutation(API.file.folderCreate);
}

/** Rename, move or mark as private a folder (see `API.file.folderUpdate()`). */
export function useServiceFolderUpdate() {
  return useLibraryMutation(API.file.folderUpdate);
}

/** Delete a folder and its content (see `API.file.folderDelete()`). */
export function useServiceFolderDelete() {
  return useLibraryMutation(API.file.folderDelete);
}

/** Set the class rooms of a folder (see `API.file.folderAssign()`). */
export function useServiceFolderAssign() {
  return useLibraryMutation(API.file.folderAssign);
}

/** Rename or move a file (see `API.file.update()`). */
export function useServiceFileUpdate() {
  return useLibraryMutation(API.file.update);
}

/** Upload a new file, or replace an existing one (see `API.file.upload()`). */
export function useServiceFileUpload() {
  return useLibraryMutation(API.file.upload);
}

/** Permanently delete a file (see `API.file.delete()`). */
export function useServiceFileDelete() {
  return useLibraryMutation(API.file.delete);
}

/**
 * Fetch the Markdown notes of a class room.
 */
export function useServiceFileNotes(classroomCode: string): FileQueryResult<string> {
  const { data, isLoading, error } = useQuery({
    queryKey: [FILE_NOTES_KEY, classroomCode],
    queryFn: () => API.file.notesGet({ classroomCode }),
  });

  return { isLoading, error: useApiError(error), data };
}

/**
 * Save the Markdown notes of a class room.
 * The matching `useServiceFileNotes()` gets the saved content on success.
 */
export function useServiceFileNotesSet(): FileMutationResult<FileNotesSetInput, void> {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: API.file.notesSet,
    onSuccess(_, { classroomCode, content }) {
      queryClient.setQueryData([FILE_NOTES_KEY, classroomCode], content);
    },
  });

  return { isPending, error: useApiError(error), mutate: mutateAsync };
}
