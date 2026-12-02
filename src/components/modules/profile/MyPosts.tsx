"use client";
import { TPost } from "@/src/types";
import EmptyState from "../../shared/EmptyState";
import PostGallery from "../SignlePost/PostGallery";
import ProfilePostAction from "../SignlePost/ProfilePostAction";
import ProfilePostHeader from "../SignlePost/ProfilePostHeader";

type TProps = {
  posts: TPost[];
};

const MyPosts = ({ posts }: TProps) => {
  return (
    <div>
      {posts?.length > 0 ? (
        <div className="grid mt-2 grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <div key={post?._id}>
              <div className="leaf-card leaf-card-hover relative mx-auto mb-6 max-w-xl p-4 sm:p-6">
                {/* User Info */}
                <ProfilePostHeader post={post} type={"myPosts"} />
                {/* Post Images */}
                <PostGallery images={post.images} />
                {/* Post Actions */}

                <ProfilePostAction
                  postId={post?._id}
                  comments={post?.comments as string[]}
                  downvote={post?.downvote}
                  upvote={post?.upvote}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          emoji="🌱"
          title={"You haven't shared any posts yet"}
          message="Open the “Create New Post” tab to share your first plant story with the community."
        />
      )}
    </div>
  );
};

export default MyPosts;
