import { useState, useMemo } from "react";
import { LayoutGroup, AnimatePresence } from "framer-motion";
import { projects, projectCategories } from "../data/portfolioData";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";

export default function Projects() {
  const [cat, setCat] = useState("All");
  const flagship = projects.filter((p) => p.tier === "flagship");
  const rest = useMemo(() => projects.filter((p) => p.tier !== "flagship" && (cat === "All" || p.category === cat)), [cat]);

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Projects" subtitle="Three flagship systems first, followed by ten-project showcase of specialized builds. Click any card for details and a live preview." />

        <div className="grid gap-5 lg:grid-cols-3">
          {flagship.map((p, i) => <ProjectCard key={p.id} project={p} featured index={i} />)}
        </div>

        <div className="mb-6 mt-14 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
          {projectCategories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${cat === c ? "border-cyan-500/50 bg-cyan-500/10 text-cyan-300" : "border-white/10 text-slate-400 hover:text-slate-200"}`}>
              {c}
            </button>
          ))}
        </div>

        <LayoutGroup>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {rest.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
            </AnimatePresence>
          </div>
        </LayoutGroup>
        {rest.length === 0 && <p className="mt-6 text-sm text-slate-500">No specialized projects in this category yet.</p>}
      </div>
    </section>
  );
}
