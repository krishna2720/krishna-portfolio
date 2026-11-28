import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Soft cursor-following glow (desktop / fine pointers only). */
export default function CursorGlow() {
  const x = useMotionValue(-400), y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 20 }), sy = useSpring(y, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e) => { x.set(e.clientX - 200); y.set(e.clientY - 200); };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,.12),transparent_65%)] md:block"
    />
  );
}
