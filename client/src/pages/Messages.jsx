import { motion } from "framer-motion";
import { Inbox, MessageCircle, Send } from "lucide-react";
import EmptyState from "../components/common/EmptyState.jsx";
import SearchInput from "../components/common/SearchInput.jsx";
import Button from "../components/ui/Button.jsx";
import GlassCard from "../components/ui/GlassCard.jsx";
import PageTransition from "../components/ui/PageTransition.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import { useLoadingPreview } from "../hooks/useLoadingPreview.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { emptyCollections } from "../utils/appConfig.js";

function Messages() {
  usePageTitle("Messages");
  const isLoading = useLoadingPreview();
  const { conversations } = emptyCollections;

  return (
    <PageTransition className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[20rem_1fr]">
      <GlassCard className="min-h-[36rem] p-4 sm:p-5">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Messages</p>
          <h1 className="mt-1 text-2xl font-extrabold text-white">Inbox</h1>
        </div>
        <SearchInput placeholder="Search conversations" />

        <div className="mt-5 space-y-3">
          {isLoading ? (
            <>
              <Skeleton className="h-16 rounded-2xl" />
              <Skeleton className="h-16 rounded-2xl" />
              <Skeleton className="h-16 w-4/5 rounded-2xl" />
            </>
          ) : conversations.length === 0 ? (
            <EmptyState
              icon={Inbox}
              title="Inbox is empty"
              description="Messages from real conversations will appear here."
              compact
              className="border-0 bg-slate-900/45 shadow-none"
            />
          ) : null}
        </div>
      </GlassCard>

      <GlassCard className="flex min-h-[36rem] flex-col overflow-hidden">
        <div className="border-b border-slate-700/35 p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-300/16 text-indigo-100">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-bold text-white">No conversation selected</h2>
              <p className="text-sm text-slate-400">Choose a live thread when messaging data is connected.</p>
            </div>
          </div>
        </div>

        <div className="grid flex-1 place-items-center p-6">
          {isLoading ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-md space-y-4">
              <Skeleton className="h-12 w-3/4 rounded-2xl" />
              <Skeleton className="ml-auto h-12 w-2/3 rounded-2xl" />
              <Skeleton className="h-12 w-1/2 rounded-2xl" />
            </motion.div>
          ) : (
            <EmptyState
              icon={MessageCircle}
              title="Start with real messages"
              description="This space is ready for conversation data without placeholder chat history."
              className="border-0 bg-transparent shadow-none"
            />
          )}
        </div>

        <form className="flex items-center gap-3 border-t border-slate-700/35 p-4">
          <input
            type="text"
            disabled
            placeholder="Connect messaging to reply"
            className="h-12 flex-1 rounded-2xl border border-slate-500/30 bg-slate-900/50 px-4 text-sm text-slate-400 outline-none placeholder:text-slate-500"
          />
          <Button type="submit" icon={Send} disabled>
            Send
          </Button>
        </form>
      </GlassCard>
    </PageTransition>
  );
}

export default Messages;
