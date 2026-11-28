import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Mail, Phone, MapPin, Send } from "lucide-react";
import { profile } from "../data/portfolioData";
import { copyToClipboard } from "../services/clipboard";
import GlassCard from "../components/ui/GlassCard";
import Button from "../components/ui/Button";
import SectionHeading from "../components/SectionHeading";

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;
const inputCls = "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-500/50";

export default function Contact() {
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const show = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(null), 2400); }, []);
  const copyEmail = async () => show((await copyToClipboard(profile.email)) ? "Email copied to clipboard" : "Copy failed. Select and copy manually.");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(form) });
        if (!res.ok) throw new Error("bad response");
        show("Message sent. I'll reply soon.");
        setForm({ name: "", email: "", message: "" });
      } else {
        // No backend configured: open the visitor's mail client with the message prefilled.
        const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${form.name}`)}&body=${body}`;
      }
    } catch { show("Couldn't send. Please email me directly."); }
    finally { setSending(false); }
  };

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title="Contact" subtitle="Open to SDE, full-stack and AI engineering roles. Let's talk." />
        <div className="grid gap-6 md:grid-cols-2">
          <GlassCard className="space-y-5 p-6">
            <button onClick={copyEmail} className="group flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-colors hover:border-cyan-500/40">
              <Mail className="text-cyan-400" size={18} />
              <span className="flex-1 text-sm text-slate-200">{profile.email}</span>
              <Copy size={15} className="text-slate-500 group-hover:text-cyan-400" />
            </button>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-sm text-slate-300 hover:text-white"><Phone size={18} className="text-emerald-400" />{profile.phone}</a>
            <p className="flex items-center gap-3 text-sm text-slate-300"><MapPin size={18} className="text-violet-400" />{profile.location}</p>
          </GlassCard>

          <GlassCard as="form" onSubmit={submit} className="space-y-3 p-6">
            <input required className={inputCls} placeholder="Your name" value={form.name} onChange={set("name")} aria-label="Your name" />
            <input required type="email" className={inputCls} placeholder="Your email" value={form.email} onChange={set("email")} aria-label="Your email" />
            <textarea required rows={4} className={inputCls} placeholder="How can I help?" value={form.message} onChange={set("message")} aria-label="Message" />
            <Button type="submit" disabled={sending} className="w-full"><Send size={16} />{sending ? "Sending…" : "Send message"}</Button>
          </GlassCard>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div role="status" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-xl border border-emerald-500/30 bg-deep/95 px-4 py-2.5 text-sm text-emerald-300 shadow-xl backdrop-blur-xl">
            <Check size={16} />{toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
