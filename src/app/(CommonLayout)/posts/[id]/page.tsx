"use server";
import PostGallery from "@/src/components/modules/SignlePost/PostGallery";
import SinglePostAction from "@/src/components/modules/SignlePost/SinglePostAction";
import SinglePostComments from "@/src/components/modules/SignlePost/SinglePostComments";
import SinglePostHeader from "@/src/components/modules/SignlePost/SinglePostHeader";
import { getSinglePost } from "@/src/services/post.fetch.service";
import { getMyInfos } from "@/src/services/user.fetch.service";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RiVipCrown2Line } from "react-icons/ri";

type TProps = {
  params: { id: string };
};

export default async function Page({ params }: TProps) {
  const loginUserData = await getMyInfos();
  // the server refuses premium posts to visitors who are not verified
  const { post, premiumLocked } = await getSinglePost(params?.id);

  if (!post && !premiumLocked) notFound();

  if (premiumLocked || !post) {
    return (
      <div className="leaf-card relative mx-auto max-w-xl overflow-hidden px-8 py-14 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-200/40 blur-2xl dark:bg-amber-900/20" />
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300">
          <RiVipCrown2Line className="size-8" />
        </span>
        <h1 className="mt-5 text-3xl font-semibold text-common-900 dark:text-common-50">
          This is a premium post
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          Premium stories are for verified members. Get verified from your profile to read
          this post and all other premium guides.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={loginUserData ? "/profile" : `/login?redirect=/posts/${params?.id}`}
            className="inline-flex rounded-full bg-common-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-common-600/20 transition hover:bg-common-700 dark:bg-common-500 dark:text-common-950"
          >
            {loginUserData ? "Get verified" : "Log in to continue"}
          </Link>
          <Link
            href="/"
            className="inline-flex rounded-full border border-common-200 bg-white px-6 py-2.5 text-sm font-semibold text-common-800 transition hover:bg-common-50 dark:border-gray-700 dark:bg-gray-800 dark:text-common-200"
          >
            Back to news feed
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="leaf-card relative mx-auto max-w-2xl p-4 sm:p-6">
        <SinglePostHeader post={post} loginUserData={loginUserData} />
        <PostGallery images={post?.images} />
        <SinglePostAction post={post} loginUserData={loginUserData} />
        <SinglePostComments postId={post?._id} />
      </div>
    </div>
  );
}
