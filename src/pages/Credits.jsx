import React from "react";
import Card from "../components/Card";

const CONTRIBUTORS = [
  {
    name: "EldtrichVTube",
    role: "Lore Creator",
    desc: "Created my Lore",
    url: "https://x.com/Eldritch_VTube",
    pfp: "https://pbs.twimg.com/profile_images/1612867866352558080/O0Ave2W9_400x400.jpg", // Hier dein Import rein
    accent: "border-purple-500/30",
  },
  {
    name: "June Evergreem",
    role: "Live2D Rigging & Model Design",
    desc: "June created my Model and rigged it so i move thats to her!",
    url: "https://x.com/June_Evergreen",
    pfp: "https://pbs.twimg.com/profile_images/1962510296443981824/Yf5KrW35_400x400.jpg",
    accent: "border-blue-500/30",
  },
  {
    name: "Kurune",
    role: "Twitch Bagde ",
    desc: "Created my beautiful Twitch Bagdes",
    url: "#",
    pfp: "https://pbs.twimg.com/profile_images/2004981471006650368/AqqnB7lh_400x400.jpg",
    accent: "border-pink-500/30",
  },

  {
    name: "Auralist & Team",
    role: "Eye Banner ",
    desc: "Hat mein Augen perfekt in schale gebracht.",
    url: "https://vgen.co/auralist",
    pfp: "https://storage.vgen.co/uploads/2a4dc2c0-ea79-49c8-8460-d749aa051a94/avatars/2a1a0f97-2de9-45c1-8e06-9f74b7ca586e.webp",
    accent: "border-pink-500/30",
  },
  {
    name: "Noemi Lan | Visual Designer",
    role: "Streaming Panels ",
    desc: "My Panels rules by her",
    url: "https://vgen.co/noemi_lan459",
    pfp: "https://storage.vgen.co/uploads/372562f1-4b11-40de-9de9-3955b44d94c0/avatars/d2ffbd05-5f6e-4edb-8ff4-1a7afab0ff49.webp",
    accent: "border-pink-500/30",
  },
];

export default function Credits() {
  return (
    <div className="max-w-5xl mx-auto py-10 space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <header className="text-center space-y-4">
        <h1 className="text-5xl font-display text-text-moon tracking-widest uppercase">
          Credits
        </h1>
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-purple-500/20" />
          <p className="text-purple-300/60 text-[10px] tracking-[0.4em] uppercase italic">
            Amazing Creator behind the scenes
          </p>
          <span className="h-px w-10 bg-purple-500/20" />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CONTRIBUTORS.map((person, index) => (
          <a
            key={person.name}
            href={person.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <Card
              className={`h-full p-6 bg-white/2 backdrop-blur-xl border border-white/5 rounded-[40px] transition-all duration-500 group-hover:bg-white/5 group-hover:${person.accent} group-hover:shadow-[0_15px_30px_rgba(0,0,0,0.3)]`}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                {/* Profilbild mit Glow */}
                <div className="relative">
                  <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <img
                    src={person.pfp}
                    alt={person.name}
                    className="w-24 h-24 rounded-full object-cover border-2 border-white/10 group-hover:border-purple-400/50 transition-all duration-500 relative z-10"
                  />
                </div>

                <div className="space-y-1">
                  <h3 className="text-text-moon font-display text-xl tracking-wide">
                    {person.name}
                  </h3>
                  <p className="text-purple-300 text-[10px] uppercase tracking-widest font-bold">
                    {person.role}
                  </p>
                </div>

                <p className="text-text-moon/50 text-xs leading-relaxed font-light italic">
                  "{person.desc}"
                </p>

                <div className="pt-2 text-[10px] text-text-moon/30 uppercase tracking-[0.2em] group-hover:text-purple-300 transition-colors">
                  Portfolio ansehen →
                </div>
              </div>
            </Card>
          </a>
        ))}
      </div>

      <footer className="text-center pt-10">
        <p className="text-[9px] text-text-moon/20 uppercase tracking-[0.5em]">
          Website created by Nephico
        </p>
      </footer>
    </div>
  );
}
