import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { API } from "@/service/calls";
import {
  ActivityClearInput,
  ActivityCurrentSetInput,
  ActivityResultAllOutput,
  ActivityResultGetInput,
  ActivityResultSetInput,
  ActivityTreeSetInput,
} from "@/service/calls/activity";
import { ApiError } from "@/service/calls/service";

import { useApiError } from "./apiError";

export interface ActivityResultAllResult {
  isLoading: boolean;
  error: ApiError | null;
  data: ActivityResultAllOutput | undefined;
  /** Resolved once the new data is loaded. */
  refresh(): Promise<void>;
}

export interface ActivityCurrentResult {
  isLoading: boolean;
  error: ApiError | null;
  data: string | null | undefined;
  refresh(): void;
}

export interface ActivityResultGetResult {
  isLoading: boolean;
  error: ApiError | null;
  /** The stored result, `null` if there is none yet, `undefined` while loading. */
  data: string | null | undefined;
}

export interface ActivityMutationResult<Input> {
  isPending: boolean;
  error: ApiError | null;
  mutate(input: Input): Promise<void>;
}

/**
 * Fetch the results of all the students for an activity of a class room.
 */
export function useServiceActivityResultAll(
  classroomCode: string,
  activityCode: string,
): ActivityResultAllResult {
  const queryClient = useQueryClient();
  const queryKey = ["activity/result-all", classroomCode, activityCode];
  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: () => API.activity.resultAll({ classroomCode, activityCode }),
  });

  return {
    isLoading,
    error: useApiError(error),
    data,
    refresh() {
      return queryClient.invalidateQueries({ queryKey });
    },
  };
}

/**
 * Fetch the result a student stored for an activity.
 * Nothing is fetched if `input` is `null` (for instance when the user is not a student).
 */
export function useServiceActivityResultGet(
  input: ActivityResultGetInput | null,
): ActivityResultGetResult {
  const { data, isLoading, error } = useQuery({
    queryKey: [
      "activity/result-get",
      input?.classroomCode,
      input?.activityCode,
      input?.computer,
      input?.nickname,
    ],
    queryFn: () => (input ? API.activity.resultGet(input) : null),
    enabled: input !== null,
  });

  return {
    isLoading,
    error: useApiError(error),
    data,
  };
}

/**
 * Fetch the code of the activity the students of a class room must display.
 * @param refetchInterval If defined, the code is fetched again every `refetchInterval` ms.
 */
export function useServiceActivityCurrent(
  classroomCode: string,
  refetchInterval?: number,
): ActivityCurrentResult {
  const queryClient = useQueryClient();
  const queryKey = ["activity/current", classroomCode];
  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: () => API.activity.current({ classroomCode }),
    refetchInterval,
  });

  return {
    isLoading,
    error: useApiError(error),
    data,
    refresh() {
      void queryClient.invalidateQueries({ queryKey });
    },
  };
}

/**
 * Set the code of the activity the students of a class room must display.
 * The matching `useServiceActivityCurrent()` and `useServiceClassList()` (that holds
 * the current activities) are refreshed on success.
 */
export function useServiceActivityCurrentSet(): ActivityMutationResult<ActivityCurrentSetInput> {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: API.activity.currentSet,
    onSuccess(_, { classroomCode }) {
      void queryClient.invalidateQueries({ queryKey: ["activity/current", classroomCode] });
      void queryClient.invalidateQueries({ queryKey: ["class/list"] });
    },
  });

  return {
    isPending,
    error: useApiError(error),
    mutate: mutateAsync,
  };
}

/**
 * Store the result of a student for an activity.
 * The matching `useServiceActivityResultAll()` and `useServiceActivityResultGet()`
 * are refreshed on success.
 */
export function useServiceActivityResultSet(): ActivityMutationResult<ActivityResultSetInput> {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: API.activity.resultSet,
    onSuccess(_, { classroomCode, activityCode }) {
      void queryClient.invalidateQueries({
        queryKey: ["activity/result-all", classroomCode, activityCode],
      });
      void queryClient.invalidateQueries({
        queryKey: ["activity/result-get", classroomCode, activityCode],
      });
    },
  });

  return {
    isPending,
    error: useApiError(error),
    mutate: mutateAsync,
  };
}

/**
 * Delete the results of an activity of a class room
 * (or of all its activities if `activityCode` is missing).
 * The matching `useServiceActivityResultAll()` are refreshed on success.
 */
export function useServiceActivityClear(): ActivityMutationResult<ActivityClearInput> {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: API.activity.clear,
    onSuccess(_, { classroomCode, activityCode }) {
      const queryKey = ["activity/result-all", classroomCode];
      if (activityCode !== undefined) queryKey.push(activityCode);
      void queryClient.invalidateQueries({ queryKey });
    },
  });

  return {
    isPending,
    error: useApiError(error),
    mutate: mutateAsync,
  };
}

export interface ActivityTreeResult {
  isLoading: boolean;
  error: ApiError | null;
  /** Paths of the expanded folders, `undefined` while loading. */
  data: string[] | undefined;
}

/**
 * Fetch the folders of the tree of activities that are expanded in a class room.
 */
export function useServiceActivityTree(classroomCode: string): ActivityTreeResult {
  const { data, isLoading, error } = useQuery({
    queryKey: ["activity/tree-get", classroomCode],
    queryFn: () => API.activity.treeGet({ classroomCode }),
  });

  return { isLoading, error: useApiError(error), data };
}

/**
 * Save the folders of the tree of activities that are expanded in a class room.
 * The cache of the matching `useServiceActivityTree()` is updated immediately (optimistic update),
 * so that the tree reacts without waiting for the server.
 * On error, it is refreshed from the server.
 */
export function useServiceActivityTreeSet(): ActivityMutationResult<ActivityTreeSetInput> {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: API.activity.treeSet,
    onMutate({ classroomCode, expanded }) {
      queryClient.setQueryData(["activity/tree-get", classroomCode], expanded);
    },
    onError(_, { classroomCode }) {
      void queryClient.invalidateQueries({ queryKey: ["activity/tree-get", classroomCode] });
    },
  });

  return { isPending, error: useApiError(error), mutate: mutateAsync };
}
