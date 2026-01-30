import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search | Zero Fat Apps",
  description: "Search Zero Fat Apps.",
  alternates: {
    canonical: "/search",
  },
  openGraph: {
    title: "Search | Zero Fat Apps",
    description: "Search Zero Fat Apps.",
    url: "/search",
    type: "website",
  },
};

export default function SearchPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Search" 
        subtitle="Find what you're looking for."
        accent="#6B6B6B"
      />

      {/* Hero Image */}
      <div className="mt-16 mb-12 flex justify-center">
        <img
          src="/images/hero-main.png"
          alt="Search Zero Fat Apps"
          className="w-full max-w-3xl opacity-95"
        />
      </div>

      <div className="max-w-3xl mx-auto text-center pb-20">
        <p className="text-zinc-600 text-lg mb-8">
          Search functionality coming soon.
        </p>
        <Button variant="secondary" href="/">
          ← Back to Home
        </Button>
      </div>
    </div>
  );
}
