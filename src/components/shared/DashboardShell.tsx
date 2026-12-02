import { ReactNode } from "react";

type TProps = {
  eyebrow: string;
  title: string;
  description?: string;
  tabs: ReactNode;
  children: ReactNode;
};

// Common frame for the user and admin dashboards: title + scrollable tab bar
export default function DashboardShell({ eyebrow, title, description, tabs, children }: TProps) {
  return (
    <div className="space-y-8">
      <header>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-3 text-3xl font-semibold text-common-900 sm:text-4xl dark:text-common-50">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{description}</p>
        )}
      </header>

      <nav
        aria-label={`${title} sections`}
        className="leaf-card -mx-1 flex gap-1 overflow-x-auto p-1.5 sm:mx-0 sm:w-fit"
      >
        {tabs}
      </nav>

      <div>{children}</div>
    </div>
  );
}
