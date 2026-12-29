import { useSelector } from "react-redux";
import { CalendarCheck, Car, House, LayoutDashboard, UsersRound } from "lucide-react";
import DashboardSidebar from "../../components/DashboardSidebar.jsx";

function DealerSideNavbar() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const links = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/cars/manage", label: "Car listings", icon: Car },
    { to: "/dashboard/my-requests", label: "My requests", icon: CalendarCheck },
    ...(currentUser?.role === "admin"
      ? [{ to: "/admin/accounts", label: "Accounts", icon: UsersRound }]
      : []),
    { to: "/", label: "Browse cars", icon: House },
  ];

  return <DashboardSidebar links={links} label="Showroom navigation" navigationId="dealer-sidebar-navigation" />;
}

export default DealerSideNavbar;
