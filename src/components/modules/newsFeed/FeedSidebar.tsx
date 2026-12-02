import Link from "next/link";
import { LuDroplets, LuLeaf, LuSun } from "react-icons/lu";
import { RiVipCrown2Line } from "react-icons/ri";

const tips = [
  { icon: LuDroplets, title: "Water deeply, not often", text: "Most houseplants prefer a thorough soak once the top 2–3 cm of soil is dry." },
  { icon: LuSun, title: "Rotate for even growth", text: "Turn your pots a quarter turn every week so every side gets its share of light." },
  { icon: LuLeaf, title: "Wipe dusty leaves", text: "Clean leaves breathe and photosynthesise better — a damp cloth works wonders." },
  { icon: LuDroplets, title: "Check the drainage", text: "Soggy roots are the #1 plant killer. Make sure every pot has a drainage hole." },
  { icon: LuSun, title: "Know your light", text: "Bright indirect light suits most tropicals; succulents love a sunny window." },
  { icon: LuLeaf, title: "Feed in the growing season", text: "Use a diluted fertiliser in spring and summer, and let plants rest in winter." },
];

type TProps = {
  isLoggedIn: boolean;
  isVerified: boolean;
};

export default function FeedSidebar({ isLoggedIn, isVerified }: TProps) {
  // same tip for everyone on a given day
  const tip = tips[Math.floor(Date.now() / 86_400_000) % tips.length];
  const TipIcon = tip.icon;

  return (
    <aside className="space-y-6 lg:sticky lg:top-24">
      <div className="leaf-card p-6">
        <span className="eyebrow">Tip of the day</span>
        <div className="mt-4 flex gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-common-100 text-common-700 dark:bg-common-900/60 dark:text-common-300">
            <TipIcon className="size-5" />
          </span>
          <div>
            <h3 className="font-semibold text-common-900 dark:text-common-100">{tip.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{tip.text}</p>
          </div>
        </div>
      </div>

      {!isVerified && (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-common-700 to-common-900 p-6 text-white shadow-leaf-lg">
          <div aria-hidden="true" className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-leaf-400/20 blur-2xl" />
          <RiVipCrown2Line className="size-7 text-amber-300" />
          <h3 className="mt-3 font-display text-xl font-semibold">Unlock premium stories</h3>
          <p className="mt-2 text-sm leading-relaxed text-common-100/90">
            Get verified to read premium care guides and show the badge on your profile.
          </p>
          <Link
            href={isLoggedIn ? "/profile" : "/login?redirect=/profile"}
            className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-common-800 transition hover:bg-common-50"
          >
            {isLoggedIn ? "Get verified" : "Log in to get verified"}
          </Link>
        </div>
      )}
    </aside>
  );
}
