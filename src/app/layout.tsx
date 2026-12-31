import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono",
  display: "swap",
});

const accent = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YAXORA | Virtual Internships & Student Ecosystem in India",
  description:
    "Build practical experience through project-based virtual internships. Get assessed against clear requirements and earn a verifiable certificate with YAXORA.",
  openGraph: {
    title: "YAXORA | Virtual Internships & Student Ecosystem in India",
    description:
      "Build practical experience through project-based virtual internships. Get assessed against clear requirements and earn a verifiable certificate with YAXORA.",
    type: "website",
    locale: "en_IN",
    siteName: "YAXORA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${accent.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FFF9F6] text-[#222222] antialiased selection:bg-[#FFE4D8] selection:text-[#222222]"
      >
        {children}
      </body>
    </html>
  );
}
