"use client";
import { TPost, TUser } from "@/src/types";
import { Tab, Tabs } from "@nextui-org/tabs";
import { useState } from "react";
import CreateNewPost from "./CreateNewPost";
import MyFavourites from "./MyFavourites";
import MyPosts from "./MyPosts";

type TProps = {
  userData: TUser;
};

export default function ProfileTabs({ userData }: TProps) {
  const [activeTab, setActiveTab] = useState("posts");
  const handleTabChange = (tabKey: "posts" | "favourites" | "create_post") => {
    setActiveTab(tabKey);
  };
  return (
    <div>
      <Tabs
        aria-label="Options"
        defaultSelectedKey={activeTab}
        selectedKey={activeTab}
        onSelectionChange={(key) =>
          handleTabChange(key as "posts" | "favourites" | "create_post")
        }
        variant="light"
        radius="full"
        color="success"
        classNames={{
          base: "w-full sm:w-auto",
          tabList:
            "leaf-card w-full gap-1 overflow-x-auto p-1.5 sm:w-fit",
          tab: "h-10 px-5",
          tabContent:
            "font-medium text-gray-600 group-data-[selected=true]:text-white dark:text-gray-300 dark:group-data-[selected=true]:text-common-950",
          cursor: "bg-common-600 shadow-md shadow-common-600/20 dark:bg-common-500",
          panel: "px-0 pt-6",
        }}
      >
        <Tab key="posts" title={<p className="font-medium">My Posts</p>}>
          <MyPosts posts={userData?.myPosts as TPost[]} />
        </Tab>
        <Tab
          key="favourites"
          title={<p className="font-medium">Favourites</p>}
        >
          <MyFavourites
            postIds={userData?.favouritePosts as string[]}
            userId={userData?._id}
          />
        </Tab>
        <Tab
          key="create_post"
          title={<p className="font-medium">Create New Post</p>}
        >
          <CreateNewPost
            handleTabChange={handleTabChange}
            isUserVerified={userData?.isVerified || false}
          />
        </Tab>
      </Tabs>
    </div>
  );
}
