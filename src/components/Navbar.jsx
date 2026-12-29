import { useState } from "react";
import { Container, Navbar, Nav, NavDropdown } from "react-bootstrap";
import { CircleUserRound, Heart, House, List, LogIn, LogOut, Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLoggedOut } from "../redux/userSlice.js";

function AppNavbar() {
  const [expanded, setExpanded] = useState(false);
  const closeMenu = () => setExpanded(false);
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);
  const user = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();

  const isStaff = user?.role === "admin" || user?.role === "seller";
  const dashboardPath = isStaff ? "/dashboard" : "/garage/dashboard";

  const handleLogout = () => {
    dispatch(userLoggedOut());
    closeMenu();
    navigate("/");
  };

  return (
    <Navbar expand="lg" className="app-navbar" expanded={expanded} onToggle={setExpanded}>
      <Container>
        <Navbar.Brand as={NavLink} to="/" aria-label="AutoHub home" onClick={closeMenu}>
          <span className="brand-mark">AH</span>
          AutoHub
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" aria-label="Toggle navigation" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" onClick={closeMenu}>
              <House className="nav-icon" aria-hidden="true" />
              Browse
            </Nav.Link>

            <Nav.Link as={NavLink} to="/favourites" onClick={closeMenu}>
              <Heart className="nav-icon" aria-hidden="true" />
              Favourites
            </Nav.Link>

            <Nav.Link as={NavLink} to="/compare" onClick={closeMenu}>
              <List className="nav-icon" aria-hidden="true" />
              Compare
            </Nav.Link>
            {user ? (
              <>
                <Nav.Link as="button" type="button" onClick={handleLogout} title="Logout" aria-label="Logout">
                  <LogOut size={22} aria-hidden="true" />
                </Nav.Link>
              </>
            ) : (
              <Nav.Link as={NavLink} to="/login" title="Login" aria-label="Login" onClick={closeMenu}>
                <LogIn size={22} aria-hidden="true" />
              </Nav.Link>
            )}
            <Nav.Link
              as="button"
              type="button"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              onClick={() => dispatch(toggleTheme())}
            >
              {theme === "light" ? <Moon size={20} aria-hidden="true" /> : <Sun size={20} aria-hidden="true" />}
            </Nav.Link>
            {user && (
              <NavDropdown
                id="autohub-profile-dropdown"
                className="profile-dropdown"
                align="end"
                title={
                  <>
                    <span className="visually-hidden">Profile</span>
                    {user.name?.trim() ? (
                      <span className="profile-initial" aria-hidden="true">
                        {user.name.trim().charAt(0).toUpperCase()}
                      </span>
                    ) : (
                      <CircleUserRound size={22} aria-hidden="true" />
                    )}
                  </>
                }>
                <NavDropdown.Item as={NavLink} to="/profile" onClick={closeMenu}>
                  My Profile
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to={dashboardPath} onClick={closeMenu}>
                  Dashboard
                </NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
