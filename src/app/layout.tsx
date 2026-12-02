import type { Metadata, Viewport } from "next";
import { Manrope, Outfit, IBM_Plex_Mono } from "next/font/google";
import { Navigation, MotionShell } from "@/components/navigation";
import { content, siteUrl } from "@/content/portfolio";
import "./globals.css";
const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const display = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${content.brand} — Film & Digital`,
    template: `%s | ${content.brand}`,
  },
  description: content.description,
  openGraph: {
    title: `${content.brand} — ${content.tagline}`,
    description: content.description,
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#211e24" };
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navigation />
        <MotionShell>{children}</MotionShell>
      </body>
    </html>
  );
}
