import { Metadata } from "next";
import { Settings } from "lucide-react";

export const metadata: Metadata = {
  title: "Settings | Aaxion Cloud",
  description: "Configure connection settings, anonymous upload tokens, and node options.",
};

export default function SettingsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/30">
      <div className="p-4 bg-zinc-500/10 border border-zinc-500/20 rounded-2xl mb-4 text-zinc-400">
        <Settings className="w-10 h-10" />
      </div>
      <h2 className="text-xl font-bold text-white mb-2">Server & Client Settings</h2>
      <p className="text-sm text-zinc-400 max-w-md">
        Configure Aaxion server IP, API endpoints, upload limits, and security tokens.
      </p>
    </div>
  );
}
