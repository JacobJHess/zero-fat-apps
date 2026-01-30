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
      title: "Grids, Not Guesses",
      description: "Every surface is locked to a strict geometric grid so interactions feel inevitable, not improvised."
    },
    {
      title: "One Job, Done Perfectly",
      description: "Each app is a single-purpose instrument — no side quests, no feature creep, no bloat."
    },
    {
      title: "Simple Outside, Intelligent Inside",
      description: "Calm, minimal interfaces powered by AI that quietly removes friction from real workflows."
    },
    {
      title: "Instant, Or It’s Broken",
      description: "Tools load in a blink and stay out of your way. No spinners. No waiting. No drama."
    },
    {
      title: "Low Cognitive Load by Design",
      description: "Layouts that disappear so your attention stays on the work, not the interface."
    },
    {
      title: "Modular and Ready to Scale",
      description: "A shared design and system backbone that extends cleanly across products, platforms, and future tools."
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full pb-24 pt-8 fade-in">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <PageHeader
              title="Zero Fat Apps"
              subtitle="Precision-built tools for a leaner digital world."
              accent="#6B6B6B"
            />

            <p className="mt-6 text-lg text-zinc-600 max-w-xl leading-relaxed">
              A focused ecosystem of geometric, utility-first tools engineered for clarity, speed, and
              frictionless workflows. No clutter. No noise. Just software that moves as fast as you think.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button variant="primary" href="/apps">
                Explore the Apps
              </Button>
              <Button variant="secondary" href="/blog">
                Read How We Build
              </Button>
            </div>

            <p className="mt-4 text-sm text-zinc-500">
              Built on strict grids, minimal surfaces, and worker-first principles — every pixel has a job.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-6 border border-zinc-200 rounded-2xl pointer-events-none" />
              <div className="absolute -top-6 -left-6 h-10 w-10 border border-zinc-300 rounded-lg" />
              <div className="absolute -bottom-6 -right-6 h-12 w-12 border border-zinc-300 rounded-xl" />
              <img
                src="/images/hero-main.png"
                alt="Zero Fat Apps Hero"
                className="relative w-full rounded-2xl shadow-sm bg-white/60 backdrop-blur-sm border border-zinc-200"
              />
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Framework / Value Proposition Section */}
      <section className="w-full py-24 fade-in-up">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#6B6B6B]">
                The Zero Fat Framework
              </h2>
              <p className="mt-4 text-zinc-600 max-w-xl leading-relaxed">
                A shared system that keeps every app aligned: geometric grids, ruthless simplicity, and
                interfaces that respect your time and attention.
              </p>
            </div>
            <div className="text-sm text-zinc-500 max-w-sm">
              Designed to scale across products without losing sharpness. Every new tool plugs into the same
              structural backbone — no redesigns, no drift.
            </div>
          </div>

          <FeatureGrid features={features} />
        </div>
      </section>

      <SectionDivider />

      {/* About / Philosophy Section */}
      <section className="w-full py-24 fade-in">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#6B6B6B]">
              A Philosophy of Precision
            </h2>
            <p className="mt-6 text-lg text-zinc-600 leading-relaxed">
              Zero Fat Apps is built on geometric clarity and ruthless simplicity. Every pixel, every line,
              every interaction is intentional. Nothing is decorative. Everything is structural.
            </p>
            <p className="mt-4 text-lg text-zinc-600 leading-relaxed">
              The goal is not to impress you with interfaces — it’s to make them disappear. What remains is
              pure workflow: fast, predictable, and quietly powerful.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl border border-dashed border-zinc-300 pointer-events-none" />
            <div className="grid grid-cols-2 gap-4 text-sm text-zinc-600">
              <div className="p-4 rounded-xl border border-zinc-200 bg-white/60 backdrop-blur-sm">
                <div className="text-xs font-semibold tracking-wide text-zinc-500 mb-1">
                  DESIGN PRINCIPLE
                </div>
                <div className="font-medium text-zinc-800">
                  Geometry first, aesthetics second.
                </div>
                <p className="mt-2">
                  Layouts are solved with grids and ratios before color, texture, or motion ever enter the room.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-zinc-200 bg-white/60 backdrop-blur-sm">
                <div className="text-xs font-semibold tracking-wide text-zinc-500 mb-1">
                  PRODUCT PRINCIPLE
                </div>
                <div className="font-medium text-zinc-800">
                  Tools, not platforms.
                </div>
                <p className="mt-2">
                  Each release is a sharp, standalone instrument — not a sprawling ecosystem that demands your life.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-zinc-200 bg-white/60 backdrop-blur-sm">
                <div className="text-xs font-semibold tracking-wide text-zinc-500 mb-1">
                  EXPERIENCE PRINCIPLE
                </div>
                <div className="font-medium text-zinc-800">
                  Friction is a bug.
                </div>
                <p className="mt-2">
                  If something feels slow, confusing, or noisy, it gets redesigned or removed. No sentimental features.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-zinc-200 bg-white/60 backdrop-blur-sm">
                <div className="text-xs font-semibold tracking-wide text-zinc-500 mb-1">
                  FUTURE PRINCIPLE
                </div>
                <div className="font-medium text-zinc-800">
                  Built to extend.
                </div>
                <p className="mt-2">
                  Every decision considers the next app, the next pattern, the next constraint — so nothing paints us in a corner.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
