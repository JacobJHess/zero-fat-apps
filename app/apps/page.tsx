export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white px-6 py-20">

      {/* HERO */}
      <div className="relative max-w-4xl mx-auto text-center mb-32">

        {/* Background Grid */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#000 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Blurred Glow */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-black/5 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-6 leading-[0.9]">
            Zero Fat Blog
          </h1>

          <p className="text-lg md:text-xl text-zinc-600 max-w-xl mx-auto leading-snug">
            Thoughts, updates, and behind‑the‑scenes notes on building lean, fast, AI‑powered tools.
          </p>
        </div>
      </div>

      {/* GEOMETRIC DIVIDER */}
      <div className="w-full flex justify-center my-20">
        <div className="w-24 h-1 bg-gradient-to-r from-black/10 via-black/40 to-black/10 rounded-full" />
      </div>

      {/* BLOG GRID */}
      <section className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Placeholder Post */}
          <div className="border border-zinc-200 rounded-xl p-6 hover:shadow-sm transition relative overflow-hidden">

            {/* Illustration */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.05]">
              <svg width="120" height="120" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5">
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <path d="M3 10h18" />
              </svg>
            </div>

            <span className="text-xs uppercase tracking-widest bg-zinc-900 text-white px-2 py-1 rounded relative z-10">
              Coming Soon
            </span>

            <h3 className="text-2xl font-semibold mt-4 mb-3 relative z-10">
              Introducing Zero Fat Apps
            </h3>

            <p className="text-zinc-600 text-sm mb-6 relative z-10">
              A deep dive into the philosophy behind building ultra‑lean, ultra‑fast AI utilities.
            </p>

            <button className="w-full py-2 border border-zinc-300 text-zinc-400 rounded cursor-not-allowed relative z-10">
              Not Published Yet
            </button>
          </div>

          {/* Placeholder Post */}
          <div className="border border-zinc-200 rounded-xl p-6 hover:shadow-sm transition relative overflow-hidden">

            <div className="absolute inset-0 flex items-center justify-center opacity-[0.05]">
              <svg width="120" height="120" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" />
              </svg>
            </div>

            <span className="text-xs uppercase tracking-widest bg-zinc-900 text-white px-2 py-1 rounded relative z-10">
              Coming Soon
            </span>

            <h3 className="text-2xl font-semibold mt-4 mb-3 relative z-10">
              Building Snap & Sense
            </h3>

            <p className="text-zinc-600 text-sm mb-6 relative z-10">
              Behind the scenes of designing a multi‑tool AI assistant with zero bloat.
            </p>

            <button className="w-full py-2 border border-zinc-300 text-zinc-400 rounded cursor-not-allowed relative z-10">
              Not Published Yet
            </button>
          </div>

        </div>
      </section>

      {/* GEOMETRIC DIVIDER */}
      <div className="w-full flex justify-center my-32">
        <div className="w-24 h-1 bg-gradient-to-r from-black/10 via-black/40 to-black/10 rounded-full" />
      </div>

      {/* FUTURE POSTS */}
      <section className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
          More Posts Coming Soon
        </h2>

        <p className="text-zinc-600 text-lg leading-relaxed">
          The Zero Fat Blog will cover product updates, design philosophy, AI workflows, and the journey of building a lean app studio.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="mt-40 py-12 border-t border-zinc-200 text-center text-sm text-zinc-500">
        Developed by Zero Fat Apps — zerofatapps.com
      </footer>

    </main>
  );
}
