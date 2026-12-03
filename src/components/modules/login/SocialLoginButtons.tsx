import type { TOAuthProviders } from "@/src/utils/oauth";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

type TProps = {
  providers: TOAuthProviders;
  redirect: string; // in-site page to return to after logging in
  action: "Log in" | "Sign up";
};

/*
  "Continue with Google / GitHub". Plain links (not client navigation): the
  route handler sends the browser on to the provider's consent page.
  Only providers that are set up on the server are shown.
*/
export default function SocialLoginButtons({ providers, redirect, action }: TProps) {
  if (!providers.google && !providers.github) return null;
  const query = redirect && redirect !== "/" ? `?redirect=${encodeURIComponent(redirect)}` : "";
  const button =
    "flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-common-100 bg-white text-sm font-semibold text-gray-700 shadow-sm transition hover:border-common-300 hover:bg-common-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-common-400 dark:border-gray-700 dark:bg-gray-800/70 dark:text-gray-100 dark:hover:bg-gray-800";

  return (
    <div>
      <div className={`grid gap-3 ${providers.google && providers.github ? "sm:grid-cols-2" : ""}`}>
        {providers.google && (
          <a href={`/api/auth/oauth/google${query}`} className={button}>
            <FcGoogle className="size-5" aria-hidden="true" />
            <span>
              {action} with Google
            </span>
          </a>
        )}
        {providers.github && (
          <a href={`/api/auth/oauth/github${query}`} className={button}>
            <FaGithub className="size-5 text-gray-900 dark:text-white" aria-hidden="true" />
            <span>
              {action} with GitHub
            </span>
          </a>
        )}
      </div>

      <div className="my-7 flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-gray-400">
        <span className="h-px flex-1 bg-common-100 dark:bg-gray-800" />
        or use your email
        <span className="h-px flex-1 bg-common-100 dark:bg-gray-800" />
      </div>
    </div>
  );
}
