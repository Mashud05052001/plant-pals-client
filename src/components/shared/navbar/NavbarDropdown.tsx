"use client";
import envConfig from "@/src/config/envConfig";
import { useUserProvider } from "@/src/context/user.provider";
import { logoutUser } from "@/src/services/auth.mutate.service";
import { protectedRoutes } from "@/src/utils/protectedRoutes";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger,
} from "@nextui-org/dropdown";
import { Avatar } from "@nextui-org/react";
import { usePathname, useRouter } from "next/navigation";
import { LuLayoutDashboard, LuLogOut, LuUserCircle2 } from "react-icons/lu";

const NavbarDropdown = ({ profilePic }: { profilePic: string | undefined }) => {
  const { user, setIsLoading } = useUserProvider();
  const router = useRouter();
  const dashboardLink =
    user?.role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard";
  const pathname = usePathname();

  const handleLogout = () => {
    if (protectedRoutes.some((route) => pathname.match(route)))
      router.push("/");
    logoutUser();
    setIsLoading(true);
  };

  return (
    <Dropdown
      placement="bottom-end"
      classNames={{ content: "min-w-[240px] rounded-2xl p-1.5" }}
    >
      <DropdownTrigger>
        <Avatar
          isBordered
          as="button"
          color="success"
          size="sm"
          className="transition-transform hover:scale-105"
          src={profilePic || envConfig?.noProfilePic}
          aria-label="Open account menu"
        />
      </DropdownTrigger>
      <DropdownMenu aria-label="Profile Actions" variant="flat" color="success">
        <DropdownSection showDivider>
          <DropdownItem
            key="profile-info"
            isReadOnly
            className="h-14 cursor-default gap-2 opacity-100"
            textValue={`Signed in as ${user?.email}`}
          >
            <p className="text-xs text-gray-500 dark:text-gray-400">Signed in as</p>
            <p className="truncate font-semibold text-common-800 dark:text-common-200">
              {user?.name || user?.email}
            </p>
            {user?.name && (
              <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                {user?.email}
              </p>
            )}
          </DropdownItem>
        </DropdownSection>
        <DropdownSection showDivider>
          <DropdownItem
            key="my-profile"
            href="/profile"
            startContent={<LuUserCircle2 className="size-4" />}
          >
            My Profile
          </DropdownItem>
          <DropdownItem
            key="dashboard"
            href={dashboardLink}
            startContent={<LuLayoutDashboard className="size-4" />}
          >
            Dashboard
          </DropdownItem>
        </DropdownSection>
        <DropdownSection>
          <DropdownItem
            key="logout"
            color="danger"
            className="text-danger"
            startContent={<LuLogOut className="size-4" />}
            onPress={handleLogout}
          >
            Log Out
          </DropdownItem>
        </DropdownSection>
      </DropdownMenu>
    </Dropdown>
  );
};

export default NavbarDropdown;
