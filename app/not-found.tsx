import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Zero Fat Apps",
  description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight mb-4">
          404
        </h1>
        <p className="text-xl text-zinc-600 mb-8">
          Page not found
        </p>
        <a
          href="/"
          className="inline-block px-8 py-4 bg-black text-white rounded-md text-sm font-medium hover:bg-zinc-800 transition"
        >
          Go Home
        </a>
      </div>
    </main>
  );
}
