import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://findmak.com";

const title = "Findmak — Web Development for Local Businesses";
const description =
  "Findmak designs and builds fast, custom websites for local businesses in Salt Lake City and across Utah. Fixed pricing from $2,950, six-week timelines, and local SEO built in.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "web development Salt Lake City",
    "small business website Utah",
    "local SEO Utah",
    "custom website design Salt Lake City",
    "Next.js developer Utah",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteUrl}/`,
    siteName: "Findmak",
    title,
    description,
    images: [{ url: "/logo.png", width: 1500, height: 1500, alt: "Findmak" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/logo.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Findmak",
  description,
  url: siteUrl,
  email: "me@findmak.com",
  telephone: "+1-385-259-3959",
  image: `${siteUrl}/logo.png`,
  priceRange: "$$",
  areaServed: [
    { "@type": "City", name: "Salt Lake City" },
    { "@type": "State", name: "Utah" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salt Lake City",
    addressRegion: "UT",
    addressCountry: "US",
  },
  knowsAbout: [
    "Web development",
    "Next.js",
    "React",
    "Local SEO",
    "E-commerce",
    "Mobile app development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
