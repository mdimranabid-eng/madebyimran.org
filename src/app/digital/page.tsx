import type { Metadata } from "next";
import { Bodoni_Moda, Inter_Tight } from "next/font/google";
import { DigitalStudio } from "@/components/digital-studio";

const studioFont = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-studio",
});
const accentFont = Bodoni_Moda({
  subsets: ["latin"],
  style: "italic",
  weight: "400",
  display: "swap",
  variable: "--font-studio-accent",
});
export const metadata: Metadata = {
  title: "Website Design & Development",
  description:
    "Distinctive websites, thoughtful interfaces and development by Imran. Explore six live projects, from brand websites to useful web applications.",
  alternates: { canonical: "/digital" },
  openGraph: {
    title: "Designed to be felt. Built to perform.",
    images: ["/opengraph-image"],
  },
};
export default function DigitalPage() {
  return (
    <div className={`${studioFont.variable} ${accentFont.variable}`}>
      <DigitalStudio />
    </div>
  );
}
