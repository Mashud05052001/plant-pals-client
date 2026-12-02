import { ReactNode } from "react";

type TProps = {
  emoji: string;
  title: string;
  message?: string;
  action?: ReactNode;
};

// Friendly "nothing here yet" card used in profile tabs and lists
export default function EmptyState({ emoji, title, message, action }: TProps) {
  return (
    <div className="leaf-card mx-auto flex max-w-lg flex-col items-center px-6 py-12 text-center">
      <span className="text-5xl" aria-hidden="true">
        {emoji}
      </span>
      <h3 className="mt-4 font-display text-xl font-semibold text-common-900 dark:text-common-100">
        {title}
      </h3>
      {message && (
        <p className="mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">{message}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
