export const SITE_URL = "https://clevahost.com";

const DEFAULT_API_BASE_URL = "http://localhost:4000";
const DEFAULT_CUSTOMER_APP_URL = "https://app.clevahost.com";

const withoutTrailingSlash = (url: string): string => url.replace(/\/+$/, "");

/** Origin of the cleva-backend API, without a trailing slash. */
export const API_BASE_URL = withoutTrailingSlash(process.env.NEXT_PUBLIC_API_BASE_URL || DEFAULT_API_BASE_URL);

/** Origin of the customer web app (cleva-user), where customers log in and register. */
export const CUSTOMER_APP_URL = withoutTrailingSlash(
  process.env.NEXT_PUBLIC_CUSTOMER_APP_URL || DEFAULT_CUSTOMER_APP_URL,
);

/** Absolute URL of a page in the customer app, e.g. customerAppUrl("/login"). */
export function customerAppUrl(path: string): string {
  return `${CUSTOMER_APP_URL}/${path.replace(/^\/+/, "")}`;
}

/** Free, keyless WHOIS/RDAP API (https://github.com/Lissy93/who-dat). */
export const WHOIS_API_URL = "https://who-dat.as93.net/";
