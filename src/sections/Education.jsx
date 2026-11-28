import { motion } from "framer-motion";
import { FileText, GraduationCap, Users } from "lucide-react";
import { education } from "../data/portfolioData";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import SectionHeading from "../components/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Education" subtitle="Academic timeline with verified marksheets." />
        <div className="relative space-y-6 border-l border-white/10 pl-8">
          {education.map((e, i) => (
            <motion.div key={e.degree} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
              <span className="absolute -left-[41px] top-6 h-4 w-4 rounded-full border-2 border-cyan-400 bg-obsidian shadow-[0_0_12px_rgba(6,182,212,.7)]" />
              <GlassCard className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-white"><GraduationCap size={18} className="text-cyan-400" />{e.degree}</h3>
                  <span className="font-mono text-xs text-slate-400">{e.period}</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">{e.school}</p>
                <p className="mt-2 text-sm font-semibold text-emerald-400">{e.score}</p>
                {e.extra && <p className="mt-2 flex items-center gap-2 text-sm text-slate-300"><Users size={14} className="text-violet-400" />{e.extra}</p>}
                {e.marksheet && <div className="mt-4"><Button href={e.marksheet} variant="ghost" className="!px-3 !py-1.5 text-xs"><FileText size={14} /> View marksheet</Button></div>}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
