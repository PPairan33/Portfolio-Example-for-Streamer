import React, { useEffect, useState } from "react";
import Card from "../components/Card";

export default function Twitch() {
  const [stream, setStream] = useState(null);
  const [videos, setVideos] = useState([]);
  const [clips, setClips] = useState([]);
  const [gameNames, setGameNames] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const clientId = import.meta.env.VITE_TWITCH_CLIENT_ID;
  const accessToken = import.meta.env.VITE_TWITCH_ACCESS_TOKEN;
  const userId = import.meta.env.VITE_TWITCH_USER_ID;
  const channelName = import.meta.env.VITE_TWITCH_CHANNEL_NAME;

  useEffect(() => {
    const fetchTwitchData = async () => {
      try {
        setLoading(true);
        const headers = {
          "Client-ID": clientId,
          Authorization: `Bearer ${accessToken}`,
        };

        // 1. Abfrage: LIVE Status
        const streamResponse = await fetch(
          `https://api.twitch.tv/helix/streams?user_login=${channelName}`,
          { headers },
        );
        const streamResult = await streamResponse.json();
        setStream(streamResult.data?.[0] || null);

        // 2. Abfrage: VODs
        const videoResponse = await fetch(
          `https://api.twitch.tv/helix/videos?user_id=${userId}&first=3&type=archive`,
          { headers },
        );
        const videoResult = await videoResponse.json();
        const fetchedVideos = videoResult.data || [];
        setVideos(fetchedVideos);

        // 3. Abfrage: Clips
        const clipResponse = await fetch(
          `https://api.twitch.tv/helix/clips?broadcaster_id=${userId}&first=40`,
          { headers },
        );
        const clipsResult = await clipResponse.json();
        const fetchedClips = (clipsResult.data || [])
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 3);
        setClips(fetchedClips);

        // --- DYNAMISCHE GAME NAMES LOGIK (Jetzt im try-block) ---
        const allGameIds = [
          ...fetchedVideos.map((v) => v.game_id),
          ...fetchedClips.map((c) => c.game_id),
        ].filter((id) => id !== "");

        const uniqueGameIds = [...new Set(allGameIds)];

        if (uniqueGameIds.length > 0) {
          const gamesUrl = `https://api.twitch.tv/helix/games?${uniqueGameIds.map((id) => `id=${id}`).join("&")}`;
          const gamesResponse = await fetch(gamesUrl, { headers });
          const gamesResult = await gamesResponse.json();

          const mapping = {};
          gamesResult.data?.forEach((game) => {
            mapping[game.id] = game.name;
          });
          setGameNames(mapping);
        }

        setLoading(false);
      } catch (err) {
        console.error("Fehler beim Laden der Twitch-Daten:", err);
        setError(true);
        setLoading(false);
      }
    };

    fetchTwitchData();
  }, [clientId, accessToken, userId, channelName]);

  const formatThumbnail = (url) => {
    if (!url) return "";
    return url.replace("%{width}", "640").replace("%{height}", "360");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-text-moon">
        <div className="text-center space-y-4">
          <div className="text-4xl animate-bounce">☕</div>
          <p className="font-display">
            Suche nach meinem Kaffee (Lade Daten...)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* LIVE SECTION */}
      <section>
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <span className="text-accent-wine text-3xl">●</span> Live Status
        </h2>

        {stream ? (
          <Card className="border-accent-wine border-2 shadow-[0_0_20px_rgba(128,0,32,0.3)]">
            <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
              <iframe
                src={`https://player.twitch.tv/?channel=${channelName}&parent=${window.location.hostname}`}
                className="w-full h-full"
                allowFullScreen
              ></iframe>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-text-moon">
                  {stream.title}
                </h3>
                <p className="text-sm text-text-moon/60">{stream.game_name}</p>
              </div>
              <span className="bg-accent-wine px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                LIVE
              </span>
            </div>
          </Card>
        ) : (
          <Card className="opacity-80 text-center py-10 space-y-4">
            <div className="text-5xl">🌙</div>
            <h3 className="text-xl">Nephico ist gerade am Schlafen...</h3>
            <p className="text-text-moon/60 max-w-md mx-auto text-sm">
              Aktuell bin ich nicht live. Schau dir unten meine letzten
              Abenteuer an!
            </p>
            <a
              href={`https://twitch.tv/${channelName}`}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-accent-wine text-text-moon px-6 py-2 rounded-full hover:scale-105 transition-transform"
            >
              Zum Twitch Kanal
            </a>
          </Card>
        )}
      </section>

      {/* CLIPS SECTION */}
      <section>
        <h2 className="text-2xl mb-6">Neueste Clips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clips.map((clip) => (
            <a
              key={clip.id}
              href={clip.url}
              target="_blank"
              rel="noreferrer"
              className="group"
            >
              <Card className="p-0 overflow-hidden hover:border-text-moon/30 transition-all">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={clip.thumbnail_url}
                    alt={clip.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-medium line-clamp-2 text-text-moon group-hover:text-accent-wine transition-colors">
                    {clip.title}
                  </h4>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-[10px] text-accent-wine font-bold uppercase">
                      {gameNames[clip.game_id] || "Abenteuer"}
                    </span>
                    <span className="text-[10px] text-text-moon/50">
                      {new Date(clip.created_at).toLocaleDateString("de-DE")}
                    </span>
                  </div>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </section>

      {/* VOD SECTION */}
      <section>
        <h2 className="text-2xl mb-6">Vergangene Streams</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="group"
            >
              <Card className="p-0 overflow-hidden hover:border-text-moon/30 transition-all">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={formatThumbnail(video.thumbnail_url)}
                    alt={video.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-[10px]">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-medium line-clamp-2 text-text-moon">
                    {video.title}
                  </h4>
                  <p className="text-[10px] text-text-moon/50 mt-2">
                    {new Date(video.created_at).toLocaleDateString("de-DE")}
                  </p>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </section>

      {error && (
        <div className="text-accent-wine text-center p-4 bg-accent-wine/10 rounded-lg">
          Die Geister sind unruhig (API Fehler). Bitte später versuchen!
        </div>
      )}
    </div>
  );
}
