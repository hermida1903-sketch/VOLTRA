import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VOLTRA — Solana Trading Terminal",
  description: "A next-generation Solana memecoin trading ecosystem."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}