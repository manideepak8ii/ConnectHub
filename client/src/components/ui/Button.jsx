import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-200",
  secondary:
    "border border-white/10 bg-white/8 text-slate-100 hover:border-cyan-200/40 hover:bg-white/12",
  ghost: "text-slate-300 hover:bg-white/8 hover:text-white",
  danger:
    "border border-rose-400/30 bg-rose-500/10 text-rose-100 hover:bg-rose-500/18",
};

function Button({
  children,
  className = "",
  icon: Icon,
  variant = "primary",
  type = "button",
  ...props
}) {
  return (
    <motion.button
      whileHover={{ y: -1, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      className={[
        "focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2",
        "text-sm font-semibold transition disabled:opacity-50",
        variants[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
    </motion.button>
  );
}

export default Button;
