import envConfig from "@/src/config/envConfig";
import {
  OAUTH_COOKIE_PATH,
  OAUTH_STATE_COOKIE,
  isOAuthProvider,
  oauthCallbackUri,
} from "@/src/utils/oauth";
import { getSafeRedirect } from "@/src/utils/safeRedirect";
import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/*
  Step 1 of "Continue with Google / GitHub":
  GET /api/auth/oauth/google?redirect=/profile
  -> remembers a random `state` + where to go afterwards (short-lived cookie)
  -> sends the browser to the provider's consent page.
*/
export async function GET(
  request: NextRequest,
  { params }: { params: { provider: string } }
) {
  const origin = request.nextUrl.origin;
  const redirectTo = getSafeRedirect(
    request.nextUrl.searchParams.get("redirect")
  );

  const fail = (message: string) => {
    const url = new URL("/login", origin);
    if (redirectTo !== "/") url.searchParams.set("redirect", redirectTo);
    url.searchParams.set("oauthError", message.slice(0, 200));
    return NextResponse.redirect(url);
  };

  const { provider } = params;
  if (!isOAuthProvider(provider)) return fail("Unknown login provider.");

  // random value checked on the way back (stops forged login callbacks)
  const state = randomBytes(24).toString("hex");
  const redirectUri = oauthCallbackUri(origin, provider);

  let consentUrl: string | undefined;
  try {
    const query = new URLSearchParams({ redirectUri, state });
    const res = await fetch(
      `${envConfig.baseAPI}/auth/oauth/${provider}/url?${query}`,
      { cache: "no-store", signal: AbortSignal.timeout(10000) }
    );
    const json = await res.json();
    if (!res.ok || !json?.data?.url) {
      return fail(json?.message || "Login is not available right now.");
    }
    consentUrl = json.data.url;
  } catch {
    return fail("Couldn't reach the server. Please try again.");
  }

  const response = NextResponse.redirect(consentUrl as string);
  response.cookies.set(
    OAUTH_STATE_COOKIE,
    JSON.stringify({ state, provider, redirectTo }),
    {
      httpOnly: true,
      sameSite: "lax", // must survive the redirect back from the provider
      secure: origin.startsWith("https://"),
      path: OAUTH_COOKIE_PATH,
      maxAge: 10 * 60, // 10 minutes to finish logging in
    }
  );
  return response;
}
