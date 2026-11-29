"use client";

import { useState, type FormEvent } from "react";
import { FormMessage, type Message } from "@/components/forms/FormMessage";
import { checkDomains, formatPrice, type DomainCheckResult } from "@/lib/api";
import { normalizeQuery } from "@/lib/domain";

const EXTENSIONS = ["com", "net", "love"];

/** Multi-extension search backed by cleva-backend's /api/domain-checker. */
export function DomainChecker() {
  const [isChecking, setIsChecking] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);
  const [results, setResults] = useState<DomainCheckResult[] | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = normalizeQuery(String(data.get("query") ?? ""));
    if (!name) return;
    const tld = String(data.get("select") ?? "");
    const query = name.includes(".") || !tld ? name : `${name}.${tld}`;

    setResults(null);
    setMessage({ type: "info", text: `Checking ${query}…` });
    setIsChecking(true);
    try {
      setResults(await checkDomains(query));
      setMessage(null);
    } catch (error: unknown) {
      console.error("[cleva] domain check failed", error);
      setMessage({ type: "error", text: "Something went wrong checking that domain. Please try again." });
    } finally {
      setIsChecking(false);
    }
  }

  return (
    <form action="#" data-sal-delay="300" data-sal-duration="800" onSubmit={handleSubmit}>
      <div className="rts-hero__form-area">
        <input type="text" placeholder="find your domain name" name="query" required />
        <div className="select-button-area">
          <select name="select" id="select" className="price__select">
            {EXTENSIONS.map((ext) => (
              <option key={ext} value={ext}>
                .{ext}
              </option>
            ))}
          </select>{" "}
          <button type="submit" disabled={isChecking}>
            Search
          </button>
        </div>
      </div>
      <FormMessage as="p" baseClass="domain-checker-message" message={message} />
      <div className="domain-checker-result-wrap" hidden={!results}>
        {results && <DomainCheckerResults results={results} />}
      </div>
    </form>
  );
}

function DomainCheckerResults({ results }: { results: DomainCheckResult[] }) {
  if (!results.length) {
    return <p className="domain-checker-message error">No results found. Try a different name.</p>;
  }
  return (
    <ul className="domain-checker-result-list">
      {results.map((result) => (
        <li key={result.domain} className={`domain-checker-result ${result.available ? "available" : "taken"}`}>
          <span className="domain-checker-result__name">{result.domain}</span>
          <span className="domain-checker-result__meta">
            {result.available && result.price != null && result.currency && (
              <span className="domain-checker-result__price">{formatPrice(result.price, result.currency)}/yr</span>
            )}
            <span className="domain-checker-result__state">{result.available ? "Available" : "Taken"}</span>
          </span>
          {result.available && (
            <a
              className="rts-btn rts-btn-primary"
              href={`/domain-registration?domain=${encodeURIComponent(result.domain)}`}
            >
              Register
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
