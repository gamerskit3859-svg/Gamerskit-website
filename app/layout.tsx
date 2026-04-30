import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GamersKit BD — Bangladesh's #1 Gaming Store",
  description: "Premium gaming peripherals, consoles, and accessories delivered across Bangladesh. PS5, Xbox, gaming keyboards, headsets and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
