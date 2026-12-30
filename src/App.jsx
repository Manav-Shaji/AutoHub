import { lazy, Suspense } from "react";
import { useSelector, useDispatch } from "react-redux";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import AppNavbar from "./components/Navbar.jsx";
import Protect from "./utils/Protect";
import Unauthorized from "./pages/Unauthorized";

import DealerLayout from "./Layouts/DealerLayout.jsx";
import GarageLayout from "./Layouts/GarageLayout.jsx";
import {
  carCompareCleared,
  carCompareRemoved,
  carCompareToggled,
  carFavoriteToggled,
} from "./redux/userSlice.js";

const EMPTY_LIST = [];

// Load other pages only when the user opens them.
const CarDetails = lazy(() => import("./pages/CarDetails"));
const Favourites = lazy(() => import("./pages/Favourites"));
const CompareCars = lazy(() => import("./components/CompareCars"));
const Auth = lazy(() => import("./pages/Auth"));
const Profile = lazy(() => import("./pages/Profile"));
const DealerDashboard = lazy(() => import("./Admin/DealerDashboard.jsx"));
const ManageAccounts = lazy(() => import("./Admin/ManageAccounts.jsx"));
const ManageCars = lazy(() => import("./Admin/ManageCars.jsx"));
const GarageDashboard = lazy(() => import("./User/GarageDashboard.jsx"));
const MyEnquiries = lazy(() => import("./User/MyEnquiries.jsx"));

function PublicLayout() {
  return (
    <div className="autohub-public-layout">
      <AppNavbar />
      <div className="autohub-public-content"><Outlet /></div>
      <Footer />
    </div>
  );
}

function App() {
  const dispatch = useDispatch();
  const cars = useSelector((state) => state.cars);
  const user = useSelector((state) => state.user.currentUser);
  const userKey = user?.email || "guest";
  const favourites = useSelector(
    (state) => state.user.favoritesByUser[userKey] || EMPTY_LIST,
  );
  const compareIds = useSelector(
    (state) => state.user.compareByUser[userKey] || EMPTY_LIST,
  );

  const toggleFavourite = (carId) => {
    const isFavourite = favourites.includes(carId);
    dispatch(carFavoriteToggled(carId));
    if (isFavourite) {
      toast.info("Car removed from favourites.");
    } else {
      toast.success("Car added to favourites.");
    }
  };

  const toggleCompare = (carId) => {
    if (!compareIds.includes(carId) && compareIds.length >= 3) {
      toast.error("You can compare up to 3 cars.");
      return;
    }
    dispatch(carCompareToggled(carId));
  };

  const removeCompare = (carId) => {
    dispatch(carCompareRemoved(carId));
  };

  const clearCompare = () => {
    dispatch(carCompareCleared());
  };

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <Suspense fallback={<div className="route-loading" role="status">Loading page...</div>}>
        <Routes>
          <Route element={<PublicLayout />}>
          <Route
            path="/"
            element={
              <Home
                cars={cars}
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            }
          />

          <Route
            path="/car/:id"
            element={
              <CarDetails
                cars={cars}
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            }
          />

          <Route
            path="/favourites"
            element={
              <Favourites
                cars={cars}
                favourites={favourites}
                onToggleFavourite={toggleFavourite}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            }
          />

          <Route
            path="/compare"
            element={
              <CompareCars
                cars={cars}
                compareIds={compareIds}
                onRemove={removeCompare}
                onClear={clearCompare}
              />
            }
          />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<NotFound />} />
          </Route>
          <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
            <Route element={<GarageLayout />}>
              <Route path="/garage" element={<Navigate to="/garage/dashboard" replace />} />
              <Route path="/garage/dashboard" element={<GarageDashboard />} />
              <Route path="/garage/enquiries" element={<MyEnquiries />} />
              <Route path="/garage/profile" element={<Profile />} />
            </Route>
          </Route>
          <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
            <Route element={<DealerLayout />}>
              <Route
                path="/dashboard"
                element={<DealerDashboard cars={cars} />}
              />
              <Route path="/dashboard/my-requests" element={<MyEnquiries />} />
              <Route path="/dashboard/profile" element={<Profile />} />
              <Route
                path="/cars/manage"
                element={<ManageCars cars={cars} />}
              />
              <Route path="/cars/add" element={<ManageCars cars={cars} />} />
              <Route
                path="/cars/edit/:id"
                element={<ManageCars cars={cars} />}
              />
              <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
              <Route element={<Protect allowedRoles={["admin"]} />}>
                <Route path="/admin/accounts" element={<ManageAccounts />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
