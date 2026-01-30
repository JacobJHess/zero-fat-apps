export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-300 bg-white py-12 mt-32">
      <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-4">
        <img
          src="/images/hero-footer-logo.png"
          alt="Zero Fat Apps Logo"
          className="w-[180px] opacity-90"
        />
        <p className="text-sm text-[#6B6B6B]">
          © {new Date().getFullYear()} Zero Fat Apps — Built with clarity, speed, and intention.
        </p>
        <div className="flex gap-6 text-sm text-[#6B6B6B]">
          <a href="/privacy" className="hover:text-black transition">Privacy</a>
          <a href="/terms" className="hover:text-black transition">Terms</a>
          <a href="/cookies" className="hover:text-black transition">Cookies</a>
          <a href="/sitemap" className="hover:text-black transition">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
