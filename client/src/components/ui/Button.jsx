import { motion } from "framer-motion";

const variants = {
  primary:
    "border border-indigo-300/35 bg-indigo-300 text-slate-950 shadow-lg shadow-indigo-950/30 hover:bg-indigo-200",
  secondary:
    "border border-slate-500/30 bg-slate-900/45 text-slate-100 hover:border-slate-300/45 hover:bg-slate-800/55",
  ghost: "text-slate-300 hover:bg-slate-800/55 hover:text-white",
  danger:
    "border border-rose-300/35 bg-rose-400/12 text-rose-100 hover:bg-rose-400/20",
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
