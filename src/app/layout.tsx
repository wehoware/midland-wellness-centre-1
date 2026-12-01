import type { Metadata, Viewport } from "next";
import { Roboto, Caveat, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/seo/GoogleAnalytics";
import NextTopLoader from "nextjs-toploader";
import Script from "next/script";
import { SITE_URL } from "@/lib/site";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "700"],
  variable: "--roboto",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Midland Wellness Centre - Physiotherapy & Wellness Services",
  description: "Expert physiotherapy, chiropractic care, massage therapy and orthotics in Scarborough. Book your appointment today for comprehensive wellness services.",
  keywords: "physiotherapy, chiropractic, massage therapy, orthotics, wellness, scarborough, healthcare, rehabilitation",
  authors: [{ name: "Midland Wellness Centre" }],
  openGraph: {
    title: "Midland Wellness Centre",
    description: "Expert care for your health and wellness",
    type: "website",
    locale: "en_CA",
    siteName: "Midland Wellness Centre",
  },
  twitter: {
    card: "summary_large_image",
    title: "Midland Wellness Centre",
    description: "Expert care for your health and wellness",
  },
  robots: "index, follow",
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    google: "buOxD8HhApLh3sPUIkTEmB0Cmrg9v3epoqoA9Foozkc",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#007acc",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Midland Wellness Centre",
    "url": SITE_URL,
    "logo": `${SITE_URL}/assets/images/header_logo.png`,
    "description": "Expert physiotherapy, chiropractic care, massage therapy and orthotics in Scarborough",
    "foundingDate": "1994",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-416-261-7246",
      "contactType": "customer service",
      "email": "info@midlandwellnesscentre.com",
      "availableLanguage": ["English"]
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Midland Wellness Centre",
    "image": `${SITE_URL}/assets/images/header_logo.png`,
    "telephone": "+1-416-261-7246",
    "faxNumber": "+1-416-261-9813",
    "email": "info@midlandwellnesscentre.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2555 Eglinton Ave. E",
      "addressLocality": "Scarborough",
      "addressRegion": "ON",
      "postalCode": "M1K 5J1",
      "addressCountry": "CA"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 43.7343919,
      "longitude": -79.2577933
    },
    "openingHours": [
      "Mo,We,Fr 10:00-18:00",
      "Tu,Th 10:00-19:00",
      "Sa 10:00-14:00",
      "Su Closed"
    ]
  };

  return (
    <html lang="en-CA">
      <head>
        <Script id="gtm" strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-P3J676LC');`,
          }}
        />
        <link rel="icon" href="/assets/images/header_logo.ico" sizes="any" />
        <link rel="alternate" hrefLang="en" href={SITE_URL} />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <meta name="msapplication-TileColor" content="#007acc" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema, null, 0)
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema, null, 0)
          }}
        />
      </head>
      <body className={`${roboto.variable} ${caveat.variable} ${cormorant.variable} font-body`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P3J676LC"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <NextTopLoader
          color="#007acc"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #007acc,0 0 5px #007acc"
          template='<div class="bar" role="bar"><div class="peg"></div></div>'
          zIndex={1600}
          showAtBottom={false}
        />
        {children}
        <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  );
}
