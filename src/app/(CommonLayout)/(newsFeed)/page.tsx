import FeedSidebar from "@/src/components/modules/newsFeed/FeedSidebar";
import HomeHero from "@/src/components/modules/newsFeed/HomeHero";
import InfiniteNewsFeed from "@/src/components/modules/newsFeed/InfiniteNewsFeed";
import NewsFeedFilter from "@/src/components/modules/newsFeed/NewsFeedFilter";
import { useGetCategoriesServerSide } from "@/src/hooks/category.serverFetch.hook";
import { getNewsFeed } from "@/src/services/post.fetch.service";
import { getMyInfos } from "@/src/services/user.fetch.service";

export default async function Page({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  const isPremiumContent = false;

  const posts = await getNewsFeed(
    1,
    5,
    searchParams?.searchTerm,
    searchParams?.category,
    isPremiumContent
  );
  const loginUserData = await getMyInfos();
  const categories = await useGetCategoriesServerSide();
  const isFiltering = !!(searchParams?.searchTerm || searchParams?.category);

  return (
    <div className="space-y-10">
      {/* Hero only on the plain home page, not while searching/filtering */}
      {!isFiltering && (
        <HomeHero
          isLoggedIn={!!loginUserData}
          userName={loginUserData?.name}
          totalPosts={posts?.meta?.totalData}
          totalCategories={categories?.length}
        />
      )}

      <div id="feed" className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="mx-auto w-full max-w-2xl lg:max-w-none">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-common-900 sm:text-3xl dark:text-common-50">
                Latest from the garden
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Fresh posts from the Plant Pals community
              </p>
            </div>
          </div>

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
              <h3 className="mt-4 font-display text-xl font-semibold text-common-900 dark:text-common-100">
                Nothing has sprouted here yet
              </h3>
              <p className="mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">
                {isFiltering
                  ? "No posts match your search. Try another word or category."
                  : "Be the first to share something with the community."}
              </p>
            </div>
          )}
        </div>

        <div className="hidden lg:block">
          <FeedSidebar
            isLoggedIn={!!loginUserData}
            isVerified={!!loginUserData?.isVerified}
          />
        </div>
      </div>
    </div>
  );
}
