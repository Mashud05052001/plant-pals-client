import BrandLogo from "@/src/components/shared/BrandLogo";
import { ReactNode } from "react";

type TProps = {
  children: ReactNode;
};

const Leaf = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="currentColor">
    <path d="M90 10C45 10 12 38 10 90c28-4 52-20 66-45 8-15 12-26 14-35zM20 82c16-24 37-42 62-58C59 43 40 62 26 86z" />
  </svg>
);

// Split screen: botanical panel on the left (large screens), form on the right
export default function Layout({ children }: TProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Decorative panel */}
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-common-700 via-common-800 to-common-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden="true" className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-common-500/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-leaf-400/20 blur-3xl" />
        <Leaf className="absolute -right-12 bottom-10 h-80 w-80 animate-sway text-common-600/50" />
        <Leaf className="absolute right-40 top-24 h-24 w-24 -rotate-12 animate-sway text-leaf-400/40 [animation-delay:-3s]" />

        <div className="relative inline-flex w-fit rounded-2xl bg-white/95 px-4 py-2 shadow-lg">
          <BrandLogo size="sm" />
        </div>

        <div className="relative max-w-md">
          <p className="font-display text-4xl font-semibold leading-tight">
            “To plant a garden is to believe in tomorrow.”
          </p>
          <p className="mt-4 text-common-100/80">— Audrey Hepburn</p>
          <ul className="mt-10 space-y-3 text-sm text-common-50/90">
            <li className="flex items-center gap-3"><span className="text-lg">🌿</span> Share your plant journey with photos</li>
            <li className="flex items-center gap-3"><span className="text-lg">💬</span> Get care advice from experienced growers</li>
            <li className="flex items-center gap-3"><span className="text-lg">🏅</span> Get verified and unlock premium guides</li>
          </ul>
        </div>

        <p className="relative text-xs text-common-100/60">© Plant Pals community</p>
      </aside>

      {/* Form side */}
      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
