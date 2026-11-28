import { codingProfiles } from "../data/portfolioData";
import CodingProfileCard from "../components/CodingProfileCard";
import GlassCard from "../components/ui/GlassCard";
import SectionHeading from "../components/SectionHeading";

export default function CodingProfiles() {
  return (
    <section id="profiles" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Competitive programming & profiles" subtitle="Find me where I build, compete, and keep learning." />
        <GlassCard className="mb-6 flex flex-col items-center gap-1 overflow-hidden p-8 text-center">
          <div className="text-5xl font-extrabold md:text-6xl"><span className="text-gradient">1,800+</span></div>
          <div className="text-slate-300">Problems solved across platforms</div>
        </GlassCard>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {codingProfiles.map((p, i) => <CodingProfileCard key={p.name} profile={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
