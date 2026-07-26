import { UserPlus } from "lucide-react";
import { compactNumber } from "../../utils/formatters.js";
import EmptyState from "../common/EmptyState.jsx";
import SectionHeader from "../common/SectionHeader.jsx";
import Avatar from "../ui/Avatar.jsx";
import Button from "../ui/Button.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import { RailSkeleton } from "../ui/Skeleton.jsx";

function SuggestedUsers({ users = [], isLoading = false }) {
  return (
    <GlassCard className="p-4 xl:hidden">
      <SectionHeader eyebrow="Network" title="Suggested users" />
      {isLoading ? <RailSkeleton /> : null}
      {!isLoading && users.length === 0 ? (
        <EmptyState
          icon={UserPlus}
          title="No suggestions yet"
          description="Connect a backend or import contacts to power personalized recommendations."
          compact
          className="border-0 bg-white/4 shadow-none"
        />
      ) : null}
      {!isLoading && users.length > 0 ? (
        <div className="grid gap-3 md:grid-cols-3">
          {users.map((user) => (
            <div key={user.id} className="rounded-2xl border border-white/10 bg-white/6 p-4">
              <Avatar src={user.avatar} name={user.name} ring />
              <h3 className="mt-3 font-bold text-white">{user.name}</h3>
              <p className="text-sm text-slate-400">@{user.username}</p>
              <p className="mt-2 min-h-10 text-sm leading-5 text-slate-300">{user.role}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-sm text-slate-400">{compactNumber(user.followers)} followers</span>
                <Button variant="secondary" className="min-h-9 px-3 py-1.5">
                  Follow
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </GlassCard>
  );
}

export default SuggestedUsers;
