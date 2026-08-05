import { Outlet } from "react-router-dom";
import FloatingBlobs from "../components/ui/FloatingBlobs.jsx";
import MobileNav from "../components/layout/MobileNav.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import RightSidebar from "../components/layout/RightSidebar.jsx";
import Sidebar from "../components/layout/Sidebar.jsx";

function MainLayout() {
  return (
    <div className="min-h-screen">
      <FloatingBlobs />
      <Navbar />
      <div className="mx-auto flex max-w-[1440px]">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-10 lg:pt-8">
          <Outlet />
        </main>
        <RightSidebar />
      </div>
      <MobileNav />
    </div>
  );
}

export default MainLayout;
