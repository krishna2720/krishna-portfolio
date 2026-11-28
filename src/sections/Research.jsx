import { BookOpenCheck } from "lucide-react";
import { research } from "../data/portfolioData";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import SectionHeading from "../components/SectionHeading";

export default function Research() {
  return (
    <section id="research" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Research & publications" />
        <GlassCard initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative overflow-hidden p-8 md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
          <Badge tone="violet">IEEE</Badge>
          <h3 className="mt-4 flex items-start gap-3 text-2xl font-bold text-white md:text-3xl"><BookOpenCheck className="mt-1 shrink-0 text-violet-400" />{research.title}</h3>
          <p className="mt-3 text-slate-400">{research.venue}</p>
          <div className="mt-6"><Button href={research.pdf} variant="violet">Read the paper (PDF)</Button></div>
        </GlassCard>
      </div>
    </section>
  );
}
