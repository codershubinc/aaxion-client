"use client";

import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export function Header() {
  const auth = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800/80 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 py-1.5 px-3 rounded-full text-xs text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono max-w-[200px] truncate">{auth.apiUrl || "http://localhost:8080"}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={auth.handleLogout}
          className="flex items-center gap-1.5 bg-red-950/40 hover:bg-red-950/80 border border-red-800/40 hover:border-red-800/80 text-red-300 font-semibold py-2 px-4 rounded-xl text-xs transition-all cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </header>
  );
}
