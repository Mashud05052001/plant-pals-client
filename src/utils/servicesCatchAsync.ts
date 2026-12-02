"use server";

import { AxiosError } from "axios";
import { isRedirectError } from "next/dist/client/components/redirect";
import { TError } from "../types";

/*
  Wraps a server action.

  Next.js hides the message of any error THROWN from a server action in
  production ("An error occurred in the Server Components render..."), so users
  never saw messages like "Incorrect Password". Instead of throwing, we RETURN
  the error as a plain object. `useActionMutation` (utils/actionMutation.ts)
  turns it back into a normal Error in the browser, where the message survives.
*/
const catchServiceAsync = <T = any>(fn: (...args: any[]) => Promise<T>) => {
  return async (...args: any[]): Promise<T> => {
    try {
      return await fn(...args);
    } catch (error) {
      // redirect() from next/navigation works by throwing; let Next handle it
      if (isRedirectError(error)) throw error;
      const errorMessage =
        ((error as AxiosError)?.response?.data as TError)?.message ||
        (error as Error)?.message;
      return {
        success: false,
        isActionError: true,
        message: errorMessage || "An unexpected error occurred",
      } as T;
    }
  };
};

export default catchServiceAsync;
