import envConfig from "../config/envConfig";

/*
  Shared bits for "Continue with Google / GitHub".
  The two route handlers in app/api/auth/oauth/[provider] do the redirects;
  the API server holds the client secrets and checks the provider's code.
*/
export const OAUTH_PROVIDERS = ["google", "github"] as const;
export type TOAuthProvider = (typeof OAUTH_PROVIDERS)[number];
export type TOAuthProviders = Record<TOAuthProvider, boolean>;

export const OAUTH_STATE_COOKIE = "oauth_state";
export const OAUTH_COOKIE_PATH = "/api/auth/oauth";

export const isOAuthProvider = (value: string): value is TOAuthProvider =>
  (OAUTH_PROVIDERS as readonly string[]).includes(value);

export const oauthCallbackUri = (origin: string, provider: TOAuthProvider) =>
  `${origin}/api/auth/oauth/${provider}/callback`;

// Which buttons to show. Cached for 5 minutes; if the API can't be reached
// the buttons are simply hidden and email login still works.
export const getOAuthProviders = async (): Promise<TOAuthProviders> => {
  try {
    const res = await fetch(`${envConfig.baseAPI}/auth/oauth/providers`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    const json = await res.json();
    return {
      google: json?.data?.google === true,
      github: json?.data?.github === true,
    };
  } catch {
    return { google: false, github: false };
  }
};
