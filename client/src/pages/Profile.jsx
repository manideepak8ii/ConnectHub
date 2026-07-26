import { useState } from "react";
import FeedList from "../components/feed/FeedList.jsx";
import PostGrid from "../components/profile/PostGrid.jsx";
import ProfileHeader from "../components/profile/ProfileHeader.jsx";
import ProfileTabs from "../components/profile/ProfileTabs.jsx";
import PageTransition from "../components/ui/PageTransition.jsx";
import { useLoadingPreview } from "../hooks/useLoadingPreview.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { emptyCollections } from "../utils/appConfig.js";

function Profile() {
  usePageTitle("Profile");
  const isLoading = useLoadingPreview();
  const [activeTab, setActiveTab] = useState("Posts");
  const posts = emptyCollections.posts;

  return (
    <PageTransition className="mx-auto max-w-4xl space-y-5">
      <ProfileHeader postCount={posts.length} />
      <ProfileTabs activeTab={activeTab} onChange={setActiveTab} />
      {activeTab === "Media" ? (
        <PostGrid posts={posts.filter((post) => post.image)} />
      ) : (
        <FeedList
          posts={posts}
          isLoading={isLoading}
          emptyTitle={`No ${activeTab.toLowerCase()} yet`}
          emptyDescription="Profile content will appear here when connected account data is available."
        />
      )}
    </PageTransition>
  );
}

export default Profile;
