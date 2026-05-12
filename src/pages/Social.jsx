import React from "react";
import Card from "../components/Card";

const SOCIAL_LINKS = [
  {
    name: "Twitch",
    url: "https://twitch.tv/nephico",
    icon: "💜",
    desc: "Live-Streams & Chill",
    color: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]",
    accent: "text-purple-400",
  },
  {
    name: "X / Twitter",
    url: "https://x.com/nephico",
    icon: "🔹",
    desc: "Updates & Artworks",
    color: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]",
    accent: "text-blue-400",
  },
  {
    name: "Bluesky",
    url: "https://bsky.app/profile/nephico",
    icon: "🦋",
    desc: "Alternative Updates & Artworks ",
    color: "group-hover:shadow-[0_0_30px_rgba(14,165,233,0.25)]",
    accent: "text-sky-400",
  },
  {
    name: "Discord",
    url: "#",
    icon: "💬",
    desc: "My Discord Server",
    color: "group-hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]",
    accent: "text-indigo-400",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/nephico",
    icon: "📸",
    desc: "Life & Vibes",
    color: "group-hover:shadow-[0_0_30_rgba(244,63,94,0.2)]",
    accent: "text-rose-400",
  },
];

export default function Socials() {
  return (
    <div className="max-w-3xl mx-auto py-10 space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Header Bereich */}
      <header className="text-center space-y-4">
        <h1 className="text-5xl font-display text-text-moon tracking-widest uppercase">
          Socials
        </h1>
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-white/10" />
          <p className="text-purple-300/60 text-[10px] tracking-[0.4em] uppercase">
            Stay in Contact
          </p>
          <span className="h-px w-10 bg-white/10" />
        </div>
      </header>

      {/* Social List */}
      <div className="grid grid-cols-1 gap-5">
        {SOCIAL_LINKS.map((social, index) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative block transition-all duration-500`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <Card
              className={`p-6 bg-white/3 backdrop-blur-xl border border-white/5 rounded-[35px] flex items-center gap-6 transition-all duration-700 group-hover:bg-white/[0.07] group-hover:border-white/20 ${social.color}`}
            >
              {/* Icon Sphere */}
              <div className="w-16 h-16 rounded-3xl bg-[#02040a] border border-white/5 flex items-center justify-center text-3xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner">
                {social.icon}
              </div>

              {/* Text Info */}
              <div className="flex-1">
                <h3
                  className={`font-display text-2xl tracking-wide group-hover:translate-x-1 transition-transform duration-500`}
                >
                  {social.name}
                </h3>
                <p className="text-text-moon/40 text-[11px] uppercase tracking-widest mt-1 font-light">
                  {social.desc}
                </p>
              </div>

              {/* Arrow Indicator */}
              <div
                className={`text-2xl opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500 pr-4 ${social.accent}`}
              >
                →
              </div>
            </Card>
          </a>
        ))}
      </div>
    </div>
  );
}
