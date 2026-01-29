import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Zero Fat Apps",
  description: "Privacy policy for Zero Fat Apps - how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          Privacy Policy
        </h1>
        <p className="text-zinc-500 text-sm mb-12">
          Last updated: {new Date().toLocaleDateString()}
        </p>
        
        <div className="prose prose-zinc max-w-none">
          <h2>Introduction</h2>
          <p>
            Zero Fat Apps ("we", "our", or "us") respects your privacy and is committed
            to protecting your personal data.
          </p>
          
          <h2>Data Collection</h2>
          <p>
            We collect minimal data necessary to provide our services. This may include
            usage data, device information, and content you provide to our applications.
          </p>
          
          <h2>Data Usage</h2>
          <p>
            We use collected data to improve our services, provide support, and enhance
            user experience. We do not sell your personal data to third parties.
          </p>
          
          <h2>Data Security</h2>
          <p>
            We implement appropriate security measures to protect your data from
            unauthorized access, alteration, or destruction.
          </p>
          
          <h2>Contact</h2>
          <p>
            If you have questions about this privacy policy, please contact us through
            our website.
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
