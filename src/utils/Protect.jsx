import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";


const EMPTY_LIST = [];

function Protect({ allowedRoles = ["admin", "seller"] }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const accounts = useSelector((state) => state.user.accounts || EMPTY_LIST);
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check the registered account as well as the current session.
  const email = currentUser.email?.trim().toLowerCase();
  const registeredAccount = accounts.find(
    (account) => account.email?.trim().toLowerCase() === email,
  );

  if (!registeredAccount || registeredAccount.status === "Inactive") {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const role = registeredAccount.role || currentUser.role;
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export default Protect;
