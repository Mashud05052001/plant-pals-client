import noProfileImage from "@/src/assets/no-profile.jpg";
import verified from "@/src/assets/verified.png";
import envConfig from "@/src/config/envConfig";
import { TPost, TUser } from "@/src/types";
import Image from "next/image";
import { FaEdit } from "react-icons/fa";
import { LuBadgeCheck, LuKeyRound, LuPencil } from "react-icons/lu";
import ChangePasswordModel from "../../modal/profile/ChangePasswordModal";
import EditProfileModel from "../../modal/profile/EditProfileModal";
import EditProfilePictureModel from "../../modal/profile/EditProfilePictureModal";
import FollowersFollowingModal from "../../modal/profile/FollowersFollowingModal";
import VerifiedMeModal from "../../modal/profile/VerifiedMeModal";
import LoginConfirmationModal from "../../modal/singleModal/LoginConfirmationModal";
import RandomPersonProfileFollow from "./RandomPersonProfileFollow";

type TProps = {
  userData: TUser;
  // Those properties is user for showing other persons profile
  isMyInformation?: boolean;
  loginUserData?: TUser | null;
};

// pill-styled trigger used inside modal triggers (must not be a <button>,
// the modal wrapper already acts as the button)
const pill =
  "inline-flex items-center gap-1.5 rounded-full border border-common-200 bg-white px-4 py-2 text-sm font-semibold text-common-800 transition hover:border-common-300 hover:bg-common-50 dark:border-gray-700 dark:bg-gray-800 dark:text-common-200 dark:hover:bg-gray-700";

const Stat = ({ value, label }: { value: number; label: string }) => (
  <span className="flex flex-col items-center rounded-2xl bg-common-50 px-4 py-2 dark:bg-gray-800/70">
    <span className="font-display text-xl font-semibold text-common-900 dark:text-common-50">
      {value}
    </span>
    <span className="text-xs text-gray-500 dark:text-gray-400">{label}</span>
  </span>
);

const ProfileHeader = ({
  userData,
  isMyInformation = true,
  loginUserData,
}: TProps) => {
  const profilePicture =
    userData?.profilePicture || envConfig?.noProfilePic || noProfileImage;
  let totalUpvoteofUser = 0;
  if (Array.isArray(userData?.myPosts) && userData?.myPosts?.length !== 0) {
    (userData?.myPosts as TPost[]).forEach((post) => {
      totalUpvoteofUser += (post as TPost)?.upvote || 0;
    });
  }
  const followers = userData?.followers?.length ?? 0;
  const following = userData?.following?.length ?? 0;

  return (
    <section className="leaf-card overflow-hidden">
      {/* cover */}
      <div className="relative h-28 overflow-hidden bg-gradient-to-br from-common-500 via-common-600 to-common-800 sm:h-36">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute -right-6 -top-6 h-48 w-48 text-white/10"
          fill="currentColor"
        >
          <path d="M90 10C45 10 12 38 10 90c28-4 52-20 66-45 8-15 12-26 14-35zM20 82c16-24 37-42 62-58C59 43 40 62 26 86z" />
        </svg>
        <div aria-hidden="true" className="absolute -bottom-10 left-1/3 h-32 w-32 rounded-full bg-leaf-300/30 blur-2xl" />
      </div>

      <div className="px-5 pb-6 sm:px-8">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-end">
          {/* avatar */}
          <div className="relative -mt-14 size-28 shrink-0 rounded-full bg-white p-1 shadow-leaf ring-4 ring-white sm:-mt-16 sm:size-32 dark:bg-gray-900 dark:ring-gray-900">
            <Image
              src={profilePicture}
              fill
              sizes="128px"
              className="rounded-full object-cover object-center"
              alt={`${userData?.name}'s profile picture`}
            />
            {isMyInformation && (
              <div className="absolute bottom-1 right-1 rounded-full bg-white p-1.5 shadow-md dark:bg-gray-800">
                <EditProfilePictureModel
                  userID={userData?._id}
                  currentImage={userData?.profilePicture}
                >
                  <FaEdit
                    aria-label="Change profile picture"
                    className="size-5 cursor-pointer text-common-600 transition-colors hover:text-common-500"
                  />
                </EditProfilePictureModel>
              </div>
            )}
          </div>

          {/* name + actions */}
          <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <h1 className="text-2xl font-semibold text-common-900 sm:text-3xl dark:text-common-50">
                  {userData?.name}
                </h1>
                {userData?.isVerified && (
                  <Image src={verified} alt="Verified member" title="Verified member" height={24} width={24} />
                )}
                {userData?.role === "ADMIN" && (
                  <span className="rounded-full bg-common-100 px-2.5 py-0.5 text-xs font-semibold text-common-700 dark:bg-common-900/60 dark:text-common-300">
                    Admin
                  </span>
                )}
              </div>
              {/* email is private: the server only sends it for your own profile */}
              {userData?.email && (
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{userData?.email}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {isMyInformation ? (
                <>
                  {!userData?.isVerified && (
                    <VerifiedMeModal totalUpvoteofUser={totalUpvoteofUser}>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800 transition hover:bg-amber-200 dark:bg-amber-900/40 dark:text-amber-200">
                        <LuBadgeCheck className="size-4" /> Get verified
                      </span>
                    </VerifiedMeModal>
                  )}
                  <EditProfileModel userData={userData}>
                    <span className={pill}>
                      <LuPencil className="size-4" /> Edit profile
                    </span>
                  </EditProfileModel>
                  <ChangePasswordModel hasPassword={userData?.hasPassword !== false}>
                    <span className={pill}>
                      <LuKeyRound className="size-4" />{" "}
                      {userData?.hasPassword === false ? "Set password" : "Change password"}
                    </span>
                  </ChangePasswordModel>
                </>
              ) : loginUserData ? (
                <RandomPersonProfileFollow
                  profileUserId={userData?._id}
                  loginUserData={loginUserData as TUser}
                  profileUserName={userData?.name}
                />
              ) : (
                <LoginConfirmationModal redirect={`/users/${userData?._id}`}>
                  <span className="inline-flex h-8 items-center rounded-full bg-common-600 px-4 text-xs font-semibold text-white shadow-md shadow-common-600/20 dark:bg-common-500 dark:text-common-950">
                    + Follow
                  </span>
                </LoginConfirmationModal>
              )}
            </div>
          </div>
        </div>

        {userData?.bio && (
          <p className="mt-5 whitespace-pre-wrap text-center text-sm leading-relaxed text-gray-600 sm:text-left dark:text-gray-300">
            {userData?.bio}
          </p>
        )}

        {/* stats */}
        <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
          <Stat value={userData?.myPosts?.length ?? 0} label="Posts" />
          {isMyInformation ? (
            <>
              <FollowersFollowingModal title="Followers" users={userData?.followers as TUser[]}>
                <Stat value={followers} label="Followers" />
              </FollowersFollowingModal>
              <FollowersFollowingModal title="Following" users={userData?.following as TUser[]}>
                <Stat value={following} label="Following" />
              </FollowersFollowingModal>
            </>
          ) : (
            <>
              <Stat value={followers} label="Followers" />
              <Stat value={following} label="Following" />
            </>
          )}
          <Stat value={totalUpvoteofUser} label="Upvotes" />
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
