import { API_BASE_URL, WHOIS_API_URL } from "@/lib/config";

const REQUEST_TIMEOUT_MS = 15_000;

/** Subset of the who-dat response this site uses. */
export interface WhoisResponse {
  isRegistered: boolean;
  registrar?: { name?: string };
  dates?: { created?: string; updated?: string; expires?: string };
  status?: string[];
  nameservers?: { name?: string }[];
}

export interface WhoisSummary {
  registrar: string;
  created?: string;
  updated?: string;
  expires?: string;
  status: string[];
  nameservers: string[];
}

export interface DomainCheckResult {
  domain: string;
  available: boolean;
  price?: number;
  currency?: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

async function getJson<T>(url: string, failurePrefix: string): Promise<T> {
  const response = await fetch(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  if (!response.ok) throw new Error(`${failurePrefix} with status ${response.status}`);
  return (await response.json()) as T;
}

export function fetchWhois(domain: string): Promise<WhoisResponse> {
  return getJson<WhoisResponse>(WHOIS_API_URL + encodeURIComponent(domain), "Lookup failed");
}

export function toWhoisSummary(data: WhoisResponse): WhoisSummary {
  return {
    registrar: data.registrar?.name || "Unknown",
    created: data.dates?.created,
    updated: data.dates?.updated,
    expires: data.dates?.expires,
    status: Array.isArray(data.status) ? data.status : [],
    nameservers: Array.isArray(data.nameservers) ? data.nameservers.map((ns) => ns.name ?? "").filter(Boolean) : [],
  };
}

export async function checkDomains(query: string): Promise<DomainCheckResult[]> {
  const url = `${API_BASE_URL}/api/domain-checker?query=${encodeURIComponent(query)}`;
  const data = await getJson<{ results?: DomainCheckResult[] }>(url, "Request failed");
  return Array.isArray(data.results) ? data.results : [];
}

export async function sendContactMessage(message: ContactMessage): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (response.ok) return;
  const body = (await response.json().catch(() => null)) as { error?: string } | null;
  throw new Error(body?.error || "Failed to send your message.");
}

export function formatPrice(price: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(price);
  } catch {
    return `${currency} ${price}`;
  }
}

export function formatDate(value: string | undefined): string {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}
