"use client";

import { ReactNode, TransitionStartFunction, createContext, useContext, useTransition } from "react";
import { FeedPostsSkeleton } from "../../shekeleton/FeedSkeletons";

/*
  Lets the search/category filter tell the posts list that new results are
  loading, so the list shows its skeleton instead of the old posts.
*/
type TFeedPending = { isPending: boolean; startTransition: TransitionStartFunction };

const FeedPendingContext = createContext<TFeedPending | null>(null);

export function FeedPendingProvider({ children }: { children: ReactNode }) {
  const [isPending, startTransition] = useTransition();
  return (
    <FeedPendingContext.Provider value={{ isPending, startTransition }}>
      {children}
    </FeedPendingContext.Provider>
  );
}

export const useFeedPending = () => useContext(FeedPendingContext);

// Shows the posts skeleton while a search/filter change is loading
export function FeedPendingArea({ children }: { children: ReactNode }) {
  const pending = useFeedPending();
  if (pending?.isPending) return <FeedPostsSkeleton />;
  return <>{children}</>;
}
