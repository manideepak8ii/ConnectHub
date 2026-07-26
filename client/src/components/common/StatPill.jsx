import { compactNumber } from "../../utils/formatters.js";

function StatPill({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
      <p className="text-lg font-bold text-white">{compactNumber(value)}</p>
      <p className="text-xs font-medium text-slate-400">{label}</p>
    </div>
  );
}

export default StatPill;
