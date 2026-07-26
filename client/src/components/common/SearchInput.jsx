import { Search } from "lucide-react";

function SearchInput({ placeholder = "Search ConnectHub", className = "" }) {
  return (
    <label
      className={[
        "focus-within:border-cyan-200/40 focus-within:bg-white/10",
        "flex h-11 items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4",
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
