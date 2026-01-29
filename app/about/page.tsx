import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Zero Fat Apps",
  description: "Learn about Zero Fat Apps - lean, fast, AI-powered tools with zero bloat.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          About Zero Fat Apps
        </h1>
        <p className="text-zinc-600 text-lg mb-8">
          We build lean, fast, AI-powered tools with zero bloat.
        </p>
        
        <div className="prose prose-zinc max-w-none">
          <h2>Our Mission</h2>
          <p>
            Zero Fat Apps is dedicated to creating efficient, intelligent applications
            that solve real problems without unnecessary complexity.
          </p>
          
          <h2>What We Do</h2>
          <p>
            We develop AI-powered tools that are fast, intuitive, and designed
            for humans who value efficiency and simplicity.
          </p>
        </div>

        <div className="mt-16">
          <a
            href="/"
            className="inline-block px-6 py-3 border border-black rounded-md text-sm font-medium hover:bg-black hover:text-white transition"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </main>
  );
}
