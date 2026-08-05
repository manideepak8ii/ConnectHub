import { NavLink } from "react-router-dom";
import { mobileNavItems } from "../../utils/appConfig.js";

function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-700/35 bg-slate-950/84 px-3 py-2 backdrop-blur-2xl lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.href}
              className={({ isActive }) =>
                [
                  "focus-ring flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[0.7rem] font-semibold transition",
                  isActive
                    ? "bg-indigo-300/16 text-indigo-100"
                    : "text-slate-500 hover:bg-slate-800/50 hover:text-slate-200",
                ].join(" ")
              }
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export default MobileNav;
