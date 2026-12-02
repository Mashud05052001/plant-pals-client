"use client";

import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { LuLayoutGrid, LuLayoutList } from "react-icons/lu";

/*
  Grid / list switch for the news feed.
  - "grid" shows two posts side by side, "list" one per row.
  - Grid is only offered when the feed column is wide enough for two cards;
    otherwise the switch hides and the feed stays a list.
  - The choice is remembered on this device.
*/
type TView = "list" | "grid";

type TFeedView = {
  view: TView;
  setView: (view: TView) => void;
  canGrid: boolean; // column wide enough for two cards
  isGrid: boolean; // what is actually shown
};

const STORAGE_KEY = "plantpals-feed-view";
// two ~320px cards + gap; below this the cards get too cramped
const MIN_GRID_WIDTH = 660;

const FeedViewContext = createContext<TFeedView | null>(null);

export const useFeedView = () => useContext(FeedViewContext);

export function FeedViewProvider({ children }: { children: ReactNode }) {
  const [view, setViewState] = useState<TView>("list");
  const [canGrid, setCanGrid] = useState(false);
  const columnRef = useRef<HTMLDivElement>(null);

  // restore the saved choice
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "grid") setViewState("grid");
  }, []);

  // watch the column width (window size, sidebar showing/hiding…)
  useEffect(() => {
    const el = columnRef.current;
    if (!el) return;
    const update = () => setCanGrid(el.clientWidth >= MIN_GRID_WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const setView = (next: TView) => {
    setViewState(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  const isGrid = canGrid && view === "grid";

  return (
    <FeedViewContext.Provider value={{ view, setView, canGrid, isGrid }}>
      {/* outer div = the full column (measured); inner keeps list mode narrow */}
      <div ref={columnRef} className="min-w-0">
        <div className={isGrid ? "w-full" : "mx-auto w-full max-w-2xl lg:max-w-none"}>
          {children}
        </div>
      </div>
    </FeedViewContext.Provider>
  );
}

const options = [
  { value: "grid", label: "Grid view", Icon: LuLayoutGrid },
  { value: "list", label: "List view", Icon: LuLayoutList },
] as const;

export function FeedViewToggle() {
  const feedView = useFeedView();
  if (!feedView?.canGrid) return null;
  const { view, setView } = feedView;

  return (
    <div
      role="group"
      aria-label="Post layout"
      className="flex shrink-0 items-center gap-1 rounded-full border border-common-100 bg-white p-1 shadow-leaf dark:border-gray-800 dark:bg-gray-900"
    >
      {options.map(({ value, label, Icon }) => {
        const active = view === value;
        return (
          <button
            key={value}
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={active}
            onClick={() => setView(value)}
            className={`grid size-9 place-items-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-common-400 ${
              active
                ? "bg-common-600 text-white shadow-sm dark:bg-common-500 dark:text-common-950"
                : "text-gray-500 hover:bg-common-50 hover:text-common-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-common-300"
            }`}
          >
            <Icon className="size-[18px]" />
          </button>
        );
      })}
    </div>
  );
}
