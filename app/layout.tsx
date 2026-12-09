import type { Metadata, Viewport } from "next";
import { site, socials } from "@/lib/data";
// Self-hosted fonts (no request to Google at runtime or build time)
import "@fontsource/sora/300.css";
import "@fontsource/sora/400.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";
import "@fontsource/outfit/300.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [
    "Aayush Paudel",
    "Sumit Paudel",
    "Software Engineer",
    "Digital Boosting Nepal",
    "Digital Marketing",
    "Entrepreneur",
    "Portugal",
    "ISMT College",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05060b",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.legalName,
  url: site.url,
  image: `${site.url}${site.photo}`,
  sameAs: socials.map((s) => s.href),
  email: `mailto:${site.email}`,
  jobTitle: "Software Engineer",
  description: site.description,
  address: { "@type": "PostalAddress", addressCountry: "PT" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "ISMT College" },
  founder: { "@type": "Organization", name: "Digital Boosting Nepal" },
  knowsAbout: ["Software Engineering", "Digital Marketing", "Entrepreneurship", "Branding"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
