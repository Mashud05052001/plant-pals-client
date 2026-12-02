"use client";

import {
  useMutation,
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";

// Shape returned by catchServiceAsync when a server action fails
type TActionError = { success: false; isActionError: true; message: string };

const isActionError = (value: unknown): value is TActionError =>
  typeof value === "object" &&
  value !== null &&
  (value as TActionError).isActionError === true;

// Turns an error object returned by a server action back into a thrown Error
export const throwIfActionError = <T>(value: T): T => {
  if (isActionError(value)) throw new Error(value.message);
  return value;
};

/*
  Drop-in replacement for react-query's useMutation for server actions.
  Errors returned by catchServiceAsync become real errors here, so `onError`,
  `isError` and `error.message` work and show the server's actual message.
*/
export function useActionMutation<
  TData = unknown,
  TError = unknown,
  TVariables = void,
  TContext = unknown,
>(
  options: UseMutationOptions<TData, TError, TVariables, TContext>
): UseMutationResult<TData, TError, TVariables, TContext> {
  const { mutationFn } = options;
  return useMutation<TData, TError, TVariables, TContext>({
    ...options,
    mutationFn: mutationFn
      ? async (variables: TVariables) =>
          throwIfActionError(await mutationFn(variables))
      : undefined,
  });
}
