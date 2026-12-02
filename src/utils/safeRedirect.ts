// Returns a redirect target that stays inside this website.
// `?redirect=` comes from the URL, so anyone can put any value there
// (e.g. https://evil.example.com). Only same-site paths like "/profile"
// are allowed; everything else falls back to the home page.
export const getSafeRedirect = (redirect: string | null | undefined) => {
  if (!redirect) return "/";
  // must be a path on this site: starts with "/" but not "//" or "/\"
  if (!redirect.startsWith("/") || /^\/[\\/]/.test(redirect)) return "/";
  return redirect;
};
