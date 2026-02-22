import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Makram Ibrahim - Portfolio",
  description: "Explore Makram Ibrahim's portfolio showcasing exceptional web development expertise. Specializing in HTML5, CSS3, JavaScript, React, and Next.js to deliver high-performance, user-friendly websites and applications.",
  keywords: "Frontend Developer, Web Development, Web Design, HTML5, CSS3, JavaScript, React, Next.js, Responsive Design, User Experience, Performance Optimization, React Native, Full-Stack Developer, Custom Web Applications, UI/UX Design"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
