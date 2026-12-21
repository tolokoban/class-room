import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { API } from "@/service/calls";
import {
  PresentationBroadcast,
  PresentationImage,
  PresentationSlides,
  PresentationTree,
} from "@/service/calls/presentation";
import { ApiError } from "@/service/calls/service";

import { useApiError } from "./apiError";

export interface PresentationTreeResult {
  isLoading: boolean;
  error: ApiError | null;
  data: PresentationTree | undefined;
}

export interface PresentationMutationResult<Input, Output> {
  isPending: boolean;
  error: ApiError | null;
  mutate(input: Input): Promise<Output>;
}

const PRESENTATION_TREE_KEY = ["presentation/tree"];

/** Fetch the presentations of the current teacher, with their folders. */
export function useServicePresentationTree(): PresentationTreeResult {
  const { data, isLoading, error } = useQuery({
    queryKey: PRESENTATION_TREE_KEY,
    queryFn: () => API.presentation.tree(),
  });

  return { isLoading, error: useApiError(error), data };
}

/**
 * A mutation of the presentations or of their folders.
 * It only succeeds once the tree is refreshed: a new item can then be selected immediately.
 */
function usePresentationMutation<Input, Output>(
  mutationFn: (input: Input) => Promise<Output>,
): PresentationMutationResult<Input, Output> {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PRESENTATION_TREE_KEY }),
  });

  return { isPending, error: useApiError(error), mutate: mutateAsync };
}

/** Create a presentation (see `API.presentation.add()`). */
export function useServicePresentationAdd() {
  return usePresentationMutation(API.presentation.add);
}

/** Rename or move a presentation (see `API.presentation.update()`). */
export function useServicePresentationUpdate() {
  return usePresentationMutation(API.presentation.update);
}

/** Delete a presentation (see `API.presentation.delete()`). */
export function useServicePresentationDelete() {
  return usePresentationMutation(API.presentation.delete);
}

/** Duplicate a presentation in the same folder (see `API.presentation.duplicate()`). */
export function useServicePresentationDuplicate() {
  return usePresentationMutation(API.presentation.duplicate);
}

/** Create a folder (see `API.presentation.folderAdd()`). */
export function useServicePresentationFolderAdd() {
  return usePresentationMutation(API.presentation.folderAdd);
}

/** Rename or move a folder (see `API.presentation.folderUpdate()`). */
export function useServicePresentationFolderUpdate() {
  return usePresentationMutation(API.presentation.folderUpdate);
}

/** Delete a folder, with or without its content (see `API.presentation.folderDelete()`). */
export function useServicePresentationFolderDelete() {
  return usePresentationMutation(API.presentation.folderDelete);
}

/** Last saves of the editors that have been closed, by presentation. They never reject. */
const pendingSaves = new Map<number, Promise<unknown>>();

/**
 * Tell that the slides of a presentation are still being saved, although its editor is closed:
 * opening it again must not load the previous version.
 * @param save Must not reject.
 */
export function trackSlidesSave(presentationId: number, save: Promise<unknown>) {
  pendingSaves.set(presentationId, save);
  void save.finally(() => {
    if (pendingSaves.get(presentationId) === save) pendingSaves.delete(presentationId);
  });
}

export interface PresentationSlidesResult {
  isLoading: boolean;
  error: ApiError | null;
  data: PresentationSlides | undefined;
  /** Load the slides again, dropping the current ones. */
  reload(): void;
}

/**
 * Fetch the slides of a presentation, to edit them. They are only loaded once (the editor
 * keeps them up to date), and never taken from the cache when the editor is opened again.
 * A save in progress (see `trackSlidesSave()`) is awaited first.
 */
export function useServicePresentationSlides(presentationId: number): PresentationSlidesResult {
  const { data, isFetching, error, refetch } = useQuery({
    queryKey: ["presentation/slides", presentationId],
    queryFn: async () => {
      await pendingSaves.get(presentationId);
      return API.presentation.slides({ presentationId });
    },
    gcTime: 0,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return {
    isLoading: isFetching,
    error: useApiError(error),
    data: isFetching ? undefined : data,
    reload: () => void refetch(),
  };
}

export interface PresentationBroadcastResult {
  isLoading: boolean;
  error: ApiError | null;
  data: PresentationBroadcast | undefined;
}

/**
 * Fetch the slides of the presentation broadcast to the students of a class room.
 * @param presentationId The presentation expected by the caller (from the current activity):
 * when it changes, the slides are fetched again.
 * Caveat: the slides are not fetched again if the teacher edits them during the broadcast.
 */
export function useServicePresentationBroadcast(
  classroomCode: string,
  presentationId: number,
): PresentationBroadcastResult {
  const { data, isLoading, error } = useQuery({
    queryKey: ["presentation/broadcast", classroomCode, presentationId],
    queryFn: () => API.presentation.broadcast({ classroomCode }),
    staleTime: Infinity,
  });

  return { isLoading, error: useApiError(error), data };
}

/**
 * Save the slides of a presentation (see `API.presentation.slidesSet()`).
 * The returned function can still be called once the component is unmounted.
 */
export function useServicePresentationSlidesSet() {
  return usePresentationMutation(API.presentation.slidesSet);
}

export interface PresentationImagesResult {
  isLoading: boolean;
  error: ApiError | null;
  data: PresentationImage[] | undefined;
}

function getImagesKey(presentationId: number) {
  return ["presentation/image-list", presentationId];
}

/** Fetch the images stored for the slides of a presentation. */
export function useServicePresentationImages(presentationId: number): PresentationImagesResult {
  const { data, isLoading, error } = useQuery({
    queryKey: getImagesKey(presentationId),
    queryFn: () => API.presentation.imageList({ presentationId }),
  });

  return { isLoading, error: useApiError(error), data };
}

/** A mutation of the images of a presentation: their list is refreshed once it succeeds. */
function useImageMutation<Input, Output>(
  presentationId: number,
  mutationFn: (input: Input) => Promise<Output>,
): PresentationMutationResult<Input, Output> {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: getImagesKey(presentationId) }),
  });

  return { isPending, error: useApiError(error), mutate: mutateAsync };
}

/** Add an image to a presentation (see `API.presentation.imageAdd()`). */
export function useServicePresentationImageAdd(presentationId: number) {
  return useImageMutation(presentationId, API.presentation.imageAdd);
}

/** Replace the content of an image (see `API.presentation.imageUpdate()`). */
export function useServicePresentationImageUpdate(presentationId: number) {
  return useImageMutation(presentationId, API.presentation.imageUpdate);
}

/** Delete an image that no slide uses (see `API.presentation.imageDelete()`). */
export function useServicePresentationImageDelete(presentationId: number) {
  return useImageMutation(presentationId, API.presentation.imageDelete);
}
