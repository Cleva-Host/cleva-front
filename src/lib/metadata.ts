import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";

export const DEFAULT_TITLE = "Cleva - Premium Web Hosting & Domain Services";
export const DEFAULT_DESCRIPTION = "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services";
export const DEFAULT_KEYWORDS = "Web Hosting, Domain Registration, Reseller Hosting, Cloud Hosting, VPS";
const SHARE_IMAGE = "/assets/images/banner/slider-img-01.webp";

export interface PageMetadataInput {
  title: string;
  description: string;
  /** route path, e.g. "/about" — used for the canonical and og:url */
  path: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
}

/** Builds the same head tags the PHP components/header.php used to emit. */
export function pageMetadata(input: PageMetadataInput): Metadata {
  const url = new URL(input.path, SITE_URL).toString();
  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords ?? DEFAULT_KEYWORDS,
    alternates: { canonical: input.path },
    openGraph: {
      title: input.ogTitle ?? input.title,
      description: input.ogDescription ?? input.description,
      url,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: input.twitterTitle ?? input.title,
      description: input.twitterDescription ?? input.description,
      images: [SHARE_IMAGE],
    },
  };
}
