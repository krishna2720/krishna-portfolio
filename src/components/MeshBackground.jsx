import { useEffect, useRef } from "react";

/** Fixed ambient layer: blurred CSS glows + lightweight canvas mesh of drifting gradient orbs. */
export default function MeshBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["6,182,212", "16,185,129", "139,92,246"];
    let w, h, raf;
    const orbs = colors.map((c, i) => ({ c, x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.00018, vy: (Math.random() - 0.5) * 0.00018, r: 0.35 + i * 0.05 }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.width = innerWidth * dpr; h = canvas.height = innerHeight * dpr;
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const o of orbs) {
        if (!reduce) { o.x += o.vx * 16; o.y += o.vy * 16; if (o.x < 0 || o.x > 1) o.vx *= -1; if (o.y < 0 || o.y > 1) o.vy *= -1; }
        const R = o.r * Math.max(w, h);
        const g = ctx.createRadialGradient(o.x * w, o.y * h, 0, o.x * w, o.y * h, R);
        g.addColorStop(0, `rgba(${o.c},0.16)`); g.addColorStop(1, `rgba(${o.c},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-obsidian to-deep">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
    </div>
  );
}
