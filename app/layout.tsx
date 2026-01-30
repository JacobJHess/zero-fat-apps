import "./globals.css";
import Nav from "@/components/global/Nav";
import Footer from "@/components/global/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zero Fat Apps",
  description: "Precision-built tools for a leaner digital world",
  metadataBase: new URL("https://zerofatapps.com"),
  openGraph: {
    title: "Zero Fat Apps",
    description: "Precision-built tools for a leaner digital world",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative min-h-screen bg-white text-black antialiased">
        {/* Global Light Grid Background */}
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* Soft Purple Glow */}
        <div className="fixed top-40 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-300/30 blur-[160px] -z-10 pointer-events-none" />

        <Nav />

        {/* Page Content with consistent spacing */}
        <main className="pt-16">
          <div className="max-w-5xl mx-auto px-6">
            {children}
          </div>
        </main>

        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
