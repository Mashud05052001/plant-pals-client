import InfiniteNewsFeed from "@/src/components/modules/newsFeed/InfiniteNewsFeed";
import NewsFeedFilter from "@/src/components/modules/newsFeed/NewsFeedFilter";
import { useGetCategoriesServerSide } from "@/src/hooks/category.serverFetch.hook";
import { getNewsFeed } from "@/src/services/post.fetch.service";
import { getMyInfos } from "@/src/services/user.fetch.service";
import { RiVipCrown2Line } from "react-icons/ri";

export default async function Page({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  const isPremiumContent = true;

  const posts = await getNewsFeed(
    1,
    5,
    searchParams?.searchTerm,
    searchParams?.category,
    isPremiumContent
  );
  const loginUserData = await getMyInfos();
  const categories = await useGetCategoriesServerSide();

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

      <div className="mb-6">
        <NewsFeedFilter allCategories={categories} />
      </div>

      {posts?.data?.length !== 0 ? (
        <InfiniteNewsFeed
          posts={posts}
          loginUserData={loginUserData}
          searchParams={searchParams}
          isPremiumContent={isPremiumContent}
        />
      ) : (
        <div className="leaf-card flex flex-col items-center px-6 py-16 text-center">
          <span className="text-5xl" aria-hidden="true">🌱</span>
          <h2 className="mt-4 text-xl font-semibold text-common-900 dark:text-common-100">
            No premium posts yet
          </h2>
          <p className="mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">
            Check back soon — new premium stories are on their way.
          </p>
        </div>
      )}
    </div>
  );
}
