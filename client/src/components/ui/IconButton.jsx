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
          ? "border-cyan-300/40 bg-cyan-300/15 text-cyan-100"
          : "border-white/10 bg-white/6 text-slate-300 hover:bg-white/10 hover:text-white",
        className,
      ].join(" ")}
      {...props}
    >
      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
    </motion.button>
  );
}

export default IconButton;
