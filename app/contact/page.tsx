import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Zero Fat Apps",
  description: "Get in touch with Zero Fat Apps.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Zero Fat Apps",
    description: "Get in touch with Zero Fat Apps.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Contact Us" 
        subtitle="Have a question or want to get in touch? Reach out to us."
        accent="#6B6B6B"
      />

      {/* Hero Image */}
      <div className="mt-16 mb-12 flex justify-center">
        <img
          src="/images/hero-main.png"
          alt="Contact Zero Fat Apps"
          className="w-full max-w-3xl opacity-95"
        />
      </div>

      <div className="max-w-md mx-auto border border-zinc-300 rounded-xl p-8 bg-white/60 mb-12">
        <p className="text-zinc-600 mb-4 text-center">
          Email us at:
        </p>
        <a
          href="mailto:hello@zerofatapps.com"
          className="text-xl font-semibold text-center block hover:text-zinc-600 transition text-[#6B6B6B]"
        >
          hello@zerofatapps.com
        </a>
      </div>

      <div className="text-center pb-20">
        <Button variant="secondary" href="/">
          ← Back to Home
        </Button>
      </div>
    </div>
  );
}
