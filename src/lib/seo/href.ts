/**
 * Normalizes internal href values so links work consistently whether data modules
 * store `/en/...`, `/...`, or legacy `/en/blog/templix-ai-vs-*` paths, avoiding
 * double `/en/en/...` 404s and unnecessary 301/308 redirect hops.
 */
export function normalizeLocaleHref(href: string, locale = "en"): string {
  if (
    !href ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("#") ||
    href.startsWith("mailto:")
  ) {
    return href;
  }

  let normalized = href.startsWith("/") ? href : `/${href}`;
  if (normalized === "/en" || normalized.startsWith("/en/")) {
    normalized = normalized.replace(/^\/en(?=\/|$)/, `/${locale}`);
  } else if (normalized !== `/${locale}` && !normalized.startsWith(`/${locale}/`)) {
    normalized = `/${locale}${normalized}`;
  }

  // Legacy /blog/templix-ai-vs-* routes permanently redirect to /compare/templix-ai-vs-*
  return normalized.replace(
    new RegExp(`^/${locale}/blog/(templix-ai-vs-[a-z0-9-]+)$`, "i"),
    `/${locale}/compare/$1`
  );
}
