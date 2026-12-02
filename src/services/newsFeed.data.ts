import { cache } from "react";
import { useGetCategoriesServerSide as fetchCategories } from "../hooks/category.serverFetch.hook";
import { getNewsFeed } from "./post.fetch.service";
import { getMyInfos } from "./user.fetch.service";

/*
  Per-request cached loaders for the news feed pages. Several streamed
  sections (hero, filter, feed, sidebar) need the same data, so each request
  hits the API only once no matter how many sections ask for it.
*/
export const getFeedViewer = cache(() => getMyInfos());

export const getFeedCategories = cache(() => fetchCategories());

export const getFeedFirstPage = cache(
  (searchTerm: string, category: string, isPremium: boolean) =>
    getNewsFeed(1, 5, searchTerm, category, isPremium)
);
