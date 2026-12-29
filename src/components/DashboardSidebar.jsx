import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NavLink } from "react-router-dom";

function DashboardSidebar({ links, label, navigationId }) {
  const [isExpanded, setIsExpanded] = useState(() =>
    window.matchMedia("(min-width: 992px)").matches,
  );
  return (
    <aside className={`dashboard-sidebar${isExpanded ? " dashboard-sidebar-expanded" : ""}`}>
      <button
        type="button"
        className="btn btn-outline-secondary sidebar-toggle mb-3"
        aria-label={isExpanded ? `Collapse ${label} sidebar` : `Expand ${label} sidebar`}
        aria-expanded={isExpanded}
        aria-controls={navigationId}
        onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? <ChevronLeft size={18} aria-hidden="true" /> : <ChevronRight size={18} aria-hidden="true" />}
      </button>
      <nav id={navigationId} aria-label={label} className="nav flex-column gap-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/" || to === "/dashboard"}
            className={({ isActive }) => `dashboard-sidebar-link${isActive ? " active" : ""}`}
            aria-label={label}
            title={label}>
            <Icon size={18} aria-hidden="true" />
            {isExpanded && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default DashboardSidebar;
