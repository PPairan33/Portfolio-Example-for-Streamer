import React from "react";
import Card from "../components/Card";

{
  /* Img imports bleiben gleich */
}
import art1 from "../assets/artworks/3513082-1.png";
import art2 from "../assets/artworks/vgen_nephico.png";
import art3 from "../assets/artworks/starting.jpg";
import art4 from "../assets/artworks/collab_with_Nellphy.png";
import art5 from "../assets/artworks/cutenekocitten.png";
import art6 from "../assets/artworks/happynewyear.png";
import art7 from "../assets/artworks/raven_ookami.jpg";
import art8 from "../assets/artworks/SCaryzombieneko.png";
import art9 from "../assets/artworks/Silvester_ookami.jpg";

const ARTWORKS = [
  { id: 1, title: "New-Years outfit", src: art1, category: "Profile" },
  { id: 2, title: "Chill in Bed", src: art2, category: "Postcard" },
  {
    id: 3,
    title: "Chill in my Town with my Cat",
    src: art3,
    category: "Twitch",
  },
  { id: 4, title: "NeNeSquad is Back", src: art4, category: "Collab" },
  { id: 5, title: "NeNeSquad is Back", src: art5, category: "First-Model" },
  { id: 6, title: "NeNeSquad is Back", src: art6, category: "Neko-Butler" },
  { id: 7, title: "NeNeSquad is Back", src: art7, category: "Ookami-Bulter" },
  { id: 8, title: "NeNeSquad is Back", src: art8, category: "Ookami-Bulter" },
  { id: 9, title: "NeNeSquad is Back", src: art9, category: "Ookami-Bulter" },
];

export default function Artworks() {
  const handleContextMenu = (e) => {
    e.preventDefault();
    alert("Diese Kunstwerke sind geistiges Eigentum von Nephico!");
  };

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* HEADER - Jetzt im schwebenden Cozy Style */}
      <header className="text-center space-y-4">
        <h1 className="text-5xl font-display text-text-moon tracking-widest uppercase">
          Meine Artworks
        </h1>
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-8 bg-purple-500/30" />
          <p className="text-purple-300/60 max-w-2xl text-xs tracking-[0.3em] uppercase italic">
            Mit Liebe erstellt • Urheberrechtlich geschützt
          </p>
          <span className="h-px w-8 bg-purple-500/30" />
        </div>
      </header>

      {/* MASONRY GRID MIT ANIMATIONEN */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
        {ARTWORKS.map((art, index) => (
          <div
            key={art.id}
            className="break-inside-avoid group relative animate-in fade-in zoom-in-95 duration-700"
            style={{ animationDelay: `${index * 150}ms` }} // Jedes Bild erscheint leicht versetzt
          >
            <Card className="p-3 bg-white/2 backdrop-blur-md border-white/5 rounded-[40px] group-hover:border-purple-500/30 transition-all duration-700 shadow-xl group-hover:shadow-purple-500/10">
              {/* IMAGE CONTAINER MIT SCHUTZ */}
              <div
                className="relative overflow-hidden rounded-4xl bg-black/20"
                onContextMenu={handleContextMenu}
              >
                <img
                  src={art.src}
                  alt={art.title}
                  className="w-full h-auto object-cover transition-transform duration-[2s] ease-out group-hover:scale-110 grayscale-15 group-hover:grayscale-0"
                  style={{ userSelect: "none", WebkitUserDrag: "none" }}
                />

                {/* UNSICHTBARES OVERLAY (Schutz) */}
                <div className="absolute inset-0 z-10" />

                {/* HOVER INFO - Jetzt mit weichem Gradient-Vibe */}
                <div className="absolute inset-0 bg-linear-to-t from-purple-900/80 via-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-6 text-center z-20">
                  <span className="text-purple-300 text-3xl mb-3 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                    ✧
                  </span>
                  <h3 className="text-text-moon font-display text-lg tracking-wide translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    {art.title}
                  </h3>
                  <p className="text-[9px] text-purple-200/50 mt-2 uppercase tracking-[0.4em]">
                    © Zen Neko
                  </p>
                </div>
              </div>

              {/* DETAILS UNTEN */}
              <div className="mt-4 px-3 flex justify-between items-center">
                <span className="text-[10px] text-text-moon/30 uppercase tracking-[0.2em] font-light">
                  {art.category}
                </span>
                {/* Kleiner leuchtender Indikator */}
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500/0 group-hover:bg-purple-500/50 transition-all duration-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* FOOTER HINWEIS */}
      <footer className="text-center py-10 opacity-20 text-[10px] tracking-[0.5em] uppercase">
        Ende der Galerie
      </footer>
    </div>
  );
}
