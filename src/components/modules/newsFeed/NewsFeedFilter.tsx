"use client";

import { Input } from "@nextui-org/input";
import { SearchIcon } from "../../icons";
import { TCategory } from "@/src/types";
import { Select, SelectItem } from "@nextui-org/select";
import { useEffect, useState } from "react";
import useDebounce from "@/src/hooks/debounce.hook";
import { usePathname, useRouter } from "next/navigation";

const NewsFeedFilter = ({ allCategories }: { allCategories: TCategory[] }) => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const debounceKeyword = useDebounce(searchKeyword).split(" ").join("+");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const params = new URLSearchParams();
    if (debounceKeyword) params.set("searchTerm", debounceKeyword);
    if (selectedCategory) params.set("category", selectedCategory);
    const queryString = params.toString();
    if (queryString) {
      router.replace(`?${queryString}`);
    } else {
      router.replace(pathname);
    }
  }, [debounceKeyword, selectedCategory, router]);
  useEffect(() => {}, [selectedCategory, debounceKeyword]);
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
          onChange={(e) => setSearchKeyword(e.target.value)}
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
