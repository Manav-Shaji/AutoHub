import { Outlet } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar.jsx";
import GarageSideNavbar from "../User/components/GarageSideNavbar.jsx";

function GarageLayout() {
  return (
    <div className="dashboard-layout d-flex min-vh-100">
      <GarageSideNavbar />
      <div className="flex-grow-1 dashboard-content">
        <DashboardNavbar profilePath="/garage/profile" />
        <Outlet />
      </div>
    </div>
  );
}

export default GarageLayout;
