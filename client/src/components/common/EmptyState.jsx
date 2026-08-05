import { motion } from "framer-motion";
import Button from "../ui/Button.jsx";
import GlassCard from "../ui/GlassCard.jsx";

function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionIcon,
  onAction,
  compact = false,
  className = "",
}) {
  return (
    <GlassCard
      className={[
        "relative overflow-hidden text-center",
        compact ? "p-4" : "p-8 sm:p-10",
        className,
      ].join(" ")}
    >
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-slate-300/35 to-transparent" />
      {Icon ? (
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className={[
            "mx-auto grid place-items-center rounded-2xl border border-slate-500/30",
            "bg-slate-900/55 text-slate-200",
            compact ? "h-11 w-11" : "h-14 w-14",
          ].join(" ")}
        >
          <Icon className={compact ? "h-5 w-5" : "h-6 w-6"} aria-hidden="true" />
        </motion.span>
      ) : null}
      <h3 className={["font-extrabold text-white", compact ? "mt-3 text-base" : "mt-5 text-xl"].join(" ")}>
        {title}
      </h3>
      <p className={["mx-auto text-slate-400", compact ? "mt-1 text-sm leading-5" : "mt-2 max-w-md text-sm leading-6"].join(" ")}>
        {description}
      </p>
      {actionLabel ? (
        <Button icon={actionIcon} onClick={onAction} className={compact ? "mt-4" : "mt-6"}>
          {actionLabel}
        </Button>
      ) : null}
    </GlassCard>
  );
}

export default EmptyState;
