import { motion } from "framer-motion";

const variants = {
  primary: "bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 hover:shadow-[0_0_30px_-4px_rgba(6,182,212,.6)]",
  ghost: "border border-white/10 bg-white/[0.03] text-slate-200 hover:border-cyan-500/40 hover:bg-white/[0.06]",
  violet: "bg-violet-500/90 text-white hover:shadow-[0_0_30px_-4px_rgba(139,92,246,.7)]",
};

export default function Button({ href, variant = "primary", className = "", children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 ${variants[variant]} ${className}`;
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } };
  if (href)
    return (
      <motion.a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...motionProps} {...rest}>
        {children}
      </motion.a>
    );
  return <motion.button className={cls} {...motionProps} {...rest}>{children}</motion.button>;
}
