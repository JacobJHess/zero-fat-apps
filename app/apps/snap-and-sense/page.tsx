import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Snap and Sense | Zero Fat Apps",
  description: "AI-powered image recognition and analysis tool. Snap a photo and get instant insights.",
};

export default function SnapAndSensePage() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Snap and Sense
          </h1>
          <p className="text-zinc-600 text-lg">
            AI-powered image recognition and analysis
          </p>
        </div>

        <div className="prose prose-zinc max-w-none mb-16">
          <h2>Features</h2>
          <ul>
            <li>Instant image recognition using advanced AI</li>
            <li>Detailed object detection and classification</li>
            <li>Scene understanding and context analysis</li>
            <li>Fast processing with accurate results</li>
          </ul>

          <h2>How It Works</h2>
          <p>
            Simply snap a photo or upload an image, and Snap and Sense will analyze
            it using state-of-the-art computer vision technology to provide you with
            detailed insights about what's in the image.
          </p>

          <h2>Use Cases</h2>
          <p>
            Perfect for identifying objects, understanding scenes, cataloging items,
            and getting quick information about your visual world.
          </p>
        </div>

        <div className="flex gap-4 justify-center mb-16">
          <a
            href="#"
            className="inline-block px-8 py-4 bg-black text-white rounded-md text-sm font-medium hover:bg-zinc-800 transition"
          >
            Coming Soon
          </a>
        </div>

        <div className="text-center">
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
