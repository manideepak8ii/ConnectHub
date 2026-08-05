import { motion } from "framer-motion";
import { Plus, Radio } from "lucide-react";
import EmptyState from "../common/EmptyState.jsx";
import Avatar from "../ui/Avatar.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import Skeleton from "../ui/Skeleton.jsx";

function Stories({ stories = [], isLoading = false }) {
  if (isLoading) {
    return (
      <GlassCard className="p-4">
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex min-w-20 flex-col items-center gap-2 p-2">
              <Skeleton className="h-16 w-16 rounded-full" />
              <Skeleton className="h-3 w-12" />
            </div>
          ))}
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="overflow-hidden p-4">
      {stories.length === 0 ? (
        <EmptyState
          icon={Radio}
          title="No active stories"
          description="Stories from people you follow will appear here once your network is connected."
          compact
          className="border-0 bg-transparent shadow-none"
        />
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-1">
          <button
            type="button"
            className="focus-ring flex min-w-20 flex-col items-center gap-2 rounded-2xl p-2 text-sm text-slate-300 transition hover:bg-slate-800/45"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full border border-dashed border-indigo-300/45 bg-indigo-300/14 text-indigo-100">
              <Plus className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-semibold">Create</span>
          </button>

          {stories.map((story, index) => (
            <motion.button
              key={story.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              type="button"
              className="focus-ring flex min-w-20 flex-col items-center gap-2 rounded-2xl p-2 text-sm transition hover:bg-slate-800/45"
            >
              <span className={`rounded-full bg-gradient-to-br p-0.5 ${story.accent}`}>
                <Avatar src={story.avatar} name={story.name} size="lg" />
              </span>
              <span className="max-w-20 truncate font-semibold text-slate-200">{story.name}</span>
            </motion.button>
          ))}
        </div>
      )}
    </GlassCard>
  );
}

export default Stories;
