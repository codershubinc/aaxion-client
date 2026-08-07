"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Folder, 
  Film, 
  Music, 
  Settings, 
  Cloud 
} from "lucide-react";

const navItems = [
  { name: "Explorer", href: "/explorer", icon: Folder },
  { name: "Movies", href: "/movies", icon: Film },
  { name: "Music", href: "/music", icon: Music },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800/80 flex flex-col justify-between shrink-0 h-screen sticky top-0">
      <div className="p-5">
        {/* LOGO BRANDING */}
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="p-2.5 bg-gradient-to-tr from-indigo-500 to-violet-600 rounded-xl shadow-lg border border-indigo-400/20">
            <Cloud className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold tracking-tight text-white text-base leading-none">Aaxion Cloud</h1>
            <span className="text-[11px] text-zinc-400 font-mono">Personal Storage</span>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-zinc-400"}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* SYSTEM FOOTER */}
      <div className="p-4 border-t border-zinc-800/60 m-2 rounded-xl bg-zinc-950/50">
        <div className="flex items-center gap-2.5 text-xs text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="truncate font-mono">Node Status: Online</span>
        </div>
      </div>
    </aside>
  );
}
