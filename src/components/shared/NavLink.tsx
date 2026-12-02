"use client";
import { TChildrenProps } from "@/src/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEventHandler } from "react";

type TProps = {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement> | undefined;
} & TChildrenProps;

const NavLink = ({ children, href, className, onClick }: TProps) => {
  const pathname = usePathname();

  const isActive = href === "/" ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      className={`font-medium transition-colors duration-200 ${
        isActive
          ? "active text-common-700 dark:text-common-300"
          : "text-gray-600 hover:text-common-700 dark:text-gray-300 dark:hover:text-common-300"
      } ${className || ""}`}
      href={href}
      onClick={onClick}
    >
      {children}
    </Link>
  );
};

export default NavLink;
