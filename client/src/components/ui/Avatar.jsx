import { getInitials } from "../../utils/formatters.js";

function Avatar({ src, name, size = "md", ring = false }) {
  const sizes = {
    sm: "h-9 w-9 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-16 w-16 text-lg",
    xl: "h-28 w-28 text-3xl",
  };

  return (
    <div
      className={[
        "relative shrink-0 overflow-hidden rounded-full bg-slate-800 text-slate-100",
        "grid place-items-center border border-white/10",
        ring ? "p-0.5 bg-gradient-to-br from-cyan-300 via-emerald-300 to-rose-300" : "",
        sizes[size],
      ].join(" ")}
      aria-label={name}
    >
      {src ? (
        <img className="h-full w-full rounded-full object-cover" src={src} alt={name} />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
}

export default Avatar;
