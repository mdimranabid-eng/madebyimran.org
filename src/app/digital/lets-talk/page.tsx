import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { DigitalLetsTalk } from "@/components/digital-talk/digital-talk";

const studioFont = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-studio",
});

const description =
  "Start a website design or custom web application project with M. Imran Abid. Interactive brief builder and direct studio contact — personal reply within 24 hours.";

export const metadata: Metadata = {
  title: "Let’s Talk — Website Design & Development",
  description,
  alternates: { canonical: "/digital/lets-talk" },
  openGraph: {
    title: "Let’s Talk — Website Studio | Made by Imran",
    description,
    images: ["/opengraph-image"],
  },
};

export default function DigitalLetsTalkPage() {
  return (
    <div className={studioFont.variable}>
      <DigitalLetsTalk />
    </div>
  );
}
