import { Metadata } from "next";
import { Music } from "lucide-react";

export const metadata: Metadata = {
  title: "Music Player | Aaxion Cloud",
  description: "Listen to your music library and tracks stored on your server.",
};

export default function MusicPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/30">
      <div className="p-4 bg-violet-500/10 border border-violet-500/20 rounded-2xl mb-4 text-violet-400">
        <Music className="w-10 h-10" />
      </div>
      <h2 className="text-xl font-bold text-white mb-2">Music Player & Stats</h2>
      <p className="text-sm text-zinc-400 max-w-md">
        Stream audio tracks, manage playlists, and view playback statistics.
      </p>
    </div>
  );
}
