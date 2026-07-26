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
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-cyan-300/12 text-cyan-100">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.22em] text-cyan-200/80">404</p>
          <h1 className="mt-2 text-3xl font-extrabold text-white">This hub is off the map</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            The page you are looking for does not exist or has moved into a different space.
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
