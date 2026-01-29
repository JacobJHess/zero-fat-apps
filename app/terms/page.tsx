import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Zero Fat Apps",
  description: "Terms of service for Zero Fat Apps applications and services.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          Terms of Service
        </h1>
        <p className="text-zinc-500 text-sm mb-12">
          Last updated: {new Date().toLocaleDateString()}
        </p>
        
        <div className="prose prose-zinc max-w-none">
          <h2>Agreement to Terms</h2>
          <p>
            By accessing or using Zero Fat Apps services, you agree to be bound by
            these Terms of Service.
          </p>
          
          <h2>Use License</h2>
          <p>
            We grant you a limited, non-exclusive, non-transferable license to use
            our applications for personal or commercial purposes, subject to these terms.
          </p>
          
          <h2>User Responsibilities</h2>
          <p>
            You are responsible for maintaining the security of your account and for
            all activities that occur under your account.
          </p>
          
          <h2>Prohibited Uses</h2>
          <p>
            You may not use our services for any illegal purpose or in violation of
            any applicable laws or regulations.
          </p>
          
          <h2>Limitation of Liability</h2>
          <p>
            Zero Fat Apps shall not be liable for any indirect, incidental, special,
            consequential, or punitive damages resulting from your use of our services.
          </p>
          
          <h2>Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Continued use of
            our services constitutes acceptance of updated terms.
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
