import { motion } from "framer-motion";

function IconButton({ icon: Icon, label, className = "", active = false, ...props }) {
  return (
    <motion.button
      whileHover={{ y: -1, scale: 1.04 }}
      whileTap={{ scale: 0.94 }}
      aria-label={label}
      title={label}
      className={[
        "focus-ring grid h-10 w-10 place-items-center rounded-xl border transition",
        active
          ? "border-indigo-300/45 bg-indigo-300/18 text-indigo-100"
          : "border-slate-500/30 bg-slate-900/45 text-slate-300 hover:border-slate-300/40 hover:bg-slate-800/55 hover:text-white",
        className,
      ].join(" ")}
      {...props}
    >
      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
    </motion.button>
  );
}

export default IconButton;
