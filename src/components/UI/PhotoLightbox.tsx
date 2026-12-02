"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";

type TProps = {
  images: string[];
  index: number | null; // null = closed
  onChange: (index: number | null) => void;
  altPrefix?: string;
};

/*
  Lightweight full-screen photo viewer (replaces lightGallery, which needs a
  paid licence key for commercial use and printed a warning in production).
  Keyboard: Esc closes, ←/→ switch photos. Clicking the dark backdrop closes.
*/
export default function PhotoLightbox({ images, index, onChange, altPrefix = "Photo" }: TProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null && index >= 0 && index < images.length;
  const count = images.length;

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      onChange((index + step + count) % count);
    },
    [index, count, onChange]
  );

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight" && count > 1) go(1);
      if (e.key === "ArrowLeft" && count > 1) go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen, go, onChange, count]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${altPrefix} ${index! + 1} of ${count}`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-common-950/90 p-4 backdrop-blur-sm animate-fade-up"
    >
      {/* clicking the dark backdrop closes the viewer (sits behind the photo) */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0 cursor-default"
        onClick={() => onChange(null)}
      />
      <button
        ref={closeRef}
        type="button"
        aria-label="Close photo"
        onClick={() => onChange(null)}
        className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf-300"
      >
        <LuX className="size-6" />
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf-300 sm:left-6"
          >
            <LuChevronLeft className="size-6" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf-300 sm:right-6"
          >
            <LuChevronRight className="size-6" />
          </button>
        </>
      )}

      <div className="pointer-events-none relative h-[80vh] w-full max-w-5xl">
        <Image
          src={images[index!]}
          alt={`${altPrefix} ${index! + 1}`}
          fill
          sizes="100vw"
          className="rounded-xl object-contain"
          priority
        />
      </div>

      {count > 1 && (
        <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white">
          {index! + 1} / {count}
        </p>
      )}
    </div>,
    document.body
  );
}
