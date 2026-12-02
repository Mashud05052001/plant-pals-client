import { siteConfig } from "@/src/config/site";
import Link from "next/link";
import BrandLogo from "./BrandLogo";

const communityLinks = [
  { label: "Join Plant Pals", href: "/register" },
  { label: "Login", href: "/login" },
  { label: "My Profile", href: "/profile" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-common-100 bg-gradient-to-b from-white/60 to-common-50/80 dark:border-gray-800 dark:from-gray-950 dark:to-common-950/40">
      {/* decorative leaf */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 text-common-200/60 dark:text-common-900/40"
        fill="currentColor"
      >
        <path d="M180 20C90 20 30 70 25 175c55-10 105-40 130-90 15-30 22-50 25-65zM40 160c30-45 70-80 120-110-45 35-80 72-108 118z" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <BrandLogo size="sm" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {siteConfig.description}
          </p>
        </div>

        <nav aria-label="Explore">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-common-800 dark:text-common-300">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-gray-600 transition-colors hover:text-common-700 dark:text-gray-400 dark:hover:text-common-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Community">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-common-800 dark:text-common-300">
            Community
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {communityLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-gray-600 transition-colors hover:text-common-700 dark:text-gray-400 dark:hover:text-common-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="relative border-t border-common-100/80 dark:border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-gray-500 sm:flex-row dark:text-gray-500">
          <p>© {year} Plant Pals. All rights reserved.</p>
          <p>Made with 🌿 for plant lovers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
