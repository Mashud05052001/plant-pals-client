import envConfig from "@/src/config/envConfig";
import {
  OAUTH_COOKIE_PATH,
  OAUTH_STATE_COOKIE,
  isOAuthProvider,
  oauthCallbackUri,
} from "@/src/utils/oauth";
import { getSafeRedirect } from "@/src/utils/safeRedirect";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type TSavedState = { state?: string; provider?: string; redirectTo?: string };

/*
  Step 2 of "Continue with Google / GitHub":
  the provider sends the browser back here with ?code=…&state=…
  -> check `state` against the cookie from step 1
  -> the API server swaps the code for Plant Pals tokens
  -> store the tokens like a normal login and go to the saved page.
*/
export async function GET(
  request: NextRequest,
  { params }: { params: { provider: string } }
) {
  const origin = request.nextUrl.origin;
  const query = request.nextUrl.searchParams;

  let saved: TSavedState = {};
  try {
    saved = JSON.parse(request.cookies.get(OAUTH_STATE_COOKIE)?.value || "{}");
  } catch {
    saved = {};
  }
  const redirectTo = getSafeRedirect(saved.redirectTo);

  // every exit removes the one-time state cookie
  const clearState = (response: NextResponse) => {
    response.cookies.set(OAUTH_STATE_COOKIE, "", {
      path: OAUTH_COOKIE_PATH,
      maxAge: 0,
    });
    return response;
  };
  const fail = (message: string) => {
    const url = new URL("/login", origin);
    if (redirectTo !== "/") url.searchParams.set("redirect", redirectTo);
    url.searchParams.set("oauthError", message.slice(0, 200));
    return clearState(NextResponse.redirect(url));
  };

  const { provider } = params;
  if (!isOAuthProvider(provider)) return fail("Unknown login provider.");

  // the user pressed "Cancel" on the consent page
  if (query.get("error")) {
    return fail("Login was cancelled.");
  }

  const code = query.get("code");
  const state = query.get("state");
  if (
    !code ||
    !state ||
    !saved.state ||
    saved.state !== state ||
    saved.provider !== provider
  ) {
    return fail("Your login session expired. Please try again.");
  }

  try {
    const res = await fetch(`${envConfig.baseAPI}/auth/oauth/${provider}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        redirectUri: oauthCallbackUri(origin, provider),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
    const json = await res.json();
    if (!res.ok || !json?.data?.accessToken) {
      return fail(json?.message || "Login failed. Please try again.");
    }

    // same cookies as the email/password login
    const response = NextResponse.redirect(new URL(redirectTo, origin));
    response.cookies.set("accessToken", json.data.accessToken, { path: "/" });
    response.cookies.set("refreshToken", json.data.refreshToken, { path: "/" });
    return clearState(response);
  } catch {
    return fail("Couldn't reach the server. Please try again.");
  }
}
