/* eslint-disable react-hooks/purity */
// src/pages/Home.jsx
import Card from "../components/Card";

import { Link } from "react-router-dom";
import profil from "../assets/artworks/Nephico profil.png";
import art1 from "../assets/artworks/3513082-1.png";
import art2 from "../assets/artworks/vgen_nephico.png";
import art3 from "../assets/artworks/starting.jpg";
import art4 from "../assets/artworks/collab_with_Nellphy.png";
import art5 from "../assets/artworks/cutenekocitten.png";
import art6 from "../assets/artworks/happynewyear.png";
import art7 from "../assets/artworks/raven_ookami.jpg";
import art8 from "../assets/artworks/SCaryzombieneko.png";
import art9 from "../assets/artworks/Silvester_ookami.jpg";
import { LucideCircleArrowRight } from "lucide-react";

// Platzhalter-Daten (für Portfolio-Zwecke)
const allImages = [art1, art2, art3, art4, art5, art6, art7, art8, art9];

function Home() {
  const randomArts = [...allImages].sort(() => 0.5 - Math.random()).slice(0, 5);

  return (
    <div className="space-y-16 animate-in fade-in duration-1000">
      {/* 1. HERO SECTION: DER EMPFANG */}
      <section className="relative group bg-white/2 backdrop-blur-md rounded-[40px] p-10 md:p-16 overflow-hidden border border-white/10 shadow-2xl">
        {/* Magischer Hintergrund-Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full group-hover:bg-purple-500/20 transition-all duration-1000" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left">
          {/* Dein Avatar / Model Profilbild */}
          <div className="relative">
            <div className="absolute inset-0 bg-purple-400 blur-2xl opacity-20 animate-pulse" />
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-full border-2 border-purple-300/30 overflow-hidden relative z-10 p-2 bg-[#02040a]">
              <img
                src={profil}
                alt="Nephico Avatar"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          <div className="flex-1 space-y-6">
            <div className="space-y-2">
              <h2 className="text-purple-300 text-xs uppercase tracking-[0.5em] font-medium">
                Welcome to the Zen-Zone
              </h2>
              <h1 className="text-5xl md:text-6xl font-display text-text-moon tracking-tight">
                Konnichiwa, i am
                <span className="text-purple-300"> Nephico</span>.
              </h1>
            </div>
            <p className="text-text-moon/60 text-lg max-w-2xl font-light leading-relaxed">
              I´m a Cozy and chilled Neko Guy. He love to play/ stream and
              coding during my offtime.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              <a href="https://www.twitch.tv/nephico">
                <button className="bg-purple-500/20 hover:bg-purple-500/40 text-purple-200 border border-purple-500/30 px-8 py-3 rounded-full text-sm font-medium transition-all shadow-lg backdrop-blur-md">
                  My Twitch
                </button>
              </a>
              <a href="/about">
                <button className="bg-white/5 hover:bg-white/10 text-text-moon/70 border border-white/10 px-8 py-3 rounded-full text-sm font-medium transition-all">
                  about my lore
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TWITCH SEKTION: LIVE & HIGHLIGHTS */}
      {/* TWITCH LIVE BEREICH */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* LIVE STREAM (8 von 12 Spalten) */}
        <div className="lg:col-span-8 group">
          <Card className="bg-black/40 border-purple-500/30 p-0 overflow-hidden rounded-[40px] shadow-2xl h-full">
            <div className="aspect-video w-full h-full min-h-100">
              <iframe
                // Ersetze 'nephico' durch deinen echten Twitch-Namen!
                src="https://player.twitch.tv/?channel=nephico&parent=localhost&parent=deinedomain.de"
                allowFullScreen
                className="w-full h-full border-none shadow-[0_0_40px_rgba(168,85,247,0.15)]"
              />
            </div>
          </Card>
        </div>

        {/* LIVE CHAT (4 von 12 Spalten) */}
        <div className="lg:col-span-4 h-full min-h-112.5">
          <Card className="bg-white/2 backdrop-blur-xl border-white/10 p-4 rounded-[40px] h-full flex flex-col">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-xl font-display text-purple-300">
                Live Chat
              </h3>
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_#ef4444]" />
            </div>

            {/* Das Chat-Iframe */}
            <div className="grow rounded-3xl overflow-hidden border border-white/5 bg-black/20">
              <iframe
                // Ersetze auch hier 'nephico'
                src="https://www.twitch.tv/embed/nephico/chat?parent=localhost&parent=deinedomain.de&darkpopout"
                className="w-full h-full"
              />
            </div>

            <p className="text-[9px] text-text-moon/30 uppercase tracking-[0.3em] mt-4 text-center">
              Logge dich ein, um mitzuschreiben
            </p>
          </Card>
        </div>
      </section>

      {/* 3. MINI ART PREVIEW (Dezenter gehalten) */}
      <section className="space-y-8">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-display text-text-moon">
            Galerie Highlights
          </h2>
          <Link
            to="/artworks"
            className="text-[10px] text-purple-300 uppercase tracking-widest border-b border-purple-300/20 pb-1 hover:text-purple-100 transition-colors"
          >
            Show Gallery
          </Link>
        </div>

        <div className="flex flex-wrap gap-4">
          {randomArts.map((src, i) => (
            <div
              key={i}
              className="relative group w-32 h-32 md:w-44 md:h-44 overflow-hidden rounded-[30px] border border-white/10 shadow-xl"
            >
              <img
                src={src}
                alt="Random Artwork"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-in-out"
                onContextMenu={(e) => e.preventDefault()}
                style={{ userSelect: "none", WebkitUserDrag: "none" }}
              />
              {/* Weiches violettes Overlay beim Hover */}
              <div className="absolute inset-0 bg-linear-to-t from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL STRIPE (Home Integration) */}
      <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-8">
        {[
          { name: "Twitch", icon: "💜", url: "https://twitch.tv/Nephico" },
          {
            name: "Bluesky",
            icon: "🦋",
            url: "https://bsky.app/profile/nephico",
          },
          { name: "X/Twitter", icon: "🔹", url: "https://x.com/nephico" },
          { name: "Discord", icon: "💬", url: "#" },
        ].map((s) => (
          <a
            key={s.name}
            href={s.url}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/4 border border-white/10 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all duration-500 group shadow-lg"
          >
            <span className="text-sm group-hover:animate-bounce">{s.icon}</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-moon/40 group-hover:text-purple-200">
              {s.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Home;
