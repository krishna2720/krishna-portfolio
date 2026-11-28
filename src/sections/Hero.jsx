import { ArrowDown, ArrowUpRight, Code2, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { profile } from "../data/portfolioData";
import Button from "../components/ui/Button";
import ProfileAvatar from "../components/ui/ProfileAvatar";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.35fr_0.85fr]">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3.5 py-2 text-xs font-medium tracking-wide text-cyan-200">
            <Sparkles size={14} className="text-cyan-300" />
            SOFTWARE ENGINEERING · JIIT NOIDA
          </div>
          <h1 className="text-5xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl">
            Hi, I&apos;m
            <span className="mt-2 block text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-xl font-semibold leading-snug text-slate-100 md:text-2xl">
            I turn ambitious ideas into intelligent, production-ready software.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">{profile.headline}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-200">
              <Code2 size={14} /> 1,800+ problems solved
            </span>
            <span className="rounded-full border border-amber-400/20 bg-amber-400/[0.06] px-3 py-1.5 text-xs font-medium text-amber-200">LeetCode Knight</span>
            <span className="rounded-full border border-violet-400/20 bg-violet-400/[0.06] px-3 py-1.5 text-xs font-medium text-violet-200">IEEE IC3 2026</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-cyan-400" />{profile.location}</span>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-white"><Phone size={14} className="text-emerald-400" />{profile.phone}</a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-white"><Mail size={14} className="text-violet-400" />{profile.email}</a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>Explore my work <ArrowDown size={16} /></Button>
            <Button variant="ghost" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>Let&apos;s connect <ArrowUpRight size={16} /></Button>
          </div>
        </div>

        <div className="relative flex justify-center py-8 md:py-0">
          <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-cyan-500/10 blur-[90px] md:h-96 md:w-96" />
          <div className="relative">
            <ProfileAvatar size={280} />
            <div className="absolute -bottom-2 -right-5 rounded-2xl border border-white/10 bg-obsidian/90 px-4 py-3 shadow-xl backdrop-blur-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Currently building</p>
              <p className="mt-1 text-sm font-semibold text-white">AI · Full-stack · Systems</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
