"use client";

import StatusScreen, {
  primaryActionClass,
  secondaryActionClass,
} from "@/src/components/shared/StatusScreen";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      emoji="🥀"
      title="Something went wrong"
      message="This part of the garden didn't load. Try again, or head back to the news feed."
      actions={
        <>
          <button type="button" onClick={() => reset()} className={primaryActionClass}>
            Try again
          </button>
          <Link href="/" className={secondaryActionClass}>
            Back to news feed
          </Link>
        </>
      }
    />
  );
}
