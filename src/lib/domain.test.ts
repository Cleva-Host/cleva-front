import { describe, expect, test } from "vitest";
import {
  ALLOWED_TLDS,
  isValidDomain,
  isValidLabel,
  normalizeDomain,
  normalizeLabel,
  normalizeQuery,
  parseAvailabilityParams,
  parseWhoisParam,
  resolveTld,
} from "@/lib/domain";

describe("normalizeDomain", () => {
  test("strips scheme, www, path and lowercases", () => {
    expect(normalizeDomain("  HTTPS://www.Example.com/path?q=1 ")).toBe("example.com");
  });

  test("returns empty string for nullish input", () => {
    expect(normalizeDomain(undefined)).toBe("");
    expect(normalizeDomain(null)).toBe("");
  });
});

describe("normalizeLabel", () => {
  test("keeps only the part before the first dot", () => {
    expect(normalizeLabel("www.mysite.co.uk")).toBe("mysite");
  });

  test("passes a bare label through", () => {
    expect(normalizeLabel("MySite")).toBe("mysite");
  });
});

describe("normalizeQuery", () => {
  test("also removes inner whitespace", () => {
    expect(normalizeQuery(" my site.com ")).toBe("mysite.com");
  });
});

describe("isValidDomain", () => {
  test.each(["example.com", "a-b.co.uk", "x1.io"])("accepts %s", (d) => {
    expect(isValidDomain(d)).toBe(true);
  });

  test.each(["", "example", "-bad.com", "bad-.com", "ex ample.com", "a".repeat(64) + ".com"])("rejects %s", (d) => {
    expect(isValidDomain(d)).toBe(false);
  });
});

describe("isValidLabel", () => {
  test("accepts letters, digits and inner hyphens", () => {
    expect(isValidLabel("my-site1")).toBe(true);
  });

  test("rejects dots, edge hyphens and empty", () => {
    expect(isValidLabel("my.site")).toBe(false);
    expect(isValidLabel("-site")).toBe(false);
    expect(isValidLabel("")).toBe(false);
  });
});

describe("resolveTld", () => {
  test("keeps an allowed tld, case-insensitively", () => {
    expect(resolveTld(" .ORG ")).toBe(".org");
  });

  test("falls back to .com for unknown or missing tlds", () => {
    expect(resolveTld(".evil")).toBe(".com");
    expect(resolveTld(undefined)).toBe(".com");
  });

  test("allowed list matches the PHP site", () => {
    expect(ALLOWED_TLDS).toEqual([".com", ".net", ".love", ".pw", ".org", ".info", ".xyz"]);
  });
});

describe("parseWhoisParam", () => {
  test("valid domain", () => {
    expect(parseWhoisParam("www.example.com")).toEqual({ domain: "example.com", status: "valid" });
  });

  test("invalid domain", () => {
    expect(parseWhoisParam("not a domain")).toEqual({ domain: "", status: "invalid" });
  });

  test("missing domain", () => {
    expect(parseWhoisParam(undefined)).toEqual({ domain: "", status: "empty" });
    expect(parseWhoisParam("   ")).toEqual({ domain: "", status: "empty" });
  });

  test("uses the first value of a repeated param", () => {
    expect(parseWhoisParam(["a.com", "b.com"])).toEqual({ domain: "a.com", status: "valid" });
  });
});

describe("parseAvailabilityParams", () => {
  test("combines label and tld", () => {
    expect(parseAvailabilityParams("example.net", ".io")).toEqual({
      label: "example",
      tld: ".com",
      fullDomain: "example.com",
      status: "valid",
    });
  });

  test("invalid label keeps what the user typed for the input", () => {
    expect(parseAvailabilityParams("bad_name", ".org")).toEqual({
      label: "bad_name",
      tld: ".org",
      fullDomain: "",
      status: "invalid",
    });
  });

  test("empty", () => {
    expect(parseAvailabilityParams(undefined, undefined).status).toBe("empty");
  });
});
