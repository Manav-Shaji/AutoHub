import { useState } from "react";
import { ArrowLeft, ArrowRight, CarFront, Eye, EyeOff, Gauge, Heart, LockKeyhole, Mail, UserRound } from "lucide-react";
import vehiclePhoto from "../assets/automotive-hero.webp";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { DEMO_ADMIN_EMAIL, userLoggedIn, userRegistered } from "../redux/userSlice.js";

// The same password control is used for sign-in and confirmation.
function PasswordField({
  id,
  name,
  label,
  placeholder,
  autoComplete,
  visible,
  onToggle,
  toggleLabel,
}) {
  return (
    <div className="auto-auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auto-auth-input">
        <LockKeyhole size={18} aria-hidden="true" />
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          minLength="6"
          autoComplete={autoComplete}
          placeholder={placeholder}
          required
        />
        <button
          className="auto-password-toggle"
          type="button"
          aria-label={visible ? `Hide ${toggleLabel}` : `Show ${toggleLabel}`}
          aria-pressed={visible}
          onClick={onToggle}
        >
          {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}

function Auth() {
  const location = useLocation();
  const isRegistering = location.pathname === "/register";
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const accounts = useSelector((state) => state.user.accounts);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function registerAccount(formData, email, password) {
    const name = String(formData.get("name")).trim();
    const confirmPassword = String(formData.get("confirmPassword"));

    if (!name || password.length < 6 || password !== confirmPassword) {
      setMessage("Enter a name, use at least 6 characters, and confirm the same password.");
      return;
    }
    if (accounts.some((account) => account.email === email)) {
      setMessage("An account already uses this email.");
      return;
    }

    const role = email === DEMO_ADMIN_EMAIL ? "admin" : "user";
    dispatch(userRegistered({ name, email, password, role }));
    dispatch(userLoggedIn({ name, email, role }));
    navigate("/profile");
  }

  function signIn(email, password) {
    const account = accounts.find(
      (item) => item.email === email && item.password === password,
    );

    if (!account) {
      setMessage("Email or password is incorrect.");
      return;
    }
    if (account.status === "Inactive") {
      setMessage("This account is inactive.");
      return;
    }

    dispatch(userLoggedIn({
      name: account.name,
      email: account.email,
      role: account.role,
    }));
    navigate(location.state?.from || "/");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email")).trim().toLowerCase();
    const password = String(formData.get("password"));

    // Both pages share the form, but their submit actions are separate.
    if (isRegistering) {
      registerAccount(formData, email, password);
    } else {
      signIn(email, password);
    }
  }

  function resetFormMessage() {
    setMessage("");
    setShowPassword(false);
    setShowConfirm(false);
  }

  return (
    <main className="container auto-auth-page">
      <div className={isRegistering ? "auto-auth-shell is-registering" : "auto-auth-shell"}>
        <aside className="auto-auth-visual" aria-label="Explore AutoHub">
          <img src={vehiclePhoto} alt="A vehicle photographed on the road" decoding="async" />
          <div className="auto-auth-visual-overlay" />
          <div className="auto-auth-story">
            <span className="auto-auth-badge"><CarFront size={18} aria-hidden="true" /> AUTOHUB / GARAGE</span>
            <div>
              <p className="auto-auth-kicker">A better way to browse.</p>
              <h2>Your next<br />journey awaits.</h2>
              <p>Discover vehicles across Kerala, compare the details that matter, and keep your shortlist in one place.</p>
              <div className="auto-auth-perks"><span><Heart size={17} aria-hidden="true" /> Save favourites</span><span><Gauge size={17} aria-hidden="true" /> Compare vehicles</span></div>
            </div>
          </div>
        </aside>
        <section className="auto-auth-form-panel" aria-labelledby="auto-auth-heading">
          <Link className="auto-auth-back" to="/"><ArrowLeft size={17} aria-hidden="true" /> Back to listings</Link>
          <div className="auto-auth-brand"><span className="brand-mark">AH</span><span>AutoHub <small>FIND YOUR DRIVE</small></span></div>
          <p className="auto-form-kicker">{isRegistering ? "Start your journey" : "Welcome back"}</p>
          <h1 id="auto-auth-heading">{isRegistering ? "Create your account" : "Sign in to AutoHub"}</h1>
          <p className="auto-auth-description">{isRegistering ? "Create a garage of saved cars and track your test-drive enquiries." : "Return to your favourite cars, comparisons and test-drive requests."}</p>
          <form className="auto-auth-form" onSubmit={handleSubmit} key={location.pathname}>
            {isRegistering && (
              <div className="auto-auth-field">
                <label htmlFor="auto-name">Full name</label>
                <div className="auto-auth-input"><UserRound size={18} aria-hidden="true" /><input id="auto-name" name="name" autoComplete="name" placeholder="Your full name" required /></div>
              </div>
            )}
            <div className="auto-auth-field">
              <label htmlFor="auto-email">Email address</label>
              <div className="auto-auth-input"><Mail size={18} aria-hidden="true" /><input id="auto-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></div>
            </div>
            <PasswordField
              id="auto-password"
              name="password"
              label="Password"
              placeholder={isRegistering ? "At least 6 characters" : "Enter your password"}
              autoComplete={isRegistering ? "new-password" : "current-password"}
              visible={showPassword}
              onToggle={() => setShowPassword(!showPassword)}
              toggleLabel="password"
            />
            {isRegistering && (
              <PasswordField
                id="auto-confirm"
                name="confirmPassword"
                label="Confirm password"
                placeholder="Repeat password"
                autoComplete="new-password"
                visible={showConfirm}
                onToggle={() => setShowConfirm(!showConfirm)}
                toggleLabel="confirm password"
              />
            )}
            {message && <p className="auto-auth-error" role="alert">{message}</p>}
            <button className="btn btn-primary auto-auth-submit" type="submit">{isRegistering ? "Create account" : "Sign in"} <ArrowRight size={19} aria-hidden="true" /></button>
          </form>
          <p className="auto-auth-switch">{isRegistering ? "Already registered?" : "New to AutoHub?"}{" "}<Link to={isRegistering ? "/login" : "/register"} onClick={resetFormMessage}>{isRegistering ? "Sign in" : "Create an account"}</Link></p>
        </section>
      </div>
    </main>
  );
}

export default Auth;
