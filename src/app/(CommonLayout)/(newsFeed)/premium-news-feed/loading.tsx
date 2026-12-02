import { PremiumFeedLayout } from "@/src/components/modules/newsFeed/FeedLayouts";

// Same layout as the page: real header, skeletons only for the data parts.
export default function Loading() {
  return <PremiumFeedLayout live={false} />;
}
