import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
