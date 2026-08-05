import { Camera, Pencil, UserRound } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";
import Avatar from "../ui/Avatar.jsx";
import Button from "../ui/Button.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import IconButton from "../ui/IconButton.jsx";
import StatPill from "../common/StatPill.jsx";

function ProfileHeader({ postCount = 0 }) {
  const { user } = useAuth();
  const displayName = user?.name || "Your profile";

  return (
    <GlassCard className="overflow-hidden">
      <div className="relative h-44 bg-[radial-gradient(circle_at_15%_20%,rgba(129,140,248,0.3),transparent_28rem),radial-gradient(circle_at_85%_10%,rgba(59,130,246,0.2),transparent_24rem),linear-gradient(135deg,rgba(15,23,42,0.9),rgba(2,6,23,0.95))] sm:h-56">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />
        <IconButton
          icon={Camera}
          label="Add cover photo"
          className="absolute right-4 top-4 bg-slate-950/50"
        />
      </div>

      <div className="px-5 pb-6 sm:px-6">
        <div className="-mt-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <Avatar src={user?.avatar} name={displayName} size="xl" ring />
            <div className="pb-2">
              <h1 className="text-2xl font-extrabold text-white sm:text-3xl">{displayName}</h1>
              <p className="text-slate-400">{user?.username ? `@${user.username}` : "No handle set"}</p>
            </div>
          </div>
          <Button icon={Pencil} variant="secondary">
            Edit Profile
          </Button>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-500/30 bg-slate-900/45 p-4">
          <div className="flex gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-300/15 text-indigo-100">
              <UserRound className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-white">Profile details are empty</p>
              <p className="mt-1 text-sm leading-6 text-slate-400">
                Add a bio, location, avatar, and social links when account data is connected.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <StatPill label="Posts" value={postCount} />
          <StatPill label="Followers" value={0} />
          <StatPill label="Following" value={0} />
        </div>
      </div>
    </GlassCard>
  );
}

export default ProfileHeader;
