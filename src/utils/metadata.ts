import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

function toAbsoluteUrl(path?: string): string | undefined {
  if (!path) return undefined;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

const META_DESCRIPTION_MAX_LENGTH = 160;

/** Strip HTML tags and collapse whitespace — CMS fields are HTML but meta tags must be plain text. */
export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Plain-text, length-capped string suitable for meta descriptions. */
export function toMetaDescription(htmlOrText: string): string {
  const text = stripHtml(htmlOrText);
  if (text.length <= META_DESCRIPTION_MAX_LENGTH) return text;
  const cut = text.slice(0, META_DESCRIPTION_MAX_LENGTH - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 0 ? cut.lastIndexOf(" ") : cut.length)}…`;
}

/**
 * Trust a CMS-provided canonical only when it points at this site —
 * a wrong canonical would hand our ranking signals to another domain.
 */
export function safeCanonical(cmsCanonical: string | null | undefined, fallbackPath: string): string {
  if (cmsCanonical) {
    try {
      const url = new URL(cmsCanonical);
      const siteHost = new URL(SITE_URL).hostname.replace(/^www\./, "");
      if (url.hostname.replace(/^www\./, "") === siteHost) {
        return url.pathname + url.search;
      }
    } catch {
      // fall through to the safe fallback
    }
  }
  return fallbackPath;
}

interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  noindex?: boolean;
  openGraph?: {
    title?: string;
    description?: string;
    images?: Array<{
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }>;
  };
  twitter?: {
    card?: "summary" | "summary_large_image";
    title?: string;
    description?: string;
    images?: string[];
  };
}

export function generateMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    keywords,
    canonical,
    noindex,
    openGraph,
    twitter
  } = config;

  const canonicalUrl = toAbsoluteUrl(canonical);

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: openGraph?.title || title,
      description: openGraph?.description || description,
      url: canonicalUrl,
      siteName: "Midland Wellness Centre",
      locale: "en_CA",
      type: "website",
      images: openGraph?.images || [
        {
          url: "/assets/images/header_logo.png",
          width: 1200,
          height: 630,
          alt: "Midland Wellness Centre",
        },
      ],
    },
    twitter: {
      card: twitter?.card || "summary_large_image",
      title: twitter?.title || title,
      description: twitter?.description || description,
      images: twitter?.images || ["/assets/images/header_logo.png"],
    },
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export const defaultSEO = {
  title: "Midland Wellness Centre - Physiotherapy & Wellness Services",
  description: "Expert physiotherapy, chiropractic care, massage therapy and orthotics in Scarborough. Book your appointment today for comprehensive wellness services.",
  keywords: "physiotherapy, chiropractic, massage therapy, orthotics, wellness, scarborough, healthcare, rehabilitation",
};
