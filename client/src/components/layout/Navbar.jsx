import { AnimatePresence, motion } from "framer-motion";
import { Bell, ChevronDown, Menu, Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { emptyCollections } from "../../utils/appConfig.js";
import EmptyState from "../common/EmptyState.jsx";
import Avatar from "../ui/Avatar.jsx";
import IconButton from "../ui/IconButton.jsx";
import BrandLogo from "../common/BrandLogo.jsx";
import SearchInput from "../common/SearchInput.jsx";

function Navbar() {
  const [profileOpen, setProfileOpen] = useState(false);
  const { user } = useAuth();
  const { notifications } = emptyCollections;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-700/30 bg-slate-950/78 backdrop-blur-2xl lg:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-3">
          <IconButton icon={Menu} label="Open menu" className="md:hidden" />
          <BrandLogo compact />
        </div>

        <SearchInput className="hidden max-w-md flex-1 sm:flex" />

        <div className="relative flex items-center gap-2">
          <IconButton icon={Plus} label="Create post" />
          <div className="relative">
            <IconButton icon={Bell} label="Notifications" />
            {notifications.length > 0 ? (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-300 ring-2 ring-slate-950" />
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => setProfileOpen((open) => !open)}
            className="focus-ring flex items-center gap-2 rounded-2xl border border-slate-600/30 bg-slate-900/50 p-1 pr-2"
          >
            <Avatar src={user?.avatar} name={user?.name ?? "Guest"} size="sm" />
            <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </button>

          <AnimatePresence>
            {profileOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                className="glass-surface absolute right-0 top-13 w-72 rounded-2xl p-3"
              >
                <div className="flex items-center gap-3 rounded-xl bg-slate-900/55 p-3">
                  <Avatar src={user?.avatar} name={user?.name ?? "Guest"} />
                  <div>
                    <p className="font-semibold text-white">{user?.name}</p>
                    <p className="text-sm text-slate-400">@{user?.username}</p>
                  </div>
                </div>
                <div className="mt-3">
                  {notifications.length === 0 ? (
                    <EmptyState
                      icon={Bell}
                      title="No notifications"
                      description="Alerts will show here when real activity starts."
                      compact
                      className="border-0 bg-slate-900/45 shadow-none"
                    />
                  ) : null}
                </div>
                <Link
                  to="/profile"
                  className="mt-3 block rounded-xl bg-indigo-300 px-4 py-2 text-center text-sm font-bold text-slate-950"
                >
                  View Profile
                </Link>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
