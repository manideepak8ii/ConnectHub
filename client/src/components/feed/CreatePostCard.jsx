import { AnimatePresence, motion } from "framer-motion";
import { Image, MapPin, Send, Smile, Video } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth.js";
import Avatar from "../ui/Avatar.jsx";
import Button from "../ui/Button.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import IconButton from "../ui/IconButton.jsx";

function CreatePostCard({ onCreatePost }) {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const remaining = 280 - content.length;
  const canPost = content.trim().length > 0 && remaining >= 0;

  function handleSubmit(event) {
    event.preventDefault();

    if (!canPost) {
      return;
    }

    onCreatePost({
      id: `post-${Date.now()}`,
      author: {
        id: user?.id ?? "local-user",
        name: user?.name ?? "You",
        username: user?.username ?? "",
        role: user?.role ?? "",
        avatar: user?.avatar ?? "",
      },
      timestamp: "Just now",
      content: content.trim(),
      likes: 0,
      comments: 0,
      shares: 0,
      bookmarked: false,
    });
    setContent("");
  }

  return (
    <GlassCard className="p-4 sm:p-5">
      <form onSubmit={handleSubmit}>
        <div className="flex gap-3 sm:gap-4">
          <Avatar src={user?.avatar} name={user?.name ?? "Guest"} />
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Share an update..."
            rows={3}
            className="focus-ring min-h-24 flex-1 resize-none rounded-2xl border border-slate-500/30 bg-slate-900/50 px-4 py-3 text-[0.95rem] leading-6 text-slate-100 outline-none placeholder:text-slate-500 transition focus:border-slate-300/45 focus:bg-slate-900/70"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700/35 pt-4">
          <div className="flex items-center gap-2">
            <IconButton icon={Image} label="Add image" />
            <IconButton icon={Video} label="Add video" />
            <IconButton icon={Smile} label="Add feeling" />
            <IconButton icon={MapPin} label="Add location" />
          </div>

          <div className="flex items-center gap-3">
            <AnimatePresence>
              {content.length > 0 ? (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={remaining < 0 ? "text-sm font-semibold text-rose-200" : "text-sm text-slate-400"}
                >
                  {remaining}
                </motion.span>
              ) : null}
            </AnimatePresence>
            <Button type="submit" disabled={!canPost} icon={Send}>
              Post
            </Button>
          </div>
        </div>
      </form>
    </GlassCard>
  );
}

export default CreatePostCard;
