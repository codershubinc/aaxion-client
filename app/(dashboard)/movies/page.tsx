import { Metadata } from "next";
import { Film } from "lucide-react";

export const metadata: Metadata = {
  title: "Movies & Series | Aaxion Cloud",
  description: "Stream movies and TV series directly from your personal storage node.",
};

export default function MoviesPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/30">
      <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl mb-4 text-indigo-400">
        <Film className="w-10 h-10" />
      </div>
      <h2 className="text-xl font-bold text-white mb-2">Movies & TV Series Library</h2>
      <p className="text-sm text-zinc-400 max-w-md">
        Stream high-definition movies and episodes directly from your Aaxion server node.
      </p>
    </div>
  );
}
