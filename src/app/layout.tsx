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
  metadataBase: new URL("https://surafel.dev"),
  title: "Surafel Mengist Berehun — Full-Stack Software Engineer & Educator",
  description:
    "Surafel Mengist Berehun is a full-stack software engineer and educator in Addis Ababa, Ethiopia. He builds web and mobile applications with Next.js, React, ASP.NET Core, Angular, and Flutter.",
  authors: [
    {
      name: "Surafel Mengist Berehun",
      url: "https://surafel.dev",
    },
  ],
  openGraph: {
    type: "website",
    url: "https://surafel.dev",
    siteName: "surafel.dev",
    title: "Surafel Mengist Berehun — Full-Stack Software Engineer & Educator",
    description:
      "Full-stack software engineer and educator in Addis Ababa, Ethiopia. Explore Surafel’s projects, technical notes, and experience building web and mobile applications.",
    locale: "en_ET",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Surafel Mengist Berehun — Full-Stack Software Engineer & Educator in Addis Ababa, Ethiopia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Surafel Mengist Berehun — Full-Stack Software Engineer & Educator",
    description:
      "Full-stack software engineer and educator in Addis Ababa, Ethiopia. Projects, technical notes, and experience.",
    images: [
      {
        url: "/opengraph-image.png",
        alt: "Surafel Mengist Berehun — Full-Stack Software Engineer & Educator",
      },
    ],
  },
  keywords: [
    "Surafel Mengist Berehun",
    "Addis Ababa, Ethiopia",
    "Full-Stack Developer",
    "Next.js",
    "ASP.NET Core",
    "Flutter",
    "Software Engineer Ethiopia",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
