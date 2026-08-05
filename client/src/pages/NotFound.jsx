import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo.jsx";
import Button from "../components/ui/Button.jsx";
import FloatingBlobs from "../components/ui/FloatingBlobs.jsx";
import GlassCard from "../components/ui/GlassCard.jsx";
import PageTransition from "../components/ui/PageTransition.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

function NotFound() {
  usePageTitle("404");

  return (
    <div className="grid min-h-screen place-items-center px-5 py-12">
      <FloatingBlobs />
      <PageTransition className="w-full max-w-lg">
        <GlassCard className="p-8 text-center">
          <div className="mx-auto mb-8 flex justify-center">
            <BrandLogo />
          </div>
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-indigo-300/16 text-indigo-100">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">404</p>
          <h1 className="mt-2 text-3xl font-extrabold text-white">Page not found</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            The page may have moved or is no longer available.
          </p>
          <Link to="/" className="mt-7 inline-flex">
            <Button icon={ArrowLeft}>Back to Home</Button>
          </Link>
        </GlassCard>
      </PageTransition>
    </div>
  );
}

export default NotFound;
