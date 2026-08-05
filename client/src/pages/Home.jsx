import { socialApi } from "../services/api";import { Bell, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";import SearchInput from "../components/common/SearchInput.jsx";
import SectionHeader from "../components/common/SectionHeader.jsx";
import CreatePostCard from "../components/feed/CreatePostCard.jsx";
import FeedList from "../components/feed/FeedList.jsx";
import FloatingActionButton from "../components/feed/FloatingActionButton.jsx";
import Stories from "../components/feed/Stories.jsx";
import SuggestedUsers from "../components/feed/SuggestedUsers.jsx";
import TrendingPanel from "../components/feed/TrendingPanel.jsx";
import Button from "../components/ui/Button.jsx";
import IconButton from "../components/ui/IconButton.jsx";
import PageTransition from "../components/ui/PageTransition.jsx";
import { useLoadingPreview } from "../hooks/useLoadingPreview.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { emptyCollections } from "../utils/appConfig.js";

function Home() {
  usePageTitle("Home");
  const isLoading = useLoadingPreview();
const [feedPosts, setFeedPosts] = useState([]);
async function fetchPosts() {
  try {
    const response = await socialApi.getFeed();

    setFeedPosts(response.data.data);
  } catch (error) {
    console.error(error);
  }
}
useEffect(() => {
  fetchPosts();
}, []);
async function handleCreatePost(post) {
  try {
    const response = await socialApi.createPost(post);

    setFeedPosts((current) => [
      response.data.data,
      ...current,
    ]);
  } catch (error) {
    console.error(error);
  }
}

  return (
    <PageTransition className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-3xl border border-slate-500/30 bg-slate-900/50 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Home</p>
            <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Good morning
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Share an update, follow people, and keep your workspace in one clean timeline.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <IconButton icon={Bell} label="Notifications" />
            <Button icon={SlidersHorizontal} variant="secondary" className="hidden sm:inline-flex">
              Filters
            </Button>
          </div>
        </div>
        <SearchInput className="mt-5 md:hidden" />
      </div>

      <Stories stories={emptyCollections.stories} isLoading={isLoading} />
      <CreatePostCard onCreatePost={handleCreatePost} />
      <TrendingPanel topics={emptyCollections.trendingTopics} isLoading={isLoading} />
      <SuggestedUsers users={emptyCollections.suggestedUsers} isLoading={isLoading} />

      <section>
        <SectionHeader eyebrow="Fresh posts" title="Feed" />
        <FeedList
          posts={feedPosts}
          isLoading={isLoading && feedPosts.length === 0}
          emptyTitle="No posts yet"
          emptyDescription="Start with your first post to shape the feed."
        />
      </section>

      <FloatingActionButton />
    </PageTransition>
  );
}

export default Home;
