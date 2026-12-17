import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gold's Gym Ravet | Member Engagement",
  description: "Gold's Gym Ravet member registration, BCA booking, health history, informed consent and fitness assessment workspace."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
