"use client";

import { useState, type FormEvent } from "react";
import { FormMessage, type Message } from "@/components/forms/FormMessage";
import { useLookup } from "@/components/forms/useLookup";
import { fetchWhois, formatDate, toWhoisSummary, type WhoisResponse } from "@/lib/api";
import { isValidDomain, normalizeDomain, type ParamStatus } from "@/lib/domain";

const INVALID_TEXT = "That doesn't look like a valid domain name. Try something like example.com.";

interface WhoisLookupProps {
  /** validated domain from the URL (whois-result page), or "" */
  domain?: string;
  status?: ParamStatus;
  /** run the lookup and show the result card (whois-result page only) */
  showResult?: boolean;
}

/** WHOIS search form; submits a plain GET to /whois-result after validating. */
export function WhoisLookup({ domain = "", status = "empty", showResult = false }: WhoisLookupProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lookup = useLookup<WhoisResponse>(showResult && domain ? domain : null, fetchWhois);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const input = event.currentTarget.elements.namedItem("domain") as HTMLInputElement;
    const value = normalizeDomain(input.value);
    if (!isValidDomain(value)) {
      event.preventDefault();
      setFormError("Please enter a valid domain name, e.g. example.com");
      return;
    }
    input.value = value;
    setIsSubmitting(true); // let the browser navigate
  }

  let message: Message | null = null;
  if (formError) message = { type: "error", text: formError };
  else if (status === "invalid") message = { type: "error", text: INVALID_TEXT };
  else if (lookup.phase === "loading") message = { type: "info", text: `Looking up ${domain}…` };
  else if (lookup.phase === "error")
    message = { type: "error", text: "Something went wrong looking up that domain. Please try again." };

  return (
    <>
      <form
        id="whois-lookup-form"
        action="/whois-result"
        method="get"
        className="domain-form d-flex gap-2"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          id="whois-domain-input"
          placeholder="Enter a domain name, e.g. example.com"
          name="domain"
          defaultValue={domain}
          required
        />{" "}
        <button className="submit-btn" type="submit" disabled={isSubmitting}>
          <span className="btn-text">{isSubmitting ? "Looking up…" : "Lookup"}</span>
        </button>
      </form>
      <FormMessage id="whois-lookup-message" message={message} />
      {showResult && (
        <div id="whois-lookup-result" className="whois-result-card" hidden={lookup.phase !== "done"}>
          {lookup.phase === "done" && <WhoisResultCard domain={domain} data={lookup.data} />}
        </div>
      )}
    </>
  );
}

function WhoisResultCard({ domain, data }: { domain: string; data: WhoisResponse }) {
  if (!data.isRegistered) {
    return (
      <>
        <div className="whois-result-header available">
          <h4>{domain} is available</h4>
          <p>This domain does not appear to be registered.</p>
        </div>
        <a href="/domain-registration" className="rts-btn rts-btn-primary">
          Register this domain
        </a>
      </>
    );
  }

  const summary = toWhoisSummary(data);
  const rows: [string, string][] = [
    ["Registrar", summary.registrar],
    ["Registered on", formatDate(summary.created)],
    ["Last updated", formatDate(summary.updated)],
    ["Expires on", formatDate(summary.expires)],
    ["Status", summary.status.join(", ") || "—"],
    ["Nameservers", summary.nameservers.join(", ") || "—"],
  ];
  return (
    <>
      <div className="whois-result-header registered">
        <h4>{domain} is registered</h4>
      </div>
      <ul className="whois-result-list">
        {rows.map(([label, value]) => (
          <li key={label}>
            <span>{label}</span>
            <span>{value}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
