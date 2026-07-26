import { Image } from "lucide-react";
import EmptyState from "../common/EmptyState.jsx";
import GlassCard from "../ui/GlassCard.jsx";

function PostGrid({ posts = [] }) {
  if (posts.length === 0) {
    return (
      <EmptyState
        icon={Image}
        title="No media yet"
        description="Images and rich media from your posts will appear here."
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {posts.map((post) => (
        <GlassCard key={post.id} hover className="overflow-hidden">
          {post.image ? (
            <img src={post.image} alt="" className="aspect-[4/3] w-full object-cover" />
          ) : (
            <div className="grid aspect-[4/3] place-items-center bg-white/6 text-slate-500">
              <Image className="h-8 w-8" aria-hidden="true" />
            </div>
          )}
          <div className="p-4">
            <p className="line-clamp-3 text-sm leading-6 text-slate-300">{post.content}</p>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

export default PostGrid;
