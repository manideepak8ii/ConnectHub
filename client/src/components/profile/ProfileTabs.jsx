import { motion } from "framer-motion";
import { profileTabs } from "../../utils/appConfig.js";

function ProfileTabs({ activeTab, onChange }) {
  return (
    <div className="glass-surface grid grid-cols-4 rounded-2xl p-1">
      {profileTabs.map((tab) => {
        const active = tab === activeTab;

        return (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={[
              "focus-ring relative rounded-xl px-3 py-2 text-sm font-bold transition",
              active ? "text-slate-950" : "text-slate-400 hover:text-white",
            ].join(" ")}
          >
            {active ? (
              <motion.span
                layoutId="profile-tab"
                className="absolute inset-0 rounded-xl bg-indigo-300"
                transition={{ duration: 0.22 }}
              />
            ) : null}
            <span className="relative">{tab}</span>
          </button>
        );
      })}
    </div>
  );
}

export default ProfileTabs;
