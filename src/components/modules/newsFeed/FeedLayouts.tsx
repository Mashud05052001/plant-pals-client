import { RiVipCrown2Line } from "react-icons/ri";
import {
  FeedFilterSkeleton,
  FeedPostsSkeleton,
} from "../../shekeleton/FeedSkeletons";
import Streamed from "../../shared/Streamed";
import FeedSidebar from "./FeedSidebar";
import { FeedPendingArea, FeedPendingProvider } from "./FeedPending";
import { FeedFilterSection, FeedPostsSection } from "./FeedSections";
import { FeedViewProvider, FeedViewToggle } from "./FeedView";
import HomeHero from "./HomeHero";

/*
  Shared by page.tsx and loading.tsx, so the loading screen is the very same
  layout: headings and other static parts render straight away, and only the
  data-driven sections (filter, posts, counts, greeting…) show skeletons.
*/

type TProps = {
  live?: boolean; // false = loading.tsx (no data yet)
  searchParams?: Record<string, string>;
};

// a new key on every search/filter change, so the posts skeleton shows again
const feedKey = (searchParams: Record<string, string>) =>
  `${searchParams?.searchTerm || ""}|${searchParams?.category || ""}`;

export function HomeFeedLayout({ live = true, searchParams = {} }: TProps) {
  const isFiltering = !!(searchParams?.searchTerm || searchParams?.category);

  return (
    <div className="space-y-10">
      {/* Hero only on the plain home page, not while searching/filtering */}
      {!isFiltering && <HomeHero live={live} />}

      <div id="feed" className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FeedViewProvider>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-common-900 sm:text-3xl dark:text-common-50">
                Latest from the garden
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Fresh posts from the Plant Pals community
              </p>
            </div>
            {/* grid / list switch (hidden when there's no room for 2 columns) */}
            <FeedViewToggle />
          </div>

          <FeedPendingProvider>
            <div className="mb-6">
              <Streamed live={live} fallback={<FeedFilterSkeleton />}>
                <FeedFilterSection />
              </Streamed>
            </div>

            <FeedPendingArea>
              <Streamed
                key={feedKey(searchParams)}
                live={live}
                fallback={<FeedPostsSkeleton />}
              >
                <FeedPostsSection
                  searchParams={searchParams}
                  isPremiumContent={false}
                  emptyTitle="Nothing has sprouted here yet"
                  emptyText={
                    isFiltering
                      ? "No posts match your search. Try another word or category."
                      : "Be the first to share something with the community."
                  }
                />
              </Streamed>
            </FeedPendingArea>
          </FeedPendingProvider>
        </FeedViewProvider>

        <div className="hidden lg:block">
          <FeedSidebar live={live} />
        </div>
      </div>
    </div>
  );
}

export function PremiumFeedLayout({ live = true, searchParams = {} }: TProps) {
  return (
    <div className="mx-auto max-w-2xl">
      <header className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-common-700 to-common-900 p-6 text-white shadow-leaf-lg sm:p-8">
        <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-300/20 blur-2xl" />
        <span className="relative inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          <RiVipCrown2Line className="size-3.5 text-amber-300" /> Premium
        </span>
        <h1 className="relative mt-3 text-3xl font-semibold sm:text-4xl">Premium garden stories</h1>
        <p className="relative mt-2 text-sm text-common-100/90">
          In-depth guides and exclusive tips for verified members.
        </p>
      </header>

      <FeedPendingProvider>
        <div className="mb-6">
          <Streamed live={live} fallback={<FeedFilterSkeleton />}>
            <FeedFilterSection />
          </Streamed>
        </div>

        <FeedPendingArea>
          <Streamed
            key={feedKey(searchParams)}
            live={live}
            fallback={<FeedPostsSkeleton />}
          >
            <FeedPostsSection
              searchParams={searchParams}
              isPremiumContent={true}
              emptyTitle="No premium posts yet"
              emptyText="Check back soon — new premium stories are on their way."
            />
          </Streamed>
        </FeedPendingArea>
      </FeedPendingProvider>
    </div>
  );
}
