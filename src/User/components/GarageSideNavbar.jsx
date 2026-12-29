import { CalendarCheck, Heart, House, LayoutDashboard, List } from "lucide-react";
import DashboardSidebar from "../../components/DashboardSidebar.jsx";

function GarageSideNavbar() {
  const links = [
    { to: "/garage/dashboard", label: "My garage", icon: LayoutDashboard },
    { to: "/garage/enquiries", label: "My requests", icon: CalendarCheck },
    { to: "/favourites", label: "Favourites", icon: Heart },
    { to: "/compare", label: "Compare", icon: List },
    { to: "/", label: "Browse cars", icon: House },
  ];

  return <DashboardSidebar links={links} label="Garage navigation" navigationId="garage-sidebar-navigation" />;
}

export default GarageSideNavbar;
