import type { Metadata } from "next";
import { HomeLanding } from "@/components/home/home-shell";

const description =
  "M. Imran Abid — independent filmmaker, website developer and iOS/Android mobile app developer crafting high-end films, websites and mobile applications.";

export const metadata: Metadata = {
  title: "made by imran — Filmmaker, Website & Mobile App Developer",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "made by imran — Film, Websites & Mobile Apps",
    description,
    images: ["/opengraph-image"],
  },
};

export default function Home() {
  return <HomeLanding />;
}
