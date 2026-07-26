import { MessageSquarePlus } from "lucide-react";
import EmptyState from "../common/EmptyState.jsx";
import { PostSkeleton } from "../ui/Skeleton.jsx";
import PostCard from "./PostCard.jsx";

function FeedList({
  posts,
  isLoading = false,
  emptyTitle = "No posts yet",
  emptyDescription = "Create the first post to start building your feed.",
  onEmptyAction,
}) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <PostSkeleton />
        <PostSkeleton />
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <EmptyState
        icon={MessageSquarePlus}
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={onEmptyAction ? "Create a post" : undefined}
        onAction={onEmptyAction}
      />
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post, index) => (
        <PostCard key={post.id} post={post} index={index} />
      ))}
    </div>
  );
}

export default FeedList;
