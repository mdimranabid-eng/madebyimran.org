import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { DigitalStudio } from "@/components/digital-studio";

const studioFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-studio",
});

export const metadata: Metadata = {
  title: "Website Design & Development",
  description:
    "Custom websites, interactive web applications and digital brand homes engineered for speed, motion and conversion. Explore six live platforms.",
  alternates: { canonical: "/digital" },
  openGraph: {
    title: "Website Design & Development — Made by Imran",
    description:
      "Custom websites, interactive web applications and digital brand homes engineered for speed, motion and conversion.",
    images: ["/opengraph-image"],
  },
};

export default function DigitalPage() {
  return (
    <div className={studioFont.variable}>
      <DigitalStudio />
    </div>
  );
}
