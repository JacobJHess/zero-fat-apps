import type { Metadata } from "next";
import "../styles/globals.css";
import "../styles/utilities.css";

export const metadata: Metadata = {
  title: "Zero Fat Apps",
  description: "Lean, fast, minimal Android utility apps."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
