import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/portfolioData";
import useScrollSpy from "../hooks/useScrollSpy";

export default function Navbar() {
  const active = useScrollSpy(navLinks.map((l) => l.id));
  const [open, setOpen] = useState(false);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className="fixed inset-x-0 top-4 z-50 mx-auto w-[min(94%,960px)]"
    >
      <nav className="flex items-center justify-between rounded-2xl border border-white/10 bg-obsidian/60 px-4 py-2.5 backdrop-blur-xl">
        <button onClick={() => go("home")} className="font-mono text-sm font-semibold text-gradient">
          {profile.name.split(" ")[0].toLowerCase()}.dev
        </button>
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id} className="relative">
              <button
                onClick={() => go(l.id)}
                className={`relative z-10 rounded-lg px-3 py-1.5 text-sm transition-colors ${active === l.id ? "text-white" : "text-slate-400 hover:text-slate-200"}`}
              >
                {l.label}
              </button>
              {active === l.id && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-white/10" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
            </li>
          ))}
        </ul>
        <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="mt-2 grid gap-1 rounded-2xl border border-white/10 bg-obsidian/90 p-2 backdrop-blur-xl md:hidden"
          >
            {navLinks.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className={`w-full rounded-lg px-3 py-2 text-left text-sm ${active === l.id ? "bg-white/10 text-white" : "text-slate-400"}`}>
                  {l.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
