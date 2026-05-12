import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Twitch", path: "/twitch" },
    { name: "Gallery", path: "/artworks" },
    { name: "Socials", path: "/social" },
    { name: "Credits", path: "/credit" },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl">
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full shadow-2xl flex justify-between items-center">
        {/* Logo / Name */}
        <Link
          to="/"
          className="text-text-moon font-display tracking-tighter hover:text-purple-300 transition-colors"
        >
          Zen<span className="text-purple-400">Neko</span>
        </Link>

        {/* Links */}
        <ul className="flex gap-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`relative text-xs uppercase tracking-[0.2em] transition-all duration-500 ${
                    isActive
                      ? "text-purple-300"
                      : "text-text-moon/50 hover:text-text-moon"
                  }`}
                >
                  {item.name}
                  {/* Aktiver Indikator (kleiner leuchtender Punkt) */}
                  {isActive && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full shadow-[0_0_8px_#a855f7]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Status Badge (Cozy Detail) */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full">
          <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
          <span className="text-[10px] text-purple-300 uppercase tracking-widest">
            Zen Zone
          </span>
        </div>
      </div>
    </nav>
  );
}
