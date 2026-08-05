import { motion } from "framer-motion";
import { PenLine } from "lucide-react";
import { NavLink } from "react-router-dom";
import { navItems } from "../../utils/appConfig.js";
import BrandLogo from "../common/BrandLogo.jsx";
import Button from "../ui/Button.jsx";

function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-slate-700/25 px-4 py-6 lg:block">
      <div className="flex h-full flex-col">
        <BrandLogo />

        <nav className="mt-10 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.href}
                className={({ isActive }) =>
                  [
                    "group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition",
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:bg-slate-900/45 hover:text-white",
                  ].join(" ")
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="active-sidebar-link"
                        className="absolute inset-0 rounded-2xl border border-indigo-300/35 bg-indigo-300/12"
                        transition={{ duration: 0.25 }}
                      />
                    ) : null}
                    <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-slate-900/50">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="relative">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto rounded-3xl border border-slate-600/25 bg-slate-900/45 p-4 shadow-2xl shadow-black/20">
          <p className="text-sm font-semibold text-white">Quick draft</p>
          <p className="mt-1 text-sm text-slate-400">Write now and publish when you're ready.</p>
          <Button className="mt-4 w-full" icon={PenLine}>Create Post</Button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
