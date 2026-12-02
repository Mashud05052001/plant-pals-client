import Link from "next/link";
import { LuImage, LuSprout, LuUsers } from "react-icons/lu";
import Streamed from "../../shared/Streamed";
import {
  HeroCategoryCount,
  HeroGreeting,
  HeroPostCount,
  HeroPrimaryAction,
} from "./FeedSections";

type TProps = {
  // false inside loading.tsx: show placeholders for the data-driven bits
  live?: boolean;
};

const CountSkeleton = () => <span className="skeleton mt-1 inline-block h-8 w-12 align-middle" />;

// Leaf shape reused in the illustration
const Leaf = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="currentColor">
    <path d="M90 10C45 10 12 38 10 90c28-4 52-20 66-45 8-15 12-26 14-35zM20 82c16-24 37-42 62-58C59 43 40 62 26 86z" />
  </svg>
);

export default function HomeHero({ live = true }: TProps) {
  return (
    <section className="relative overflow-hidden rounded-4xl border border-common-100 bg-gradient-to-br from-common-50 via-white to-cream-100 px-6 py-10 shadow-leaf sm:px-10 sm:py-14 lg:px-14 dark:border-gray-800 dark:from-common-950/70 dark:via-gray-900 dark:to-gray-950">
      {/* soft glow blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-common-200/50 blur-3xl dark:bg-common-800/30" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-leaf-300/40 blur-3xl dark:bg-blue-900/30" />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Text */}
        <div className="animate-fade-up">
          <span className="eyebrow">
            <LuSprout className="size-3.5" />
            <Streamed live={live} fallback={<span className="skeleton inline-block h-3 w-40 bg-common-200/80" />}>
              <HeroGreeting />
            </Streamed>
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] text-common-900 sm:text-5xl lg:text-6xl dark:text-common-50">
            Grow together,
            <br />
            <span className="text-gradient-leaf italic">one leaf at a time.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-300">
            Share your garden wins, swap care tips and discover new green friends.
            From tiny succulents to backyard veggie beds — every plant has a story.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Streamed live={live} fallback={<span className="skeleton inline-block h-11 w-48 rounded-full" />}>
              <HeroPrimaryAction />
            </Streamed>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-common-200 bg-white/80 px-6 py-3 text-sm font-semibold text-common-800 transition hover:-translate-y-0.5 hover:border-common-300 hover:bg-white dark:border-gray-700 dark:bg-gray-800/60 dark:text-common-200 dark:hover:bg-gray-800"
            >
              <LuImage className="size-4" />
              Explore gallery
            </Link>
          </div>

          {/* stats */}
          <dl className="mt-10 grid max-w-md grid-cols-2 gap-4">
            <div className="rounded-2xl border border-common-100 bg-white/70 px-4 py-3 dark:border-gray-800 dark:bg-gray-900/60">
              <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">Garden stories</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-common-800 dark:text-common-200">
                <Streamed live={live} fallback={<CountSkeleton />}>
                  <HeroPostCount />
                </Streamed>
              </dd>
            </div>
            <div className="rounded-2xl border border-common-100 bg-white/70 px-4 py-3 dark:border-gray-800 dark:bg-gray-900/60">
              <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">Topics to explore</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-common-800 dark:text-common-200">
                <Streamed live={live} fallback={<CountSkeleton />}>
                  <HeroCategoryCount />
                </Streamed>
              </dd>
            </div>
          </dl>
        </div>

        {/* Illustration (pure CSS/SVG — no image downloads) */}
        <div aria-hidden="true" className="relative mx-auto hidden h-80 w-80 sm:block lg:h-96 lg:w-96">
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-common-100 to-common-200/70 dark:from-common-900/60 dark:to-common-800/40" />
          <div className="absolute inset-16 rounded-full border-2 border-dashed border-common-300/70 dark:border-common-700/60" />
          <Leaf className="absolute left-10 top-8 h-36 w-36 origin-bottom-left animate-sway text-common-500 drop-shadow-md dark:text-common-400" />
          <Leaf className="absolute bottom-12 right-8 h-32 w-32 -scale-x-100 origin-bottom-right animate-sway text-common-700 [animation-delay:-2s] dark:text-common-600" />
          <Leaf className="absolute bottom-20 left-16 h-20 w-20 rotate-12 animate-sway text-leaf-400 [animation-delay:-4s]" />

          {/* floating cards */}
          <div className="absolute -left-2 bottom-10 flex items-center gap-2 rounded-2xl border border-common-100 bg-white/90 px-3 py-2 shadow-leaf backdrop-blur dark:border-gray-700 dark:bg-gray-900/90">
            <span className="grid size-8 place-items-center rounded-full bg-common-100 text-common-700 dark:bg-common-900 dark:text-common-300">
              <LuUsers className="size-4" />
            </span>
            <span className="text-xs font-semibold text-common-900 dark:text-common-100">Friendly growers</span>
          </div>
          <div className="absolute right-0 top-12 flex items-center gap-2 rounded-2xl border border-common-100 bg-white/90 px-3 py-2 shadow-leaf backdrop-blur dark:border-gray-700 dark:bg-gray-900/90">
            <span className="text-lg">🪴</span>
            <span className="text-xs font-semibold text-common-900 dark:text-common-100">Care tips daily</span>
          </div>
        </div>
      </div>
    </section>
  );
}
