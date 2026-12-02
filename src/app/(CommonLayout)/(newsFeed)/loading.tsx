import { HomeFeedLayout } from "@/src/components/modules/newsFeed/FeedLayouts";

// Same layout as the page: real headings, skeletons only for the data parts.
export default function Loading() {
  return <HomeFeedLayout live={false} />;
}
