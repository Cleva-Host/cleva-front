/** Domain-name parsing/validation shared by the whois, availability and checker forms. */

export const ALLOWED_TLDS = [".com", ".net", ".love", ".pw", ".org", ".info", ".xyz"] as const;
export type AllowedTld = (typeof ALLOWED_TLDS)[number];
const DEFAULT_TLD: AllowedTld = ".com";

const DOMAIN_RE = /^(?!-)[a-z0-9-]{1,63}(?<!-)(\.[a-z0-9-]{1,63})+$/;
const LABEL_RE = /^(?!-)[a-z0-9-]{1,63}(?<!-)$/;

export type ParamStatus = "valid" | "invalid" | "empty";
type SearchParam = string | string[] | undefined | null;

const firstValue = (value: SearchParam): string => (Array.isArray(value) ? (value[0] ?? "") : (value ?? ""));

/** "HTTPS://www.Example.com/path" -> "example.com" */
export function normalizeDomain(raw: string | null | undefined): string {
  return (raw ?? "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0];
}

/** Bare second-level label: "www.mysite.co.uk" -> "mysite" */
export function normalizeLabel(raw: string | null | undefined): string {
  return normalizeDomain(raw).split(".")[0];
}

/** Free-text domain checker query: like normalizeDomain, minus any whitespace. */
export function normalizeQuery(raw: string | null | undefined): string {
  return normalizeDomain(raw).replace(/\s+/g, "");
}

export function isValidDomain(domain: string): boolean {
  return DOMAIN_RE.test(domain);
}

export function isValidLabel(label: string): boolean {
  return LABEL_RE.test(label);
}

export function resolveTld(raw: string | null | undefined): AllowedTld {
  const tld = (raw ?? "").trim().toLowerCase();
  return (ALLOWED_TLDS as readonly string[]).includes(tld) ? (tld as AllowedTld) : DEFAULT_TLD;
}

export interface WhoisParam {
  domain: string;
  status: ParamStatus;
}

/** Interprets the ?domain= search param of /whois-result. */
export function parseWhoisParam(raw: SearchParam): WhoisParam {
  const value = firstValue(raw);
  if (!value.trim()) return { domain: "", status: "empty" };
  const domain = normalizeDomain(value);
  return isValidDomain(domain) ? { domain, status: "valid" } : { domain: "", status: "invalid" };
}

export interface AvailabilityParams {
  /** what to prefill in the input (the normalized label, even if invalid) */
  label: string;
  tld: AllowedTld;
  /** label + tld when valid, otherwise "" */
  fullDomain: string;
  status: ParamStatus;
}

/** Interprets the ?domain=&tld= search params of /domain-availability. */
export function parseAvailabilityParams(rawDomain: SearchParam, rawTld: SearchParam): AvailabilityParams {
  const label = normalizeLabel(firstValue(rawDomain));
  const tld = resolveTld(firstValue(rawTld));
  if (!label) return { label, tld, fullDomain: "", status: "empty" };
  if (!isValidLabel(label)) return { label, tld, fullDomain: "", status: "invalid" };
  return { label, tld, fullDomain: label + tld, status: "valid" };
}
