import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navigation, ContactFooter } from "@/components/navigation";
import { profile } from "@/data/profile";
import "./globals.css";

const sans = localFont({ src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2", weight: "100 1000", variable: "--font-grotesk", display: "swap" });
const serif = localFont({ src: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic", variable: "--font-editorial", display: "swap", adjustFontFallback: "Times New Roman" });
const mono = localFont({ src: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400", variable: "--font-utility", display: "swap", preload: false, adjustFontFallback: false });
const hand = localFont({ src: "../node_modules/@fontsource/caveat/files/caveat-latin-500-normal.woff2", weight: "500", variable: "--font-handwriting", display: "swap", preload: false, adjustFontFallback: false });

export const metadata: Metadata = {
  title: { default: profile.name + " — Developer portfolio", template: "%s — " + profile.name },
  description: profile.intro,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable} ${hand.variable}`}><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main className="wrap" id="main" tabIndex={-1}>{children}</main>
    <ContactFooter />
  </body></html>;
}