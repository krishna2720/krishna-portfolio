import { Award, ExternalLink } from "lucide-react";
import { certifications, moocs } from "../data/portfolioData";
import GlassCard from "../components/ui/GlassCard";
import SectionHeading from "../components/SectionHeading";

function Row({ title, sub, url, i }) {
  return (
    <GlassCard as="a" href={url} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -3 }} className="group flex items-center gap-3 p-4">
      <Award size={18} className="shrink-0 text-amber-400" />
      <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-white">{title}</span>{sub && <span className="block text-xs text-slate-500">{sub}</span>}</span>
      <ExternalLink size={14} className="text-slate-500 group-hover:text-cyan-400" />
    </GlassCard>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Certifications & scorecards" subtitle="HackerRank certificates, MERN bootcamp, and NPTEL / MOOC scorecards." />
        <div className="grid gap-4 md:grid-cols-3">{certifications.map((c, i) => <Row key={c.title} title={c.title} sub={c.issuer} url={c.url} i={i} />)}</div>
        <h3 className="mb-4 mt-10 text-lg font-semibold text-white">NPTEL / MOOC scorecards</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{moocs.map((m, i) => <Row key={m.title} title={m.title} sub="NPTEL / MOOC" url={m.url} i={i} />)}</div>
      </div>
    </section>
  );
}
