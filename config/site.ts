const LOCAL_SITE_URL = "http://localhost:3000";

function resolveSiteUrl() {
  const cloudflarePagesUrl = process.env.CF_PAGES_PROJECT_NAME
    ? `https://${process.env.CF_PAGES_PROJECT_NAME}.pages.dev`
    : process.env.CF_PAGES_URL;
  const configuredUrl =
    process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? cloudflarePagesUrl;

  if (!configuredUrl) {
    return LOCAL_SITE_URL;
  }

  try {
    const url = new URL(configuredUrl);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return LOCAL_SITE_URL;
    }

    return url.origin;
  } catch {
    return LOCAL_SITE_URL;
  }
}

export const SITE_DESCRIPTION =
  "Portfolio of Althaf K.A, a full-stack and product engineer building web applications, AI products, and cloud infrastructure.";

export const SITE_NAME = "Althaf K.A";
export const SITE_TITLE = "Althaf K.A | Full-Stack and Product Engineer";
export const SITE_URL = resolveSiteUrl();

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}
