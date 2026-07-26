import { motion } from "framer-motion";
import { PenLine } from "lucide-react";

function FloatingActionButton() {
  return (
    <motion.button
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      type="button"
      aria-label="Create post"
      title="Create post"
      className="focus-ring fixed bottom-24 right-5 z-30 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 via-emerald-300 to-rose-300 text-slate-950 shadow-2xl shadow-cyan-500/25 lg:bottom-8 lg:right-8"
    >
      <PenLine className="h-5 w-5" aria-hidden="true" />
    </motion.button>
  );
}

export default FloatingActionButton;
