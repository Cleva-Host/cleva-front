import { afterEach, describe, expect, test, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function loadConfig() {
  return import("@/lib/config");
}

describe("customerAppUrl", () => {
  test("defaults to the production customer app", async () => {
    vi.stubEnv("NEXT_PUBLIC_CUSTOMER_APP_URL", "");
    const { customerAppUrl, CUSTOMER_APP_URL } = await loadConfig();

    expect(CUSTOMER_APP_URL).toBe("https://app.clevahost.com");
    expect(customerAppUrl("/login")).toBe("https://app.clevahost.com/login");
  });

  test("honours the env override and strips trailing slashes", async () => {
    vi.stubEnv("NEXT_PUBLIC_CUSTOMER_APP_URL", "http://localhost:3000//");
    const { customerAppUrl } = await loadConfig();

    expect(customerAppUrl("/register")).toBe("http://localhost:3000/register");
  });

  test("accepts paths without a leading slash", async () => {
    vi.stubEnv("NEXT_PUBLIC_CUSTOMER_APP_URL", "");
    const { customerAppUrl } = await loadConfig();

    expect(customerAppUrl("register")).toBe("https://app.clevahost.com/register");
  });
});

describe("API_BASE_URL", () => {
  test("defaults to the local backend", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "");
    const { API_BASE_URL } = await loadConfig();

    expect(API_BASE_URL).toBe("http://localhost:4000");
  });
});
