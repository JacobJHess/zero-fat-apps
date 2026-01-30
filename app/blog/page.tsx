import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Zero Fat Apps",
  description: "Thoughts, updates, and behind‑the‑scenes notes on building lean, fast, AI‑powered tools.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog | Zero Fat Apps",
    description: "Thoughts, updates, and behind‑the‑scenes notes on building lean, fast, AI‑powered tools.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Zero Fat Blog" 
        subtitle="Thoughts, updates, and behind‑the‑scenes notes on building lean, fast, AI‑powered tools."
        accent="#6B6B6B"
      />

      {/* Hero Image */}
      <div className="mt-16 mb-12 flex justify-center">
        <img
          src="/images/hero-main.png"
          alt="Zero Fat Apps Blog"
          className="w-full max-w-3xl opacity-95"
        />
      </div>

      <div className="w-full flex justify-center mb-12">
        <div className="w-24 h-1 bg-gradient-to-r from-black/10 via-black/40 to-black/10 rounded-full" />
      </div>

      <section className="pb-20 fade-in-up">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Card hover>
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
              <svg width="120" height="120" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5">
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <path d="M3 10h18" />
              </svg>
            </div>

            <span className="text-xs uppercase tracking-widest bg-zinc-900 text-white px-2 py-1 rounded relative z-10">
              Coming Soon
            </span>

            <h3 className="text-2xl font-semibold mt-4 mb-3 relative z-10 text-[#6B6B6B]">
              Introducing Zero Fat Apps
            </h3>

            <p className="text-zinc-600 text-sm mb-6 relative z-10">
              A deep dive into the philosophy behind building ultra‑lean, ultra‑fast AI utilities.
            </p>

            <button className="w-full py-2 border border-zinc-300 text-zinc-400 rounded cursor-not-allowed relative z-10">
              Not Published Yet
            </button>
          </Card>

          <Card hover>
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
              <svg width="120" height="120" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" />
              </svg>
            </div>

            <span className="text-xs uppercase tracking-widest bg-zinc-900 text-white px-2 py-1 rounded relative z-10">
              Coming Soon
            </span>

            <h3 className="text-2xl font-semibold mt-4 mb-3 relative z-10 text-[#6B6B6B]">
              Building Snap & Sense
            </h3>

            <p className="text-zinc-600 text-sm mb-6 relative z-10">
              Behind the scenes of designing a multi‑tool AI assistant with zero bloat.
            </p>

            <button className="w-full py-2 border border-zinc-300 text-zinc-400 rounded cursor-not-allowed relative z-10">
              Not Published Yet
            </button>
          </Card>
        </div>
      </section>

      <div className="w-full flex justify-center my-16">
        <div className="w-24 h-1 bg-gradient-to-r from-black/10 via-black/40 to-black/10 rounded-full" />
      </div>

      <section className="text-center pb-20">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-[#6B6B6B]">
          More Posts Coming Soon
        </h2>
        <p className="text-zinc-600 text-lg leading-relaxed">
          The Zero Fat Blog will cover product updates, design philosophy, AI workflows, and the journey of building a lean app studio.
        </p>
      </section>
    </div>
  );
}
