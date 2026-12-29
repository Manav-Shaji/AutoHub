import { Outlet } from "react-router-dom";
import DealerNavbar from "../Admin/components/DealerNavbar.jsx";
import DealerSideNavbar from "../Admin/components/DealerSideNavbar.jsx";

function DealerLayout() {
  return (
    <div className="dashboard-layout d-flex min-vh-100">
      <DealerSideNavbar />
      <div className="flex-grow-1 dashboard-content">
        <DealerNavbar />
        <Outlet />
      </div>
    </div>
  );
}

export default DealerLayout;
