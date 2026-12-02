// "use client";

// import { useUserProvider } from "@/src/context/user.provider";
// import { useFollowUser } from "@/src/hooks/user.mutate.hook";
// import { TUser } from "@/src/types";

// type TProps = {
//   loginUserData: TUser | null;
//   profileUserId : string;
// };
// const RandomPersonProfileFollow = ({ loginUserData,profileUserId }: TProps) => {
//     const { mutate: handleFollowingUser, isLoading: isFollowingLoading } =
//     useFollowUser();
//   const { user } = useUserProvider();
//   const currentLoginUserEmail = user?.email;
//   return (
//     <div>
//       <h1 className="text-2xl"> Follow </h1>
//     </div>
//   );
// };

// export default RandomPersonProfileFollow;

"use client";

import { useUserProvider } from "@/src/context/user.provider";
import { useFollowUser } from "@/src/hooks/user.mutate.hook";
import { TUser } from "@/src/types";
import { Button } from "@nextui-org/react";
import { useEffect, useState } from "react";

type TProps = {
  loginUserData: TUser | null;
  profileUserId: string;
  profileUserName: string;
};

const RandomPersonProfileFollow = ({
  loginUserData,
  profileUserId,
  profileUserName,
}: TProps) => {
  const { mutate: handleFollowingUser, isLoading: isFollowingLoading } =
    useFollowUser();
  const { user } = useUserProvider();
  const currentLoginUserEmail = user?.email;
  const [isFollowing, setIsFollowing] = useState<boolean>(false);

  const isPostUserFollowing =
    currentLoginUserEmail &&
    (loginUserData?.following as string[])?.includes(profileUserId);

  useEffect(() => {
    if (
      loginUserData &&
      (loginUserData?.following as string[])?.includes(profileUserId)
    ) {
      setIsFollowing(true);
    } else {
      setIsFollowing(false);
    }
  }, [loginUserData, profileUserId]);

  const handleFollow = (value: "add" | "remove") => {
    const confirm = window.confirm(
      value === "add"
        ? `Follow ${profileUserName}?`
        : `Unfollow ${profileUserName}?`
    );
    if (confirm) {
      handleFollowingUser(profileUserId);
    }
  };

  return (
    <div>
      {isPostUserFollowing ? (
        // shows "Following"; on hover/focus it turns into "Unfollow"
        <Button
          size="sm"
          radius="full"
          aria-label={`Unfollow ${profileUserName}`}
          className="group h-8 min-w-28 border border-common-200 bg-white px-4 text-xs font-semibold text-common-800 hover:border-red-200 hover:bg-red-50 hover:text-red-600 data-[focus-visible=true]:border-red-200 dark:border-gray-700 dark:bg-gray-800 dark:text-common-200 dark:hover:bg-red-950/40 dark:hover:text-red-300"
          isLoading={isFollowingLoading}
          onClick={() => handleFollow("remove")}
        >
          <span className="group-hover:hidden group-data-[focus-visible=true]:hidden">
            ✓ Following
          </span>
          <span className="hidden group-hover:inline group-data-[focus-visible=true]:inline">
            Unfollow
          </span>
        </Button>
      ) : (
        <Button
          size="sm"
          radius="full"
          aria-label={`Follow ${profileUserName}`}
          className="h-8 min-w-28 bg-common-600 px-4 text-xs font-semibold text-white shadow-md shadow-common-600/20 hover:bg-common-700 dark:bg-common-500 dark:text-common-950"
          isLoading={isFollowingLoading}
          onClick={() => handleFollow("add")}
        >
          + Follow
        </Button>
      )}
    </div>
  );
};

export default RandomPersonProfileFollow;
