"use client";
import { ThemeSwitch } from "@/src/components/theme-switch";
import { siteConfig } from "@/src/config/site";
import { useUserProvider } from "@/src/context/user.provider";
import { TUser } from "@/src/types";
import {
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuToggle,
  Navbar as NextUINavbar,
} from "@nextui-org/navbar";
import Link from "next/link";
import { useState } from "react";
import { LuLogIn } from "react-icons/lu";
import { RiVipCrown2Line } from "react-icons/ri";
import BrandLogo from "../BrandLogo";
import NavLink from "../NavLink";
import NavbarDropdown from "./NavbarDropdown";

// pill style for desktop links; `.active` is added by NavLink
const pillLink =
  "rounded-full px-4 py-2 text-sm hover:bg-common-50 dark:hover:bg-gray-800 [&.active]:bg-common-100 [&.active]:font-semibold dark:[&.active]:bg-common-900/60";

const mobileLink =
  "flex items-center gap-2 rounded-xl px-4 py-3 text-base hover:bg-common-50 dark:hover:bg-gray-800 [&.active]:bg-common-100 [&.active]:font-semibold dark:[&.active]:bg-common-900/60";

export const Navbar = ({ userInfo }: { userInfo: TUser | null }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useUserProvider();

  const accountArea = user?.role ? (
    <NavbarDropdown profilePic={userInfo?.profilePicture} />
  ) : (
    <Link
      href={"/login"}
      className="inline-flex items-center gap-2 rounded-full bg-common-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-common-600/20 transition hover:bg-common-700 dark:bg-common-500 dark:text-common-950 dark:hover:bg-common-400"
    >
      <LuLogIn className="size-4" />
      <span className="hidden sm:inline">Login</span>
    </Link>
  );

  const userVerified = userInfo?.isVerified || false;
  const navItems = siteConfig?.navItems;
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <NextUINavbar
      maxWidth="xl"
      shouldHideOnScroll
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      classNames={{
        base: "border-b border-common-100/70 bg-white/70 backdrop-blur-xl dark:border-gray-800/80 dark:bg-gray-950/70",
        wrapper: "px-4 sm:px-6",
      }}
    >
      {/* Brand */}
      <NavbarContent justify="start" className="gap-6">
        <NavbarBrand as="li" className="max-w-fit">
          <BrandLogo onClick={closeMenu} />
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop links */}
      <NavbarContent justify="center" className="hidden gap-1 md:flex">
        {navItems.map((item) => (
          <NavbarItem key={item.href}>
            <NavLink href={item.href} className={pillLink}>
              {item.label}
            </NavLink>
          </NavbarItem>
        ))}
        {userVerified && (
          <NavbarItem>
            <NavLink
              href="/premium-news-feed"
              className={`${pillLink} inline-flex items-center gap-1.5`}
            >
              <RiVipCrown2Line className="size-4 text-amber-500" />
              Premium
            </NavLink>
          </NavbarItem>
        )}
      </NavbarContent>

      {/* Right side */}
      <NavbarContent justify="end" className="gap-2 sm:gap-3">
        <NavbarItem className="flex items-center">
          <ThemeSwitch />
        </NavbarItem>
        <NavbarItem className="flex items-center">{accountArea}</NavbarItem>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden"
        />
      </NavbarContent>

      {/* Mobile menu */}
      <NavbarMenu className="bg-white/90 pt-6 backdrop-blur-xl dark:bg-gray-950/90">
        <div className="flex flex-col gap-1">
          {navItems?.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className={mobileLink}
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
          {userVerified && (
            <NavLink
              href={"/premium-news-feed"}
              className={mobileLink}
              onClick={closeMenu}
            >
              <RiVipCrown2Line className="size-5 text-amber-500" />
              Premium News
            </NavLink>
          )}
        </div>
        <p className="mt-auto pb-8 text-sm text-gray-500 dark:text-gray-400">
          🌱 Grow together with fellow plant lovers.
        </p>
      </NavbarMenu>
    </NextUINavbar>
  );
};
