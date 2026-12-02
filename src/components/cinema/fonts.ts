import { Instrument_Serif } from "next/font/google";

/** Upright editorial serif used only by the film / contact pages. */
export const cinemaSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  variable: "--font-cx-serif",
  display: "swap",
});
