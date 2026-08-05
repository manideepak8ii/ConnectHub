import { Activity, Flame, UserPlus } from "lucide-react";
import { emptyCollections } from "../../utils/appConfig.js";
import { compactNumber } from "../../utils/formatters.js";
import EmptyState from "../common/EmptyState.jsx";
import SectionHeader from "../common/SectionHeader.jsx";
import TrendingPanel from "../feed/TrendingPanel.jsx";
import Avatar from "../ui/Avatar.jsx";
import Button from "../ui/Button.jsx";
import GlassCard from "../ui/GlassCard.jsx";

function RailEmpty({ icon, title, description }) {
  return (
    <EmptyState
      icon={icon}
      title={title}
      description={description}
      compact
      className="border-0 bg-white/4 shadow-none"
    />
  );
}

function RightSidebar() {
  const { trendingTopics, suggestedUsers, recentActivity } = emptyCollections;

  return (
    <aside className="sticky top-0 hidden h-screen w-84 shrink-0 overflow-y-auto border-l border-slate-700/25 px-4 py-6 xl:block">
      <TrendingPanel topics={trendingTopics} className="" />

      <GlassCard className="mt-4 p-4">
        <SectionHeader title="Who to follow" eyebrow="Suggested" />
        {suggestedUsers.length === 0 ? (
          <RailEmpty
            icon={UserPlus}
            title="No suggestions"
            description="Recommendations will appear when real account data is available."
          />
        ) : (
          <div className="space-y-4">
            {suggestedUsers.map((user) => (
              <div key={user.id} className="flex items-center gap-3">
                <Avatar src={user.avatar} name={user.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-white">{user.name}</p>
                  <p className="truncate text-sm text-slate-400">
                    {compactNumber(user.followers)} followers
                  </p>
                </div>
                <Button variant="secondary" className="min-h-9 px-3 py-1.5">
                  Follow
                </Button>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <GlassCard className="mt-4 p-4">
        <SectionHeader title="Recent activity" eyebrow="Network" />
        {recentActivity.length === 0 ? (
          <RailEmpty
            icon={Activity}
            title="No activity"
            description="Network activity will populate after connected users begin interacting."
          />
        ) : (
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="rounded-2xl bg-slate-900/50 p-3 text-sm leading-6 text-slate-300">
                {activity.label}
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <GlassCard className="mt-4 p-4">
        <SectionHeader title="System status" eyebrow="Ready" />
        <div className="rounded-2xl border border-indigo-300/25 bg-indigo-300/10 p-4">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-300/20 text-indigo-100">
              <Flame className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-white">Client stable</p>
              <p className="text-sm text-slate-400">Connected UI. Live data can be added anytime.</p>
            </div>
          </div>
        </div>
      </GlassCard>
    </aside>
  );
}

export default RightSidebar;
