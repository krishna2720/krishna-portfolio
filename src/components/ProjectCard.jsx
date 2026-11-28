import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, Maximize2 } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

export default function ProjectCard({ project, featured = false, index = 0 }) {
  const [open, setOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const shown = featured ? project.stack : project.stack.slice(0, 4);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <>
      <GlassCard
        tilt
        layout
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ delay: index * 0.06, type: "spring", stiffness: 120, damping: 18 }}
        className={`group flex cursor-pointer flex-col p-6 ${featured ? "md:p-7" : ""}`}
        onClick={() => setOpen(true)}
      >
        <div className="mb-3 flex items-center justify-between">
          <Badge tone={featured ? "emerald" : "slate"}>{featured ? "🔥 Flagship" : project.category}</Badge>
          <Maximize2 size={14} className="text-slate-500 transition-colors group-hover:text-cyan-400" />
        </div>
        <h3 className={`font-semibold text-white ${featured ? "text-xl" : "text-lg"}`}>{project.title}</h3>
        <p className={`mt-2 text-sm leading-relaxed text-slate-400 ${featured ? "" : "line-clamp-3"}`}>{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {shown.map((s) => <Badge key={s} tone="cyan">{s}</Badge>)}
          {!featured && project.stack.length > 4 && <Badge>+{project.stack.length - 4}</Badge>}
        </div>
        <div className="mt-auto flex gap-2 pt-5" onClick={(e) => e.stopPropagation()}>
          {project.live && <Button href={project.live} className="!px-3 !py-1.5 text-xs"><ExternalLink size={14} /> Live</Button>}
          {project.github && <Button href={project.github} variant="ghost" className="!px-3 !py-1.5 text-xs"><Github size={14} /> Code</Button>}
        </div>
      </GlassCard>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            role="dialog" aria-modal="true" aria-label={project.title}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-deep p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"><X size={20} /></button>
              </div>
              <p className="mt-3 text-slate-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{project.stack.map((s) => <Badge key={s} tone="cyan">{s}</Badge>)}</div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.live && <Button href={project.live}><ExternalLink size={16} /> Open live site</Button>}
                {project.github && <Button href={project.github} variant="ghost"><Github size={16} /> GitHub repo</Button>}
                {project.live && (
                  <Button variant="ghost" onClick={() => setShowPreview((v) => !v)}>{showPreview ? "Hide" : "Show"} live preview</Button>
                )}
              </div>
              {showPreview && project.live && (
                <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
                  <iframe src={project.live} title={`${project.title} preview`} loading="lazy" className="h-[360px] w-full bg-white" sandbox="allow-scripts allow-same-origin allow-forms" />
                  <p className="bg-white/5 px-3 py-1.5 text-[11px] text-slate-500">If the preview is blank, the site blocks embedding; use “Open live site”.</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
