import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Fashion Assistant | Zero Fat Apps",
  description: "Your AI-powered personal stylist. Get outfit recommendations and fashion advice tailored to you.",
};

export default function PersonalFashionAssistantPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Personal Fashion Assistant
          </h1>
          <p className="text-zinc-600 text-lg">
            Your AI-powered personal stylist
          </p>
        </div>

        <div className="prose prose-zinc max-w-none mb-16">
          <h2>Features</h2>
          <ul>
            <li>Personalized outfit recommendations based on your style</li>
            <li>AI-powered fashion advice and styling tips</li>
            <li>Virtual wardrobe organization</li>
            <li>Occasion-based outfit suggestions</li>
            <li>Color coordination and pattern matching</li>
          </ul>

          <h2>How It Works</h2>
          <p>
            Upload photos of your clothing items, and your Personal Fashion Assistant
            will help you create perfect outfits, suggest new combinations, and provide
            expert fashion advice tailored to your personal style and preferences.
          </p>

          <h2>Use Cases</h2>
          <p>
            Perfect for planning daily outfits, special occasion styling, wardrobe
            organization, and discovering new ways to wear what you already own.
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
