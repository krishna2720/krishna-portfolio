import { heroStats } from "../data/portfolioData";
import GlassCard from "../components/ui/GlassCard";

export default function QuickStats() {
  return (
    <section aria-label="Highlights" className="px-6 pb-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3">
        {heroStats.map((s, i) => (
          <GlassCard key={s.label} tilt initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="p-5">
            <div className="text-2xl">{s.icon}</div>
            <div className="mt-2 text-2xl font-bold text-white md:text-3xl">
              <span className="text-gradient">
                {s.text || `${s.prefix || ""}${Number(s.value).toFixed(s.decimals || 0)}${s.suffix || ""}`}
              </span>
            </div>
            <div className="mt-1 text-sm font-medium text-slate-200">{s.label}</div>
            <div className="text-xs text-slate-500">{s.sub}</div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
