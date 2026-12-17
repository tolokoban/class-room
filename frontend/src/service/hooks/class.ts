import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { API } from "@/service/calls";
import {
  ClassAddInput,
  ClassDeleteInput,
  ClassItem,
  ClassUpdateInput,
} from "@/service/calls/class";
import { ApiError } from "@/service/calls/service";

import { useApiError } from "./apiError";

export interface ClassListResult {
  isLoading: boolean;
  error: ApiError | null;
  data: ClassItem[] | undefined;
  refresh(): void;
}

export interface ClassAddResult {
  isPending: boolean;
  error: ApiError | null;
  mutate(input: ClassAddInput): Promise<number>;
}

export interface ClassDeleteResult {
  isPending: boolean;
  error: ApiError | null;
  mutate(input: ClassDeleteInput): Promise<void>;
}

const CLASS_LIST_KEY = ["class/list"];
const CLASS_SCREEN_KEY = "class/screen-get";

/**
 * Fetch the class rooms of the current teacher.
 */
export function useServiceClassList(): ClassListResult {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: CLASS_LIST_KEY,
    queryFn: API.class.list,
  });

  return {
    isLoading,
    error: useApiError(error),
    data,
    refresh() {
      void queryClient.invalidateQueries({ queryKey: CLASS_LIST_KEY });
    },
  };
}

/**
 * Create a new class room.
 * `useServiceClassList()` is refreshed on success.
 */
export function useServiceClassAdd(): ClassAddResult {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: API.class.add,
    onSuccess() {
      void queryClient.invalidateQueries({ queryKey: CLASS_LIST_KEY });
    },
  });

  return {
    isPending,
    error: useApiError(error),
    mutate: mutateAsync,
  };
}

/**
 * Delete a class room.
 * `useServiceClassList()` is refreshed on success.
 */
export function useServiceClassDelete(): ClassDeleteResult {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: API.class.delete,
    onSuccess() {
      void queryClient.invalidateQueries({ queryKey: CLASS_LIST_KEY });
    },
  });

  return {
    isPending,
    error: useApiError(error),
    mutate: mutateAsync,
  };
}

export interface ClassUpdateResult {
  isPending: boolean;
  error: ApiError | null;
  mutate(input: ClassUpdateInput): Promise<void>;
}

/**
 * Update a class room.
 * `useServiceClassList()` and the seats of the class rooms are refreshed on success.
 */
export function useServiceClassUpdate(): ClassUpdateResult {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: API.class.update,
    onSuccess() {
      void queryClient.invalidateQueries({ queryKey: CLASS_LIST_KEY });
      void queryClient.invalidateQueries({ queryKey: ["room/seats"] });
    },
  });

  return { isPending, error: useApiError(error), mutate: mutateAsync };
}

export interface ClassScreenResult {
  /** Room of the current screen sharing, `null` if there is none, `undefined` while loading. */
  data: string | null | undefined;
}

/** Delay between two checks of the screen sharing of a class room. */
const CLASS_SCREEN_REFRESH_MS = 5000;

/**
 * Watch the screen sharing of a class room (`class/screen-get`), refreshed every 5 seconds.
 * Errors are ignored: the result stays the same until the next successful check.
 */
export function useServiceClassScreen(classroomCode: string): ClassScreenResult {
  const { data } = useQuery({
    queryKey: [CLASS_SCREEN_KEY, classroomCode],
    queryFn: () => API.class.screenGet({ classroomCode }),
    refetchInterval: CLASS_SCREEN_REFRESH_MS,
    enabled: classroomCode !== "",
  });
  return { data };
}

export interface ClassScreenStopResult {
  isPending: boolean;
  error: ApiError | null;
  mutate(classroomCode: string): Promise<void>;
}

/**
 * Tell the backend that the screen sharing of a class room is over.
 * `useServiceClassScreen()` is refreshed on success.
 * Beware: if the control tab is still sharing, its next heartbeat publishes the sharing again
 * (use `requestScreenStop()` to stop it).
 */
export function useServiceClassScreenStop(): ClassScreenStopResult {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: (classroomCode: string) => API.class.screenSet({ classroomCode, screen: null }),
    onSuccess(_, classroomCode) {
      return queryClient.invalidateQueries({ queryKey: [CLASS_SCREEN_KEY, classroomCode] });
    },
  });

  return { isPending, error: useApiError(error), mutate: mutateAsync };
}
