import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { CarFront, Heart, List, Mail, LogOut, UserRound } from "lucide-react";
import { userLoggedOut } from "../redux/userSlice.js";

function Profile() {
  const user = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const userKey = user?.email || "guest";
  const favouriteCount = useSelector((state) => (state.user.favoritesByUser[userKey] || []).length);
  const compareCount = useSelector((state) => (state.user.compareByUser[userKey] || []).length);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isDashboardProfile = pathname !== "/profile";

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const hasName = user.name?.trim();
  const isStaff = user.role === "admin" || user.role === "seller";
  const dashboardPath = isStaff ? "/dashboard" : "/garage/dashboard";

  const handleLogout = () => {
    dispatch(userLoggedOut());
    navigate("/");
  };

  return (
    <main className="container py-5 auto-profile-page">
      <section className="auto-profile-card mx-auto">
        <div className="auto-profile-header">
          <span className="auto-profile-avatar">{hasName ? user.name.trim().charAt(0).toUpperCase() : <UserRound size={30} aria-hidden="true" />}</span>
          <div><p className="auto-form-kicker">YOUR AUTOHUB ACCOUNT</p><h1>{user.name}</h1><div className="auto-profile-email"><Mail size={17} aria-hidden="true" /> {user.email}</div></div>
        </div>
        <div className="auto-profile-counts">
          <Link to="/favourites"><Heart size={22} aria-hidden="true" /><span><strong>{favouriteCount}</strong> Favourite cars</span></Link>
          <Link to="/compare"><List size={22} aria-hidden="true" /><span><strong>{compareCount}</strong> Compared cars</span></Link>
        </div>
        <p className="text-muted">Saved cars and comparisons are kept separately for this account.</p>
        <Link className="btn btn-primary mb-3" to={dashboardPath}><CarFront size={18} aria-hidden="true" /> My dashboard</Link>
        {!isDashboardProfile && (
          <div className="d-flex flex-wrap gap-2">
            <Link className="btn btn-outline-primary" to="/favourites">My favourites</Link>
            <button className="btn btn-outline-secondary" type="button" onClick={handleLogout}><LogOut size={18} aria-hidden="true" /> Sign out</button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Profile;
