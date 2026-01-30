import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Zero Fat Apps",
  description: "Learn about Zero Fat Apps - lean, fast, AI-powered tools with zero bloat.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Zero Fat Apps",
    description: "Learn about Zero Fat Apps - lean, fast, AI-powered tools with zero bloat.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="About Zero Fat Apps" 
        subtitle="We build lean, fast, AI-powered tools with zero bloat."
        accent="#6B6B6B"
      />

      {/* Hero Image */}
      <div className="mt-16 mb-12 flex justify-center">
        <img
          src="/images/hero-main.png"
          alt="About Zero Fat Apps"
          className="w-full max-w-3xl opacity-95"
        />
      </div>
      
      <div className="max-w-3xl mx-auto">
        <div className="prose prose-zinc max-w-none">
          <h2 className="text-3xl font-semibold mt-12 mb-4 text-[#6B6B6B]">Our Mission</h2>
          <p className="text-zinc-600 text-lg leading-relaxed">
            Zero Fat Apps is dedicated to creating efficient, intelligent applications
            that solve real problems without unnecessary complexity.
          </p>
          
          <h2 className="text-3xl font-semibold mt-12 mb-4 text-[#6B6B6B]">What We Do</h2>
          <p className="text-zinc-600 text-lg leading-relaxed">
            We develop AI-powered tools that are fast, intuitive, and designed
            for humans who value efficiency and simplicity.
          </p>
        </div>

        <div className="mt-16 text-center pb-20">
          <Button variant="secondary" href="/">
            ← Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
