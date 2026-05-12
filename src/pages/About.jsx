import React from "react";
import Card from "../components/Card";

import vtuberModelImg from "../assets/artworks/nephi_model.png";
import characterSheetImg from "../assets/artworks/charakter_sheet.png";

export default function About() {
  const charDetails = [
    { label: "Spezies", value: "Neko" },
    { label: "Age", value: "33" },
    { label: "Size", value: "1,70m" },
    { label: "Speciality", value: "Tattoo / Comfy / Cozzy / Aura" },
    { label: "Rigged by", value: "June-Evergreen" },
    { label: "Model design By", value: "June-Evergreen" },
  ];

  const likes = [
    "Fresh brewd Coffee",
    "Quite Space",
    "Japanese Meals",
    "Japanische Culture",
  ];
  const dislikes = ["Tea", "Water", "Unknown Food", "Really loud Discussion"];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 text-text-moon font-light">
      {/* HEADER */}
      <header className="text-center space-y-3 pb-8 mb-12 border-b border-white/5">
        <h1 className="text-5xl font-display tracking-widest text-text-moon uppercase">
          Secrets about <span className="text-accent-wine">Nephico</span>
        </h1>
        <p className="text-accent-wine text-xs uppercase tracking-[0.3em]">
          Cozy-chilled Neko
        </p>
      </header>

      {/* HAUPT-BEREICH: 12-SPALTEN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* LINKE SEITE: MODEL (5 von 12 Spalten) */}
        <div className="lg:col-span-5 flex justify-start relative group">
          {/* Sanfter Glow-Effekt im Hintergrund */}
          <div className="absolute inset-0 bg-accent-wine/10 blur-[100px] rounded-full group-hover:bg-accent-wine/15 transition-all duration-1000" />

          <img
            src={vtuberModelImg}
            alt="Nephico Full-Body Model"
            className="relative z-10 w-full h-auto max-w-120 object-contain drop-shadow-[0_10px_40px_rgba(0,0,0,0.4)] group-hover:scale-[1.02] transition-transform duration-700"
          />
        </div>

        {/* RECHTE SEITE: DETAILS & LORE (7 von 12 Spalten) */}
        <div className="lg:col-span-7 space-y-10">
          {/* A. STECKBRIEF GRID (2 Spalten für mehr Platz) */}
          <div className="grid grid-cols-2 gap-4">
            {charDetails.map((detail, index) => (
              <Card
                key={index}
                className="bg-primary-dark/30 border-white/5 p-6 hover:border-accent-wine/40 transition-all duration-300"
              >
                <p className="text-[10px] text-accent-wine uppercase tracking-widest mb-1 font-bold">
                  {detail.label}
                </p>
                <p className="text-sm text-text-moon/90">{detail.value}</p>
              </Card>
            ))}
          </div>

          {/* B. LORE KARTE */}
          <Card className="bg-primary-dark/60 border-white/10 p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-accent-wine/40" />
            <h3 className="text-2xl font-display text-text-moon mb-6 flex items-center gap-3">
              <span className="text-accent-wine">☯</span> Meine Lore
            </h3>
            <div className="text-text-moon/70 text-sm leading-relaxed space-y-4">
              <p>
                Geboren aus dem ersten Strahl des Vollmonds, der auf einen
                cremeweißen Yōkai-Kater fiel, wanderte Nephico viele Äonen durch
                die Geisterwelt. Doch die Hektik der Welt ließ ihn keine Ruhe
                finden.
              </p>
              <p>
                Er suchte nach einem Ort der Stille, an dem sich Magie und Logik
                verbinden. So erschuf er das "Zen-Zimmer", einen digitalen
                Rückzugsort zwischen den Welten. Hier webt er nun aus
                Sternenlicht und sauberen Code-Zeilen neue Realitäten.
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* CHARACTER SHEET SEKTION */}
      <section className="mt-20 space-y-6">
        <h2 className="text-2xl font-display text-text-moon tracking-wide flex items-center gap-4">
          Visual Reference <span className="h-px flex-1 bg-white/5" />
        </h2>
        <Card className="p-3 bg-bg-alt/10 border-white/5 group overflow-hidden">
          <div className="relative rounded-lg overflow-hidden border border-white/10 group-hover:border-accent-wine/40 transition-colors">
            <div
              className="absolute inset-0 z-10 select-none"
              onContextMenu={(e) => {
                e.preventDefault();
                alert("Referenzblatt © Zen Neko 🐾");
              }}
            />
            <img
              src={characterSheetImg}
              alt="Nephico Character Sheet"
              className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
              style={{ userSelect: "none", WebkitUserDrag: "none" }}
            />
          </div>
        </Card>
      </section>

      {/* LIKES & DISLIKES */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 pt-10 border-t border-white/5">
        <Card className="bg-white/5 border-none p-8">
          <h3 className="text-accent-wine text-lg font-display mb-6">
            💚 Likes
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {likes.map((like) => (
              <span
                key={like}
                className="px-4 py-1.5 bg-white/5 text-text-moon text-xs rounded-full border border-white/10 hover:border-accent-wine/50 transition-all"
              >
                {like}
              </span>
            ))}
          </div>
        </Card>

        <Card className="bg-white/5 border-none p-8 opacity-90">
          <h3 className="text-accent-wine text-lg font-display mb-6">
            🚫 Dislikes
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {dislikes.map((dislike) => (
              <span
                key={dislike}
                className="px-4 py-1.5 bg-white/5 text-text-moon/60 text-xs rounded-full border border-white/10 hover:border-accent-wine/30 transition-all"
              >
                {dislike}
              </span>
            ))}
          </div>
        </Card>
      </section>

      {/* FOOTER */}
      <footer className="text-center pt-16 border-t border-white/5 opacity-30 text-[9px] uppercase tracking-[0.4em]">
        © Design: June-Evergreen | Model Artist: June-Evergreen
      </footer>
    </div>
  );
}
