import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zero Fat Apps | Lean, Fast, AI-Powered Tools",
  description: "Zero bloat. Zero clutter. Just lean, fast, AI-powered tools designed for humans who value efficiency.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#000 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-black/5 blur-[160px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.05]">
            Zero Fat Apps
          </h1>
          <p className="text-xl md:text-2xl text-zinc-600 mb-12 max-w-2xl mx-auto">
            Lean, fast, AI-powered tools with zero bloat.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/apps/snap-and-sense"
              className="px-8 py-4 bg-black text-white rounded-md text-sm font-medium hover:bg-zinc-800 transition"
            >
              Explore Apps
            </a>
            <a
              href="/about"
              className="px-8 py-4 border border-black rounded-md text-sm font-medium hover:bg-black hover:text-white transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* APPS SHOWCASE */}
      <section className="py-32 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center">
            Our Apps
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <a
              href="/apps/snap-and-sense"
              className="bg-white p-8 rounded-lg border border-zinc-200 hover:border-black transition group"
            >
              <h3 className="text-2xl font-bold mb-3 group-hover:text-zinc-600 transition">
                Snap and Sense
              </h3>
              <p className="text-zinc-600">
                AI-powered image recognition and analysis. Snap a photo and get instant insights.
              </p>
            </a>
            
            <a
              href="/apps/snap-extract"
              className="bg-white p-8 rounded-lg border border-zinc-200 hover:border-black transition group"
            >
              <h3 className="text-2xl font-bold mb-3 group-hover:text-zinc-600 transition">
                Snap Extract
              </h3>
              <p className="text-zinc-600">
                Extract text and data from images instantly with AI-powered OCR technology.
              </p>
            </a>
            
            <a
              href="/apps/personal-fashion-assistant"
              className="bg-white p-8 rounded-lg border border-zinc-200 hover:border-black transition group"
            >
              <h3 className="text-2xl font-bold mb-3 group-hover:text-zinc-600 transition">
                Personal Fashion Assistant
              </h3>
              <p className="text-zinc-600">
                Your AI-powered personal stylist. Get outfit recommendations tailored to you.
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-zinc-600 mb-10">
            Discover tools designed for efficiency and simplicity.
          </p>
          <a
            href="/blog"
            className="inline-block px-8 py-4 border border-black rounded-md text-sm font-medium hover:bg-black hover:text-white transition"
          >
            Read Our Blog
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-zinc-200">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-6 text-sm text-zinc-500">
          <div>
            © {new Date().getFullYear()} Zero Fat Apps. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="/about" className="hover:text-black transition">About</a>
            <a href="/blog" className="hover:text-black transition">Blog</a>
            <a href="/privacy" className="hover:text-black transition">Privacy</a>
            <a href="/terms" className="hover:text-black transition">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}