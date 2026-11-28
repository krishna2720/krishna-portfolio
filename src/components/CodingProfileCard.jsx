import { ArrowUpRight, Trophy, Code2, Github, Linkedin, Terminal, LayoutDashboard, Utensils } from "lucide-react";
import GlassCard from "./ui/GlassCard";

const icons = { "Codolio Dashboard": LayoutDashboard, LeetCode: Code2, Codeforces: Trophy, GeeksforGeeks: Terminal, CodeChef: Utensils, GitHub: Github, LinkedIn: Linkedin };
const tones = { cyan: "text-cyan-400", emerald: "text-emerald-400", violet: "text-violet-400", amber: "text-amber-400" };

export default function CodingProfileCard({ profile, index = 0 }) {
  const Icon = icons[profile.name] || Code2;
  return (
    <GlassCard
      as="a"
      href={profile.url} target="_blank" rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group flex items-center gap-4 p-5"
    >
      <span className={`rounded-xl border border-white/10 bg-white/5 p-2.5 ${tones[profile.color]}`}><Icon size={20} /></span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-white">{profile.name}</span>
        <span className="block truncate text-xs text-slate-400">{profile.stat}</span>
      </span>
      <ArrowUpRight size={16} className="text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-400" />
    </GlassCard>
  );
}
