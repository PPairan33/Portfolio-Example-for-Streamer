import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Twitch", path: "/twitch" },
  { name: "Artworks", path: "/artworks" },
  { name: "About Me", path: "/about" },
  { name: "Socials", path: "/social" },
  { name: "Credits", path: "/credit" },
];

function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#02040a] flex flex-col relative overflow-x-hidden selection:bg-purple-500/30">
      {/* 1. GLOBALER HINTERGRUND-VIBE (Nebel-Effekte) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] bg-purple-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-indigo-900/10 blur-[120px] rounded-full" />
      </div>

      {/* 2. SCHWEBENDER HEADER (Glassmorphism) */}
      <header className="sticky top-6 z-50 px-4">
        <nav className="max-w-4xl mx-auto bg-white/2 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center justify-between transition-all duration-500">
          {/* Logo / Zen Neko */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-full bg-purple-400/20 flex items-center justify-center text-purple-200 border border-purple-400/30 shadow-[0_0_15px_rgba(168,85,247,0.2)] group-hover:scale-110 transition-transform">
              ☯
            </div>
            <span className="font-display text-lg text-text-moon tracking-tighter hidden sm:block">
              Nephico<span className="text-purple-400/80">Portfolio</span>
            </span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-1 sm:gap-4">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-500 
                    ${
                      isActive
                        ? "text-purple-200 bg-purple-500/10 border border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]"
                        : "text-text-moon/40 hover:text-text-moon hover:bg-white/5"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {/* 3. MAIN CONTENT (Sanfter Abstand zum Header) */}
      <main className="grow relative z-10 pt-12">
        <div className="max-w-7xl mx-auto px-6 py-12 w-full">{children}</div>
      </main>

      {/* 4. FOOTER (Minimalistisch & Transparent) */}
      <footer className="relative z-10 py-12 text-center">
        <div className="w-12 h-px bg-white/5 mx-auto mb-6" />
        <p className="text-[10px] text-text-moon/20 tracking-[0.5em] uppercase hover:opacity-100 transition-opacity">
          🌙 {new Date().getFullYear()} | @ Designed By Nephico 🌙
        </p>
      </footer>
    </div>
  );
}

export default Layout;
