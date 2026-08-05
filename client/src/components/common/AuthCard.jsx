import { motion } from "framer-motion";
import { ArrowRight, Lock, Mail, UserRound } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import Button from "../ui/Button.jsx";
import GlassCard from "../ui/GlassCard.jsx";

function AuthInput({ icon: Icon, label, type = "text", placeholder }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-300">{label}</span>
      <span className="flex items-center gap-3 rounded-2xl border border-slate-500/30 bg-slate-900/50 px-4 py-3 transition focus-within:border-slate-300/45 focus-within:bg-slate-900/70">
        <Icon className="h-4 w-4 text-slate-500" aria-hidden="true" />
        <input
          type={type}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
        />
      </span>
    </label>
  );
}

function AuthCard({ mode }) {
  const isRegister = mode === "register";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="w-full max-w-md"
    >
      <GlassCard className="p-6 sm:p-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
            {isRegister ? "Get started" : "Welcome back"}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-white">
            {isRegister ? "Create your account" : "Log in to ConnectHub"}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            {isRegister
              ? "Set up your profile and start sharing with your team."
              : "Continue where you left off."}
          </p>
        </div>

        <button
          type="button"
          className="focus-ring mt-7 flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-300/35 bg-white px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-slate-100"
        >
          <FcGoogle className="h-5 w-5" aria-hidden="true" />
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          <span className="h-px flex-1 bg-white/10" />
          or
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <form className="space-y-4">
          {isRegister ? (
            <AuthInput icon={UserRound} label="Full name" placeholder="Your name" />
          ) : null}
          <AuthInput icon={Mail} label="Email" type="email" placeholder="you@connecthub.app" />
          <AuthInput icon={Lock} label="Password" type="password" placeholder="Enter your password" />

          <div className="flex items-center justify-between gap-3 text-sm">
            <label className="flex items-center gap-2 text-slate-400">
              <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-white/10 accent-indigo-300" />
              Remember me
            </label>
            {!isRegister ? (
              <Link to="/register" className="font-semibold text-indigo-200 hover:text-indigo-100">
                Need access?
              </Link>
            ) : null}
          </div>

          <Button type="submit" icon={ArrowRight} className="w-full">
            {isRegister ? "Create account" : "Log in"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          {isRegister ? "Already have an account?" : "New to ConnectHub?"}{" "}
          <Link
            to={isRegister ? "/login" : "/register"}
            className="font-bold text-indigo-200 hover:text-indigo-100"
          >
            {isRegister ? "Log in" : "Create one"}
          </Link>
        </p>
      </GlassCard>
    </motion.div>
  );
}

export default AuthCard;
