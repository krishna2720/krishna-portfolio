import { useState } from "react";
import { profile } from "../../data/portfolioData";

/** Dual-layer glowing frame: rotating conic ring + blurred aura. Falls back to initials. */
export default function ProfileAvatar({ size = 220 }) {
  const [failed, setFailed] = useState(false);
  const initials = profile.name.split(" ").map((n) => n[0]).join("");
  return (
    <div className="relative animate-float" style={{ width: size, height: size }}>
      <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-cyan-500/40 via-emerald-500/20 to-violet-500/40 blur-2xl" />
      <div className="absolute -inset-[3px] animate-spinSlow rounded-full bg-[conic-gradient(from_0deg,#06b6d4,#10b981,#8b5cf6,#06b6d4)]" />
      <div className="absolute inset-0 rounded-full bg-obsidian p-1.5">
        <div className="h-full w-full overflow-hidden rounded-full border border-white/10 bg-slate-900">
          {failed ? (
            <div className="flex h-full w-full items-center justify-center text-5xl font-bold text-gradient">{initials}</div>
          ) : (
            <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" onError={() => setFailed(true)} />
          )}
        </div>
      </div>
    </div>
  );
}
