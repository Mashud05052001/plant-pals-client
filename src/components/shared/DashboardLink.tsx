"use client";
import { TChildrenProps } from "@/src/types";
import Link from "next/link";
import { usePathname } from "next/navigation";

type TProps = {
  href: string;
} & TChildrenProps;

// Pill-shaped tab used in the user/admin dashboard navigation
const DashboardLink = ({ children, href, className }: TProps) => {
  const pathname = usePathname();

  const isActive = href === pathname;

  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
        isActive
          ? "active bg-common-600 text-white shadow-md shadow-common-600/20 dark:bg-common-500 dark:text-common-950"
          : "text-gray-600 hover:bg-common-50 hover:text-common-800 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-common-200"
      } ${className || ""}`}
      href={href}
    >
      {children}
    </Link>
  );
};

export default DashboardLink;
