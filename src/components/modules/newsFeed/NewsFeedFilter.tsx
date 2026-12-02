"use client";

import { Input } from "@nextui-org/input";
import { SearchIcon } from "../../icons";
import { TCategory } from "@/src/types";
import { Select, SelectItem } from "@nextui-org/select";
import { useEffect, useState, useTransition } from "react";
import useDebounce from "@/src/hooks/debounce.hook";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useFeedPending } from "./FeedPending";

const NewsFeedFilter = ({ allCategories }: { allCategories: TCategory[] }) => {
  const searchParams = useSearchParams();
  // start from the URL, so a shared/bookmarked search link keeps its filter
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || ""
  );
  const [searchKeyword, setSearchKeyword] = useState(
    searchParams.get("searchTerm") || ""
  );
  const debounceKeyword = useDebounce(searchKeyword).trim();
  const router = useRouter();
  const pathname = usePathname();
  const [, localStartTransition] = useTransition();
  const startTransition = useFeedPending()?.startTransition ?? localStartTransition;

  useEffect(() => {
    const params = new URLSearchParams();
    if (debounceKeyword) params.set("searchTerm", debounceKeyword);
    if (selectedCategory) params.set("category", selectedCategory);
    const queryString = params.toString();
    // nothing changed (e.g. first render) — don't reload the page
    if (queryString === searchParams.toString()) return;
    // the posts list shows its skeleton until the new results arrive
    startTransition(() => {
      if (queryString) {
        router.replace(`?${queryString}`, { scroll: false });
      } else {
        // Next 14.2 reuses the filtered page from its client cache when going
        // back to the bare path, so ask the server for the full feed again
        router.replace(pathname, { scroll: false });
        router.refresh();
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounceKeyword, selectedCategory]);

  return (
    <div className="leaf-card grid grid-cols-1 gap-3 p-3 sm:grid-cols-[1fr_220px]">
      <div>
        <Input
          aria-label="Search posts"
          classNames={{
            base: "max-w-full h-12",
            mainWrapper: "h-full",
            input: "text-sm placeholder:text-gray-400",
            inputWrapper:
              "h-full rounded-xl border border-common-100 bg-common-50/60 font-normal shadow-none data-[hover=true]:bg-common-50 group-data-[focus=true]:bg-white dark:border-gray-800 dark:bg-gray-800/60 dark:group-data-[focus=true]:bg-gray-800",
          }}
          placeholder="Search plants, tips, care guides…"
          size="lg"
          startContent={
            <SearchIcon size={18} className="mr-1 text-common-600 dark:text-common-400" />
          }
          type="search"
          value={searchKeyword}
          onValueChange={setSearchKeyword}
        />
      </div>
      <div>
        <Select
          isDisabled={allCategories.length === 0}
          aria-label="Filter by category"
          placeholder="All categories"
          variant="flat"
          size="lg"
          classNames={{
            base: "w-full",
            trigger:
              "h-12 min-h-12 rounded-xl border border-common-100 bg-common-50/60 shadow-none data-[hover=true]:bg-common-50 dark:border-gray-800 dark:bg-gray-800/60",
            value: "text-sm",
          }}
          selectedKeys={selectedCategory ? [selectedCategory] : []}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {allCategories.map((category) => (
            <SelectItem key={category._id}>{category?.name}</SelectItem>
          ))}
        </Select>
      </div>
    </div>
  );
};

export default NewsFeedFilter;
