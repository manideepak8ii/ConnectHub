import {
  Bookmark,
  Compass,
  Home,
  LogOut,
  MessageCircle,
  Settings,
  UserRound,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "Bookmarks", href: "/bookmarks", icon: Bookmark },
  { label: "Profile", href: "/profile", icon: UserRound },
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Logout", href: "/login", icon: LogOut },
];

export const mobileNavItems = navItems.slice(0, 5);

export const profileTabs = ["Posts", "Replies", "Media", "Likes"];

export const emptyCollections = {
  posts: [],
  stories: [],
  suggestedUsers: [],
  trendingTopics: [],
  notifications: [],
  recentActivity: [],
  conversations: [],
};
