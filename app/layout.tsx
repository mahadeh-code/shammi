import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Dancing_Script } from "next/font/google";
import "./globals.css";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--f" });
const script = Dancing_Script({ subsets: ["latin"], variable: "--s" });
export const metadata: Metadata = { title: "To the Heart I Never Wanted to Hurt", robots: { index: false } };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${serif.variable} ${script.variable}`}><body>{children}</body></html>;
}
