import { describe, expect, test } from "vitest";
import { DEFAULT_KEYWORDS, pageMetadata } from "@/lib/metadata";

describe("pageMetadata", () => {
  test("mirrors title and description into Open Graph and Twitter tags", () => {
    const meta = pageMetadata({ title: "About - Cleva", description: "About us", path: "/about" });

    expect(meta.title).toBe("About - Cleva");
    expect(meta.keywords).toBe(DEFAULT_KEYWORDS);
    expect(meta.alternates).toEqual({ canonical: "/about" });
    expect(meta.openGraph).toMatchObject({
      title: "About - Cleva",
      description: "About us",
      url: "https://clevahost.com/about",
    });
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", title: "About - Cleva" });
  });

  test("allows per-network overrides and custom keywords", () => {
    const meta = pageMetadata({
      title: "T",
      description: "D",
      path: "/",
      keywords: "k1, k2",
      ogTitle: "OG",
      ogDescription: "OG desc",
      twitterTitle: "TW",
      twitterDescription: "TW desc",
    });

    expect(meta.keywords).toBe("k1, k2");
    expect(meta.openGraph).toMatchObject({ title: "OG", description: "OG desc", url: "https://clevahost.com/" });
    expect(meta.twitter).toMatchObject({ title: "TW", description: "TW desc" });
  });
});
