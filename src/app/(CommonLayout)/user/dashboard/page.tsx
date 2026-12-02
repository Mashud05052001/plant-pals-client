"use server";
import { getMyPosts } from "@/src/services/user.fetch.service";
import { TPost } from "@/src/types";
import Link from "next/link";
import { IconType } from "react-icons";
import { FaClipboardList, FaThumbsUp, FaUserFriends, FaUsers } from "react-icons/fa";

type TStat = {
  label: string;
  value: number;
  icon: IconType;
  href?: string;
  tone: string; // icon chip colours
};

const StatCard = ({ label, value, icon: Icon, href, tone }: TStat) => {
  const body = (
    <>
      <span className={`grid size-12 place-items-center rounded-2xl text-xl ${tone}`}>
        <Icon />
      </span>
      <p className="mt-5 text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
      <p className="mt-1 font-display text-4xl font-semibold text-common-900 dark:text-common-50">
        {value}
      </p>
    </>
  );
  const cls = "leaf-card leaf-card-hover block p-6 transition-transform duration-300 hover:-translate-y-1";
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
};

const Page = async () => {
  const userData = await getMyPosts();

  let totalUpvotes = 0;
  if (Array.isArray(userData?.myPosts) && userData?.myPosts?.length !== 0) {
    userData?.myPosts?.forEach((post) => {
      totalUpvotes += (post as TPost)?.upvote || 0;
    });
  }

  const stats: TStat[] = [
    {
      label: "Posts shared",
      value: userData?.myPosts?.length || 0,
      icon: FaClipboardList,
      href: "/user/dashboard/posts",
      tone: "bg-common-100 text-common-700 dark:bg-common-900/60 dark:text-common-300",
    },
    {
      label: "Following",
      value: userData?.following?.length || 0,
      icon: FaUserFriends,
      href: "/user/dashboard/followings",
      tone: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
    },
    {
      label: "Followers",
      value: userData?.followers?.length || 0,
      icon: FaUsers,
      href: "/user/dashboard/followers",
      tone: "bg-leaf-300/40 text-common-800 dark:bg-leaf-500/20 dark:text-leaf-300",
    },
    {
      label: "Total upvotes",
      value: totalUpvotes,
      icon: FaThumbsUp,
      tone: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    },
  ];

  return (
    <section aria-labelledby="snapshot-title">
      <h2 id="snapshot-title" className="mb-6 text-2xl font-semibold text-common-900 dark:text-common-50">
        Performance snapshot
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
};

export default Page;
