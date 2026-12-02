import { ReactNode, Suspense } from "react";

type TProps = {
  // false = just show the placeholder (used by loading.tsx, where no data loads yet)
  live?: boolean;
  fallback: ReactNode;
  children: ReactNode;
};

/*
  Streams one dynamic piece of a page: the placeholder shows right away and is
  swapped for the real content when its data arrives. Everything around it
  stays static and renders instantly.
*/
export default function Streamed({ live = true, fallback, children }: TProps) {
  if (!live) return <>{fallback}</>;
  return <Suspense fallback={fallback}>{children}</Suspense>;
}
