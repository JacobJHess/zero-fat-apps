export default function Nav() {
  return (
    <nav className="w-full border-b border-zinc-300 bg-white/80 backdrop-blur-sm fixed top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <img
            src="/images/hero-footer-logo.png"
            alt="Zero Fat Apps Logo"
            className="w-[32px]"
          />
          <span className="font-semibold tracking-tight text-[#6B6B6B]">
            Zero Fat Apps
          </span>
        </a>

        <div className="flex items-center gap-6 font-medium text-[#6B6B6B]">
          <a href="/" className="hover:text-black transition">Home</a>
          <a href="/apps" className="hover:text-black transition">Apps</a>
          <a href="/blog" className="hover:text-black transition">Blog</a>
          <a href="/about" className="hover:text-black transition">About</a>
          <a href="/contact" className="hover:text-black transition">Contact</a>
          <a href="/privacy" className="hover:text-black transition">Privacy</a>
          <a href="/terms" className="hover:text-black transition">Terms</a>
        </div>
      </div>
    </nav>
  );
}
