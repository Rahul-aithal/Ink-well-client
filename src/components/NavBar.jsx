import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { changeTheme } from "../store/ThemeSlice";
import { logout } from "../store/AuthSlice";
import { signOut } from "../apis/auth";
import { resetAnalyticsUser } from "../lib/analytics";
import { createToast } from "../lib/utils";
import Button from "./ui/button";
import Dropdown from "./ui/dropdown";

const serviceOptions = [
  { to: "/about-us", title: "About us" },
  { to: "/contact-us", title: "Contact us" },
  { to: "/new-upadates", title: "What's new" },
];

const profileOptions = [
  { to: "/your-stories", title: "Your stories" },
  { to: "/your-profile", title: "Settings" },
];

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white"
      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
  }`;

function ThemeToggle() {
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={() => dispatch(changeTheme())}
      className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
        </svg>
      )}
    </button>
  );
}

function NavBar() {
  const isSignedIn = useSelector((state) => state.auth.status);
  const username = useSelector((state) => state.auth.userData?.username);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  // Close the phone menu whenever the page changes.
  useEffect(() => setMenuOpen(false), [location.pathname]);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await signOut();
    } catch (error) {
      // Still sign out locally if the server call fails (e.g. expired session).
      console.error(error);
    }
    dispatch(logout());
    resetAnalyticsUser();
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setSigningOut(false);
    createToast("You're signed out", "info");
    navigate("/sign-in");
  };

  const mainLinks = (
    <>
      <NavLink to={isSignedIn ? "/dashboard" : "/"} end className={linkClass}>
        Home
      </NavLink>
      {isSignedIn && (
        <>
          <NavLink to="/create-join-story" className={linkClass}>
            Write
          </NavLink>
          <NavLink to="/your-stories" className={linkClass}>
            Your stories
          </NavLink>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to={isSignedIn ? "/dashboard" : "/"} className="flex items-center gap-2">
          <img src="/inkwell.svg" alt="" className="h-7 w-7" />
          <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">InkWell</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {mainLinks}
          <Dropdown heading="More" options={serviceOptions} />
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {isSignedIn ? (
            <>
              <Dropdown heading={username || "Account"} options={profileOptions} align="right" />
              <Button variant="empty" size="sm" onClick={handleLogout} loading={signingOut}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/sign-in")}>
                Sign in
              </Button>
              <Button size="sm" onClick={() => navigate("/sign-up")}>
                Sign up
              </Button>
            </>
          )}
        </div>

        {/* Phone */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-lg p-2 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={menuOpen ? "M6 18 18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}
              />
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 pb-4 pt-2 dark:border-zinc-800 dark:bg-zinc-950 md:hidden">
          <div className="flex flex-col gap-1">
            {mainLinks}
            {isSignedIn && (
              <NavLink to="/your-profile" className={linkClass}>
                Settings
              </NavLink>
            )}
            {serviceOptions.map((option) => (
              <NavLink key={option.to} to={option.to} className={linkClass}>
                {option.title}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 flex gap-2 border-t border-zinc-200 pt-3 dark:border-zinc-800">
            {isSignedIn ? (
              <Button variant="empty" className="w-full" onClick={handleLogout} loading={signingOut}>
                Log out
              </Button>
            ) : (
              <>
                <Button variant="empty" className="flex-1" onClick={() => navigate("/sign-in")}>
                  Sign in
                </Button>
                <Button className="flex-1" onClick={() => navigate("/sign-up")}>
                  Sign up
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default NavBar;
