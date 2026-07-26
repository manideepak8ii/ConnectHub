import { Outlet } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo.jsx";
import FloatingBlobs from "../components/ui/FloatingBlobs.jsx";

function AuthLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <FloatingBlobs />
      <div className="absolute inset-0 -z-10 opacity-70">
        <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px]" />
      </div>
      <header className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <BrandLogo />
        <span className="hidden rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-slate-300 sm:inline-flex">
          Secure social workspace
        </span>
      </header>
      <main className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl place-items-center px-5 py-10">
        <Outlet />
      </main>
    </div>
  );
}

export default AuthLayout;
