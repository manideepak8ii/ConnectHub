import { motion } from "framer-motion";

function GlassCard({ children, className = "", hover = false, as = "div" }) {
  const Component = hover ? motion[as] : as;
  const motionProps = hover
    ? {
        whileHover: { y: -3, scale: 1.005 },
        transition: { duration: 0.2, ease: "easeOut" },
      }
    : {};

  return (
    <Component className={["glass-surface rounded-3xl", className].join(" ")} {...motionProps}>
      {children}
    </Component>
  );
}

export default GlassCard;
