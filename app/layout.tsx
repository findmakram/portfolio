import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://findmak.com"),
  title: "Makram Ibrahim — Frontend Engineer",
  description:
    "Portfolio of Makram Ibrahim, a frontend-focused software engineer building responsive web and mobile applications with React, Next.js, and TypeScript.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://findmak.com/",
    siteName: "Makram Ibrahim Portfolio",
    title: "Makram Ibrahim — Frontend Engineer",
    description:
      "Frontend-focused software engineer building responsive web and mobile applications with React, Next.js, and TypeScript.",
    images: [{ url: "/logo.png", width: 1500, height: 1500, alt: "Makram Ibrahim" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Makram Ibrahim — Frontend Engineer",
    description:
      "Frontend-focused software engineer building responsive web and mobile applications with React, Next.js, and TypeScript.",
    images: ["/logo.png"],
  },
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
      </body>
    </html>
  );
}
