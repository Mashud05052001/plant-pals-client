import DashboardLink from "@/src/components/shared/DashboardLink";
import DashboardShell from "@/src/components/shared/DashboardShell";
import { ReactNode } from "react";
import {
  LuCreditCard,
  LuFileText,
  LuLayoutDashboard,
  LuTags,
  LuUsers,
} from "react-icons/lu";

type TProps = { children: ReactNode };

const Layout = ({ children }: TProps) => {
  return (
    <DashboardShell
      eyebrow="🛠️ Admin"
      title="Admin dashboard"
      description="Manage categories, members, posts and payments."
      tabs={
        <>
          <DashboardLink href={"/admin/dashboard"}>
            <LuLayoutDashboard className="size-4" /> Overview
          </DashboardLink>
          <DashboardLink href={"/admin/dashboard/manage-category"}>
            <LuTags className="size-4" /> Categories
          </DashboardLink>
          <DashboardLink href={"/admin/dashboard/manage-users"}>
            <LuUsers className="size-4" /> Users
          </DashboardLink>
          <DashboardLink href={"/admin/dashboard/manage-posts"}>
            <LuFileText className="size-4" /> Posts
          </DashboardLink>
          <DashboardLink href={"/admin/dashboard/payments"}>
            <LuCreditCard className="size-4" /> Payments
          </DashboardLink>
        </>
      }
    >
      {children}
    </DashboardShell>
  );
};

export default Layout;
