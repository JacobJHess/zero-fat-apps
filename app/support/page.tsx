import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support | Zero Fat Apps",
  description: "Support and help for Zero Fat Apps.",
  alternates: {
    canonical: "/support",
  },
  openGraph: {
    title: "Support | Zero Fat Apps",
    description: "Support and help for Zero Fat Apps.",
    url: "/support",
    type: "website",
  },
};

export default function SupportPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Support" 
        subtitle="We're here to help."
        accent="#6B6B6B"
      />

      {/* Hero Image */}
      <div className="mt-16 mb-12 flex justify-center">
        <img
          src="/images/hero-main.png"
          alt="Support Zero Fat Apps"
          className="w-full max-w-3xl opacity-95"
        />
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white/60 border border-zinc-300 rounded-lg p-8 text-center mb-12">
          <h2 className="text-2xl font-semibold text-[#6B6B6B] mb-4">Need Help?</h2>
          <p className="text-zinc-600 mb-6">
            For support, please reach out to us at:
          </p>
          <a href="mailto:hello@zerofatapps.com" className="text-lg font-semibold text-[#6B6B6B] hover:text-black transition">
            hello@zerofatapps.com
          </a>
        </div>

        <div className="text-center pb-20">
          <Button variant="secondary" href="/">
            ← Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
