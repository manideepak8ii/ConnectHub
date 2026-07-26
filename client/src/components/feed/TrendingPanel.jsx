import { Flame } from "lucide-react";
import { compactNumber } from "../../utils/formatters.js";
import EmptyState from "../common/EmptyState.jsx";
import SectionHeader from "../common/SectionHeader.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import { RailSkeleton } from "../ui/Skeleton.jsx";

function TrendingPanel({ topics = [], isLoading = false, className = "xl:hidden" }) {
  return (
    <GlassCard className={`p-4 ${className}`}>
      <SectionHeader eyebrow="Explore" title="Trending now" />
      {isLoading ? <RailSkeleton /> : null}
      {!isLoading && topics.length === 0 ? (
        <EmptyState
          icon={Flame}
          title="No trends yet"
          description="Trending topics will appear after real activity is available."
          compact
          className="border-0 bg-white/4 shadow-none"
        />
      ) : null}
      {!isLoading && topics.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {topics.map((topic) => (
            <button
              type="button"
              key={topic.id}
              className="focus-ring flex items-center gap-3 rounded-2xl bg-white/6 p-3 text-left transition hover:bg-white/10"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-300/12 text-rose-100">
                <Flame className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-white">#{topic.label}</span>
                <span className="text-sm text-slate-400">{compactNumber(topic.posts)} posts</span>
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </GlassCard>
  );
}

export default TrendingPanel;
