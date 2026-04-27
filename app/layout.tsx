import "./globals.css";
import type { Metadata } from "next";
import Nav from "@/components/shared/Nav";

export const metadata: Metadata = {
  title: "Hype Racer — Branded Game Prototype",
  description: "Working prototype of Hype Racer for Hype Energy. Game is functional; commercial layer is illustrative.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
