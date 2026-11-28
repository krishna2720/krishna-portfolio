import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { skills } from "../data/portfolioData";
import GlassCard from "../components/ui/GlassCard";
import Badge from "../components/ui/Badge";
import SectionHeading from "../components/SectionHeading";

const tones = ["cyan", "violet", "emerald", "amber", "cyan", "emerald"];
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const pop = { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } };

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Technical skills" subtitle="Agentic AI, RAG, full-stack engineering and core CS fundamentals." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((cat, i) => {
            const Icon = Icons[cat.icon] || Icons.Code2;
            return (
              <GlassCard key={cat.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-lg border border-white/10 bg-white/5 p-2 text-cyan-400"><Icon size={18} /></span>
                  <h3 className="font-semibold text-white">{cat.title}</h3>
                </div>
                <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-wrap gap-1.5">
                  {cat.items.map((s) => <motion.span key={s} variants={pop}><Badge tone={tones[i]}>{s}</Badge></motion.span>)}
                </motion.div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
