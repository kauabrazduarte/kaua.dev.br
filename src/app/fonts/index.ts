import { JetBrains_Mono } from "next/font/google";

// Keep one site-wide font token so sans and mono utilities use the same family.
export const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: "400",
  subsets: ["latin"],
});
