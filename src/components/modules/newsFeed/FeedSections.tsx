import {
  getFeedCategories,
  getFeedFirstPage,
  getFeedViewer,
} from "@/src/services/newsFeed.data";
import Link from "next/link";
import { ReactNode } from "react";
import { LuArrowRight } from "react-icons/lu";
import { RiVipCrown2Line } from "react-icons/ri";
import InfiniteNewsFeed from "./InfiniteNewsFeed";
import NewsFeedFilter from "./NewsFeedFilter";

/*
  The data-driven parts of the news feed pages. Each one is an async server
  component wrapped in <Streamed> (Suspense), so the page's static parts show
  immediately and only these pieces show a skeleton while they load.
*/

// The project's @types/react predates async server components; this keeps
// them usable as JSX (<HeroGreeting />) without type errors.
const asyncComponent = <P,>(component: (props: P) => Promise<ReactNode>) =>
  component as unknown as (props: P) => JSX.Element;

/* ---------- hero ---------- */

export const HeroGreeting = asyncComponent(async function HeroGreeting() {
  const viewer = await getFeedViewer();
  const firstName = viewer?.name?.split(" ")[0];
  return <>{firstName ? `Welcome back, ${firstName}` : "A community for plant lovers"}</>;
});

export const HeroPrimaryAction = asyncComponent(async function HeroPrimaryAction() {
  const viewer = await getFeedViewer();
  return (
    <Link
      href={viewer ? "/profile" : "/register"}
      className="inline-flex items-center gap-2 rounded-full bg-common-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-common-600/25 transition hover:-translate-y-0.5 hover:bg-common-700 dark:bg-common-500 dark:text-common-950 dark:hover:bg-common-400"
    >
      {viewer ? "Share a post" : "Join the community"}
      <LuArrowRight className="size-4" />
    </Link>
  );
});

export const HeroPostCount = asyncComponent(async function HeroPostCount() {
  const posts = await getFeedFirstPage("", "", false);
  return <>{posts?.meta?.totalData ?? "—"}</>;
});

export const HeroCategoryCount = asyncComponent(async function HeroCategoryCount() {
  const categories = await getFeedCategories();
  return <>{categories?.length ?? "—"}</>;
});

/* ---------- feed ---------- */

export const FeedFilterSection = asyncComponent(async function FeedFilterSection() {
  const categories = await getFeedCategories();
  return <NewsFeedFilter allCategories={categories} />;
});

type TFeedPostsProps = {
  searchParams: Record<string, string>;
  isPremiumContent: boolean;
  emptyTitle: string;
  emptyText: string;
};

export const FeedPostsSection = asyncComponent(async function FeedPostsSection({
  searchParams,
  isPremiumContent,
  emptyTitle,
  emptyText,
}: TFeedPostsProps) {
  const [posts, viewer] = await Promise.all([
    getFeedFirstPage(
      searchParams?.searchTerm || "",
      searchParams?.category || "",
      isPremiumContent
    ),
    getFeedViewer(),
  ]);

  if (!posts?.data?.length) {
    return (
      <div className="leaf-card flex flex-col items-center px-6 py-16 text-center">
        <span className="text-5xl" aria-hidden="true">🌱</span>
        <h3 className="mt-4 font-display text-xl font-semibold text-common-900 dark:text-common-100">
          {emptyTitle}
        </h3>
        <p className="mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">{emptyText}</p>
      </div>
    );
  }

  return (
    <InfiniteNewsFeed
      posts={posts}
      loginUserData={viewer}
      searchParams={searchParams}
      isPremiumContent={isPremiumContent}
    />
  );
});

/* ---------- sidebar ---------- */

export const PremiumPromo = asyncComponent(async function PremiumPromo() {
  const viewer = await getFeedViewer();
  if (viewer?.isVerified) return null;
  const isLoggedIn = !!viewer;
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-common-700 to-common-900 p-6 text-white shadow-leaf-lg">
      <div aria-hidden="true" className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-leaf-400/20 blur-2xl" />
      <RiVipCrown2Line className="size-7 text-amber-300" />
      <h3 className="mt-3 font-display text-xl font-semibold">Unlock premium stories</h3>
      <p className="mt-2 text-sm leading-relaxed text-common-100/90">
        Get verified to read premium care guides and show the badge on your profile.
      </p>
      <Link
        href={isLoggedIn ? "/profile" : "/login?redirect=/profile"}
        className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-common-800 transition hover:bg-common-50"
      >
        {isLoggedIn ? "Get verified" : "Log in to get verified"}
      </Link>
    </div>
  );
});
