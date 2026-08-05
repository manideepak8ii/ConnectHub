import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function BrandLogo({ compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="ConnectHub home">
      <motion.span
        whileHover={{ y: -1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="grid h-10 w-10 place-items-center rounded-2xl border border-slate-400/35 bg-slate-900/75 text-sm font-extrabold tracking-tight text-slate-100 shadow-lg shadow-slate-950/45"
      >
        CH
      </motion.span>
      {!compact ? (
        <span className="text-lg font-bold tracking-tight text-white">
          Connect<span className="text-gradient">Hub</span>
        </span>
      ) : null}
    </Link>
  );
}

export default BrandLogo;
