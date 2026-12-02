"use client";

import Link from "next/link";
import { useEffect } from "react";
import StatusScreen, {
  primaryActionClass,
  secondaryActionClass,
} from "../components/shared/StatusScreen";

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
      message="Sorry — a branch snapped while loading this page. Please try again in a moment."
      actions={
        <>
          <button type="button" onClick={reset} className={primaryActionClass}>
            Try again
          </button>
          <Link href="/" className={secondaryActionClass}>
            Go home
          </Link>
        </>
      }
    />
  );
}
