import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { API } from "@/service/calls";
import {
  AccessAddInput,
  AccessDeleteInput,
  AccessExtendInput,
  AccessItem,
  AccessPasswordInput,
} from "@/service/calls/access";
import { ApiError } from "@/service/calls/service";

import { useApiError } from "./apiError";

export interface AccessListResult {
  isLoading: boolean;
  error: ApiError | null;
  data: AccessItem[] | undefined;
}

export interface AccessMutationResult<Input, Output> {
  isPending: boolean;
  error: ApiError | null;
  mutate(input: Input): Promise<Output>;
}

const ACCESS_LIST_KEY = ["access/list"];

/**
 * Fetch the temporary accesses of the current teacher.
 */
export function useServiceAccessList(): AccessListResult {
  const { data, isLoading, error } = useQuery({
    queryKey: ACCESS_LIST_KEY,
    queryFn: API.access.list,
  });

  return { isLoading, error: useApiError(error), data };
}

/**
 * Create a temporary access. `useServiceAccessList()` is refreshed on success.
 */
export function useServiceAccessAdd(): AccessMutationResult<AccessAddInput, string> {
  return useAccessMutation(API.access.add);
}

/**
 * Delete a temporary access. `useServiceAccessList()` is refreshed on success.
 */
export function useServiceAccessDelete(): AccessMutationResult<AccessDeleteInput, void> {
  return useAccessMutation(API.access.delete);
}

/**
 * Change the expiration of a temporary access. `useServiceAccessList()` is refreshed on success.
 */
export function useServiceAccessExtend(): AccessMutationResult<AccessExtendInput, number> {
  return useAccessMutation(API.access.extend);
}

/**
 * Change the password of a temporary access.
 */
export function useServiceAccessPassword(): AccessMutationResult<AccessPasswordInput, void> {
  return useAccessMutation(API.access.password);
}

/**
 * A mutation that refreshes `useServiceAccessList()` on success.
 */
function useAccessMutation<Input, Output>(
  mutationFn: (input: Input) => Promise<Output>,
): AccessMutationResult<Input, Output> {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn,
    onSuccess() {
      void queryClient.invalidateQueries({ queryKey: ACCESS_LIST_KEY });
    },
  });

  return { isPending, error: useApiError(error), mutate: mutateAsync };
}
