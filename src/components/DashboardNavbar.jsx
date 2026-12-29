import { CircleUserRound, LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { userLoggedOut } from "../redux/userSlice.js";

function DashboardNavbar({ profilePath }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(userLoggedOut());
    navigate("/login");
  };

  return (
    <header className="dashboard-topbar">
      <Link className="auto-dashboard-brand" to="/" aria-label="AutoHub home"><span className="brand-mark">AH</span><span>AutoHub</span></Link>
      <nav className="d-flex align-items-center gap-3" aria-label="Dashboard account navigation">
        <Link to={profilePath} className="btn btn-outline-secondary d-flex align-items-center gap-2" aria-label="My Profile">
          {user?.name?.trim() ? (
            <span className="profile-initial" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span>
          ) : (
            <CircleUserRound size={20} aria-hidden="true" />
          )}
          <span>My Profile</span>
        </Link>
        <button type="button" className="btn btn-outline-secondary auto-dashboard-signout" onClick={handleLogout} aria-label="Sign out" title="Sign out">
          <LogOut size={21} aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}

export default DashboardNavbar;
