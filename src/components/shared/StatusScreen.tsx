import { ReactNode } from "react";

type TProps = {
  emoji: string;
  code?: string;
  title: string;
  message: string;
  actions: ReactNode;
};

// Friendly full-height message screen (404, errors)
export default function StatusScreen({ emoji, code, title, message, actions }: TProps) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="leaf-card relative w-full max-w-lg overflow-hidden px-8 py-12 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-common-100/80 blur-2xl dark:bg-common-900/40" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-leaf-300/30 blur-2xl dark:bg-blue-900/30" />
        <div className="relative">
          <span className="inline-block animate-sway text-6xl" aria-hidden="true">
            {emoji}
          </span>
          {code && (
            <p className="mt-4 font-display text-6xl font-semibold text-common-200 dark:text-common-800">
              {code}
            </p>
          )}
          <h1 className="mt-2 text-3xl font-semibold text-common-900 dark:text-common-50">{title}</h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {message}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>
        </div>
      </div>
    </div>
  );
}

export const primaryActionClass =
  "inline-flex items-center rounded-full bg-common-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-common-600/20 transition hover:bg-common-700 dark:bg-common-500 dark:text-common-950 dark:hover:bg-common-400";
export const secondaryActionClass =
  "inline-flex items-center rounded-full border border-common-200 bg-white px-6 py-2.5 text-sm font-semibold text-common-800 transition hover:bg-common-50 dark:border-gray-700 dark:bg-gray-800 dark:text-common-200 dark:hover:bg-gray-700";
