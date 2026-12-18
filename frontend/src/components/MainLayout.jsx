import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import FooterSection from "../sections/FooterSection";
import { useSiteData } from "../context/SiteContext";

// Shared layout rendering the persistent Navbar and Footer across all public routes
const MainLayout = () => {
  const { siteData } = useSiteData();

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col">
      <Navbar header={siteData?.homepage?.header} />
      <main className="flex-1">
        <Outlet />
      </main>
      <FooterSection footer={siteData?.homepage?.footer} />
    </div>
  );
};

export default MainLayout;
