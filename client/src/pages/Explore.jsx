import { motion } from "framer-motion";
import { Hash, Search, Sparkles, UsersRound } from "lucide-react";
import EmptyState from "../components/common/EmptyState.jsx";
import SearchInput from "../components/common/SearchInput.jsx";
import SectionHeader from "../components/common/SectionHeader.jsx";
import SuggestedUsers from "../components/feed/SuggestedUsers.jsx";
import TrendingPanel from "../components/feed/TrendingPanel.jsx";
import GlassCard from "../components/ui/GlassCard.jsx";
import PageTransition from "../components/ui/PageTransition.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import { useLoadingPreview } from "../hooks/useLoadingPreview.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { emptyCollections } from "../utils/appConfig.js";

const discoverySurfaces = [
  { label: "Search", icon: Search, detail: "Find posts, people, and topics once backend search is connected." },
  { label: "Topics", icon: Hash, detail: "Track live conversations without hardcoded trend data." },
  { label: "People", icon: UsersRound, detail: "Surface accounts from real follow and recommendation signals." },
];

function Explore() {
  usePageTitle("Explore");
  const isLoading = useLoadingPreview();
  const { posts, trendingTopics, suggestedUsers } = emptyCollections;

  return (
    <PageTransition className="mx-auto max-w-5xl space-y-6">
      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        <GlassCard className="relative overflow-hidden p-6 sm:p-8">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-300/16 blur-3xl" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200/80">Explore</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-extrabold text-white sm:text-5xl">
            Discover what matters when real signal arrives.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400">
            Explore is ready for live search, topic ranking, and people discovery without showing fabricated activity.
          </p>
          <SearchInput className="mt-6 h-13" placeholder="Search ConnectHub" />
        </GlassCard>

        <GlassCard className="p-5">
          <SectionHeader eyebrow="Pulse" title="Today" />
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-5/6" />
            </div>
          ) : (
            <EmptyState
              icon={Sparkles}
              title="No pulse yet"
              description="Live network metrics will appear here."
              compact
              className="border-0 bg-white/4 shadow-none"
            />
          )}
        </GlassCard>
      </div>

      <section>
        <SectionHeader eyebrow="Surfaces" title="Built for real discovery" />
        <div className="grid gap-4 md:grid-cols-3">
          {discoverySurfaces.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-surface rounded-3xl p-5 transition hover:-translate-y-1 hover:border-cyan-200/30 hover:bg-white/8"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/12 text-cyan-100">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-bold text-white">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <TrendingPanel topics={trendingTopics} isLoading={isLoading} />
      <SuggestedUsers users={suggestedUsers} isLoading={isLoading} />

      <section>
        <SectionHeader eyebrow="Results" title="Across the network" />
        {isLoading ? (
          <div className="grid gap-4 lg:grid-cols-3">
            <Skeleton className="h-36 rounded-3xl" />
            <Skeleton className="h-36 rounded-3xl" />
            <Skeleton className="h-36 rounded-3xl" />
          </div>
        ) : (
          <EmptyState
            icon={Search}
            title="No results yet"
            description={
              posts.length === 0
                ? "Search results will appear after the app is connected to real posts and accounts."
                : "Try another search term."
            }
          />
        )}
      </section>
    </PageTransition>
  );
}

export default Explore;
