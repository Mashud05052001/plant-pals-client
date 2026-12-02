import { PremiumFeedLayout } from "@/src/components/modules/newsFeed/FeedLayouts";

// Static parts render at once; data sections stream in behind skeletons.
export default function Page({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  return <PremiumFeedLayout searchParams={searchParams} />;
}
