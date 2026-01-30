import FeatureGrid from './components/FeatureGrid';
import SectionDivider from './components/SectionDivider';
import Button from './components/Button';
import PageHeader from './components/PageHeader';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zero Fat Apps",
  description: "Precision-built tools for a leaner digital world",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Zero Fat Apps",
    description: "Precision-built tools for a leaner digital world",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  const features = [
    {
      title: "Geometric Structure",
      description: "Every interface is built on a strict grid system for clarity and predictability."
    },
    {
      title: "Utility‑First",
      description: "Each tool solves one problem with laser‑focused precision and zero bloat."
    },
    {
      title: "AI‑Enhanced",
      description: "Simple surfaces powered by intelligent engines that remove friction."
    },
    {
      title: "Instant Load",
      description: "No spinners, no delays — tools appear the moment you need them."
    },
    {
      title: "Minimal Cognitive Load",
      description: "Interfaces that disappear so the workflow becomes the experience."
    },
    {
      title: "Scalable Design",
      description: "A modular system that expands cleanly across apps and platforms."
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full pb-24 text-center fade-in">
        <PageHeader
          title="Precision‑Built Tools"
          subtitle="for a Leaner Digital World"
          accent="#6B6B6B"
        />

        <p className="text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed">
          Zero Fat Apps builds geometric, utility‑first tools engineered for clarity, speed, and
          frictionless workflows. No clutter. No noise. Just pure forward motion.
        </p>

        {/* Hero Image */}
        <div className="mt-16 flex justify-center">
          <img
            src="/images/hero-main.png"
            alt="Zero Fat Apps Hero"
            className="w-full max-w-3xl opacity-95"
          />
        </div>

        <div className="mt-10 flex justify-center gap-4">
          <Button variant="primary" href="/apps">
            Explore Apps
          </Button>
          <Button variant="secondary" href="/blog">
            Read the Blog
          </Button>
        </div>
      </section>

      <SectionDivider />

      {/* Geometric Feature Grid */}
      <section className="w-full mb-32 fade-in-up">
        <h2 className="text-3xl font-semibold text-center mb-12 text-[#6B6B6B]">
          The Zero Fat Framework
        </h2>
        <FeatureGrid features={features} />
      </section>

      <SectionDivider />

      {/* About Section */}
      <section className="w-full pb-32 text-center fade-in">
        <h2 className="text-3xl font-semibold text-[#6B6B6B]">
          A Philosophy of Precision
        </h2>
        <p className="mt-6 text-lg text-zinc-600 leading-relaxed max-w-4xl mx-auto">
          Zero Fat Apps is built on geometric clarity and ruthless simplicity.  
          Every pixel, every line, every interaction is intentional.  
          The result is software that feels engineered — not decorated.
        </p>
      </section>
    </div>
  );
}
