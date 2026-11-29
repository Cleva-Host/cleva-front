import { afterEach, describe, expect, test, vi } from "vitest";
import { checkDomains, fetchWhois, formatDate, formatPrice, sendContactMessage, toWhoisSummary } from "@/lib/api";

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

afterEach(() => vi.unstubAllGlobals());

describe("fetchWhois", () => {
  test("requests the who-dat API with the encoded domain", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ isRegistered: false }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchWhois("example.com");

    expect(fetchMock).toHaveBeenCalledWith("https://who-dat.as93.net/example.com", expect.anything());
    expect(result.isRegistered).toBe(false);
  });

  test("throws on a non-2xx response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({}, 502)));
    await expect(fetchWhois("example.com")).rejects.toThrow("Lookup failed with status 502");
  });
});

describe("toWhoisSummary", () => {
  test("extracts registrar, dates, status and nameservers", () => {
    const summary = toWhoisSummary({
      isRegistered: true,
      registrar: { name: "Acme Registrar" },
      dates: { created: "2020-01-01", updated: "2021-01-01", expires: "2030-01-01" },
      status: ["clientTransferProhibited"],
      nameservers: [{ name: "ns1.acme.com" }, { name: "" }, { name: "ns2.acme.com" }],
    });

    expect(summary).toEqual({
      registrar: "Acme Registrar",
      created: "2020-01-01",
      updated: "2021-01-01",
      expires: "2030-01-01",
      status: ["clientTransferProhibited"],
      nameservers: ["ns1.acme.com", "ns2.acme.com"],
    });
  });

  test("tolerates missing or malformed fields", () => {
    expect(toWhoisSummary({ isRegistered: true, status: "weird" as unknown as string[] })).toEqual({
      registrar: "Unknown",
      created: undefined,
      updated: undefined,
      expires: undefined,
      status: [],
      nameservers: [],
    });
  });
});

describe("checkDomains", () => {
  test("calls the backend domain checker and returns its results", async () => {
    const results = [{ domain: "a.com", available: true, price: 10, currency: "USD" }];
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ results }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(checkDomains("a b.com")).resolves.toEqual(results);
    expect(fetchMock.mock.calls[0][0]).toBe("http://localhost:4000/api/domain-checker?query=a%20b.com");
  });

  test("returns an empty list when the payload has no results array", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({})));
    await expect(checkDomains("a.com")).resolves.toEqual([]);
  });

  test("throws on a non-2xx response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({}, 500)));
    await expect(checkDomains("a.com")).rejects.toThrow("Request failed with status 500");
  });
});

describe("sendContactMessage", () => {
  const message = { name: "Ada", email: "ada@example.com", phone: "", message: "Hi" };

  test("posts JSON to the backend contact endpoint", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);

    await sendContactMessage(message);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("http://localhost:4000/api/contact");
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual(message);
  });

  test("surfaces the backend's error message", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ error: "Invalid email" }, 400)));
    await expect(sendContactMessage(message)).rejects.toThrow("Invalid email");
  });

  test("falls back to a generic error when the body is not JSON", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("oops", { status: 500 })));
    await expect(sendContactMessage(message)).rejects.toThrow("Failed to send your message.");
  });
});

describe("formatPrice", () => {
  test("formats a known currency", () => {
    expect(formatPrice(9.99, "USD")).toMatch(/9\.99/);
  });

  test("falls back to plain text for an invalid currency code", () => {
    expect(formatPrice(5, "not-a-currency")).toBe("not-a-currency 5");
  });
});

describe("formatDate", () => {
  test("renders a dash when there is no date", () => {
    expect(formatDate(undefined)).toBe("—");
  });

  test("returns unparseable values unchanged", () => {
    expect(formatDate("someday")).toBe("someday");
  });

  test("formats an ISO date with the year", () => {
    expect(formatDate("2030-01-15T00:00:00Z")).toMatch(/2030/);
  });
});
