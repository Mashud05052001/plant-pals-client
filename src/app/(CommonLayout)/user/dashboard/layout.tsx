import DashboardLink from "@/src/components/shared/DashboardLink";
import DashboardShell from "@/src/components/shared/DashboardShell";
import { ReactNode } from "react";
import { LuFileText, LuLayoutDashboard, LuUserCheck, LuUsers } from "react-icons/lu";

type TProps = { children: ReactNode };

const Layout = ({ children }: TProps) => {
  return (
    <DashboardShell
      eyebrow="🌱 My garden"
      title="Your dashboard"
      description="Track your posts, followers and the people you follow."
      tabs={
        <>
          <DashboardLink href={"/user/dashboard"}>
            <LuLayoutDashboard className="size-4" /> Overview
          </DashboardLink>
          <DashboardLink href={"/user/dashboard/posts"}>
            <LuFileText className="size-4" /> My Posts
          </DashboardLink>
          <DashboardLink href={"/user/dashboard/followings"}>
            <LuUserCheck className="size-4" /> Followings
          </DashboardLink>
          <DashboardLink href={"/user/dashboard/followers"}>
            <LuUsers className="size-4" /> Followers
          </DashboardLink>
        </>
      }
    >
      {children}
    </DashboardShell>
  );
};

export default Layout;
