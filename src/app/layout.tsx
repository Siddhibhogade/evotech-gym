import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Gold’s Gym Gym Demo", description: "Gym engagement platform frontend demo" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
