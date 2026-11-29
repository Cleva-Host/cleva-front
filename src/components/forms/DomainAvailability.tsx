"use client";

import { useState, type FormEvent } from "react";
import { FormMessage, type Message } from "@/components/forms/FormMessage";
import { useLookup } from "@/components/forms/useLookup";
import { fetchWhois, type WhoisResponse } from "@/lib/api";
import { customerAppUrl } from "@/lib/config";
import { ALLOWED_TLDS, isValidLabel, normalizeLabel, type AllowedTld, type ParamStatus } from "@/lib/domain";

const INVALID_TEXT = "That doesn't look like a valid domain name. Try something like example.com.";

interface DomainAvailabilityProps {
  label?: string;
  tld?: AllowedTld;
  /** label + tld when the URL held a valid domain, otherwise "" */
  fullDomain?: string;
  status?: ParamStatus;
  /** run the check and show the result card (domain-availability page only) */
  showResult?: boolean;
}

/**
 * Domain availability search; submits a plain GET to /domain-availability.
 * who-dat's isRegistered flag doubles as the availability check.
 */
export function DomainAvailability({
  label = "",
  tld = ".com",
  fullDomain = "",
  status = "empty",
  showResult = false,
}: DomainAvailabilityProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const lookup = useLookup<WhoisResponse>(showResult && fullDomain ? fullDomain : null, fetchWhois);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const input = event.currentTarget.elements.namedItem("domain") as HTMLInputElement;
    const value = normalizeLabel(input.value);
    if (!isValidLabel(value)) {
      event.preventDefault();
      setFormError("Please enter a valid domain name, e.g. example.com");
      return;
    }
    input.value = value; // let the browser navigate
  }

  let message: Message | null = null;
  if (formError) message = { type: "error", text: formError };
  else if (status === "invalid") message = { type: "error", text: INVALID_TEXT };
  else if (lookup.phase === "loading") message = { type: "info", text: `Checking ${fullDomain}…` };
  else if (lookup.phase === "error")
    message = { type: "error", text: "Something went wrong checking that domain. Please try again." };

  return (
    <>
      <form id="domain-availability-form" action="/domain-availability" method="get" onSubmit={handleSubmit}>
        <div className="rts-hero__form-area">
          <input
            type="text"
            id="domain-availability-input"
            placeholder="find your domain name"
            name="domain"
            defaultValue={label}
            required
          />
          <div className="select-button-area">
            <select name="tld" id="select" className="price__select" defaultValue={tld}>
              {ALLOWED_TLDS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>{" "}
            <button type="submit">Search</button>
          </div>
        </div>
      </form>
      <FormMessage id="domain-availability-message" message={message} />
      {showResult && (
        <div id="domain-availability-result" className="whois-result-card" hidden={lookup.phase !== "done"}>
          {lookup.phase === "done" && <AvailabilityCard domain={fullDomain} isRegistered={lookup.data.isRegistered} />}
        </div>
      )}
    </>
  );
}

function AvailabilityCard({ domain, isRegistered }: { domain: string; isRegistered: boolean }) {
  if (!isRegistered) {
    return (
      <>
        <div className="whois-result-header available">
          <h4>{domain} is available!</h4>
          <p>This domain is free to register.</p>
        </div>
        <a href={customerAppUrl("/register")} className="rts-btn rts-btn-primary">
          Register Now
        </a>
      </>
    );
  }
  return (
    <>
      <div className="whois-result-header registered">
        <h4>{domain} is already taken</h4>
        <p>Try a different name or extension, or see who owns this one.</p>
      </div>
      <a href={`/whois-result?domain=${encodeURIComponent(domain)}`} className="rts-btn rts-btn-secondary">
        See who owns it
      </a>
    </>
  );
}
