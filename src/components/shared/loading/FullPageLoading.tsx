import { ReactNode } from "react";

type TProps = {
  className?: string;
  children?: ReactNode;
};

// Full-screen frosted loader with a growing-leaf spinner
const FullPageGlassLoading = ({ children, className }: TProps) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[99] flex h-screen w-screen items-center justify-center bg-white/50 backdrop-blur-md dark:bg-gray-950/60 ${className || ""}`}
    >
      <div className="flex flex-col items-center gap-4">
        {children}
        <div className="relative size-16">
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-common-100 border-t-common-600 dark:border-gray-800 dark:border-t-common-400" />
          <span className="absolute inset-0 grid place-items-center text-2xl" aria-hidden="true">
            🌱
          </span>
        </div>
        <span className="text-sm font-medium text-common-700 dark:text-common-300">
          Growing your page…
        </span>
      </div>
    </div>
  );
};

export default FullPageGlassLoading;
