import { Search } from "lucide-react";

function SearchInput({ placeholder = "Search ConnectHub", className = "" }) {
  return (
    <label
      className={[
        "focus-within:border-slate-300/45 focus-within:bg-slate-900/70",
        "flex h-11 items-center gap-3 rounded-2xl border border-slate-500/30 bg-slate-900/50 px-4",
        "text-sm text-slate-400 transition",
        className,
      ].join(" ")}
    >
      <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
      <input
        className="w-full bg-transparent text-slate-100 outline-none placeholder:text-slate-500"
        type="search"
        placeholder={placeholder}
      />
    </label>
  );
}

export default SearchInput;
