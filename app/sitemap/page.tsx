import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sitemap | Zero Fat Apps",
  description: "Sitemap for Zero Fat Apps.",
  alternates: {
    canonical: "/sitemap",
  },
  openGraph: {
    title: "Sitemap | Zero Fat Apps",
    description: "Sitemap for Zero Fat Apps.",
    url: "/sitemap",
    type: "website",
  },
};

export default function SitemapPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Sitemap" 
        subtitle="Navigate through Zero Fat Apps."
        accent="#6B6B6B"
      />

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="border border-zinc-300 rounded-lg p-6 bg-white/60">
          <h2 className="text-xl font-semibold mb-4 text-[#6B6B6B]">Main Pages</h2>
          <ul className="space-y-2">
            <li>
              <a href="/" className="text-zinc-600 hover:text-black transition">
                Home
              </a>
            </li>
            <li>
              <a href="/apps" className="text-zinc-600 hover:text-black transition">
                Apps
              </a>
            </li>
            <li>
              <a href="/blog" className="text-zinc-600 hover:text-black transition">
                Blog
              </a>
            </li>
            <li>
              <a href="/about" className="text-zinc-600 hover:text-black transition">
                About
              </a>
            </li>
            <li>
              <a href="/contact" className="text-zinc-600 hover:text-black transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="border border-zinc-300 rounded-lg p-6 bg-white/60">
          <h2 className="text-xl font-semibold mb-4 text-[#6B6B6B]">Legal</h2>
          <ul className="space-y-2">
            <li>
              <a href="/privacy" className="text-zinc-600 hover:text-black transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="text-zinc-600 hover:text-black transition">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="/cookies" className="text-zinc-600 hover:text-black transition">
                Cookie Policy
              </a>
            </li>
            <li>
              <a href="/accessibility" className="text-zinc-600 hover:text-black transition">
                Accessibility
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center pb-20">
        <Button variant="secondary" href="/">
          ← Back to Home
        </Button>
      </div>
    </div>
  );
}
