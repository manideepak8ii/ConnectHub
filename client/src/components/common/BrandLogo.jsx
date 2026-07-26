import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function BrandLogo({ compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="ConnectHub home">
      <motion.span
        animate={{ rotate: [0, -8, 0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 via-emerald-300 to-rose-300 text-slate-950 shadow-lg shadow-cyan-500/20"
      >
        <Sparkles className="h-5 w-5" aria-hidden="true" />
      </motion.span>
      {!compact ? (
        <span className="text-lg font-extrabold tracking-normal text-white">
          Connect<span className="text-gradient">Hub</span>
        </span>
      ) : null}
    </Link>
  );
}

export default BrandLogo;
