import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Heart, MessageCircle, MoreHorizontal, Repeat2, Share2 } from "lucide-react";
import { useState } from "react";
import { compactNumber } from "../../utils/formatters.js";
import Avatar from "../ui/Avatar.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import IconButton from "../ui/IconButton.jsx";

function PostAction({ icon: Icon, label, count, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "focus-ring inline-flex items-center gap-2 rounded-xl px-2.5 py-2 text-sm font-semibold transition",
        active ? "text-rose-200" : "text-slate-400 hover:bg-white/6 hover:text-white",
      ].join(" ")}
      aria-label={label}
    >
      <motion.span animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={{ duration: 0.25 }}>
        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
      </motion.span>
      {typeof count === "number" ? (
        <AnimatePresence mode="popLayout">
          <motion.span
            key={count}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
          >
            {compactNumber(count)}
          </motion.span>
        </AnimatePresence>
      ) : null}
    </button>
  );
}

function PostCard({ post, index = 0, compact = false }) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(post.bookmarked);
  const authorName = post.author.name || "You";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.32, delay: index * 0.04, ease: "easeOut" }}
    >
      <GlassCard hover className={compact ? "p-4" : "p-5 sm:p-6"}>
        <div className="flex items-start gap-3">
          <Avatar src={post.author.avatar} name={authorName} />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h3 className="truncate font-bold text-white">{authorName}</h3>
                  {post.author.username ? (
                    <span className="text-sm text-slate-500">@{post.author.username}</span>
                  ) : null}
                  <span className="text-sm text-slate-600">•</span>
                  <span className="text-sm text-slate-500">{post.timestamp}</span>
                </div>
                {post.author.role ? <p className="text-sm text-slate-400">{post.author.role}</p> : null}
              </div>
              <IconButton icon={MoreHorizontal} label="More post actions" className="h-9 w-9" />
            </div>

            <p className="mt-4 whitespace-pre-line text-[0.98rem] leading-7 text-slate-200">
              {post.content}
            </p>

            {post.image ? (
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
                <img
                  src={post.image}
                  alt=""
                  className="aspect-[16/10] w-full object-cover transition duration-500 hover:scale-[1.02]"
                />
              </div>
            ) : null}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
              <div className="flex flex-wrap items-center gap-1">
                <PostAction
                  icon={Heart}
                  label="Like post"
                  count={post.likes + (liked ? 1 : 0)}
                  active={liked}
                  onClick={() => setLiked((value) => !value)}
                />
                <PostAction icon={MessageCircle} label="Comment on post" count={post.comments} />
                <PostAction icon={Repeat2} label="Repost" count={post.shares} />
                <PostAction icon={Share2} label="Share post" />
              </div>
              <IconButton
                icon={Bookmark}
                label={bookmarked ? "Remove bookmark" : "Bookmark post"}
                active={bookmarked}
                className="h-9 w-9"
                onClick={() => setBookmarked((value) => !value)}
              />
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
}

export default PostCard;
