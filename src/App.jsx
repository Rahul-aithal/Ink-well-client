import { Suspense, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import { identifyUser, resetAnalyticsUser } from "./lib/analytics";
import { setSessionExpiredHandler } from "./apis/apiInstace";
import { getUser } from "./apis/user";
import { logout, updateUser } from "./store/AuthSlice";
import { createToast } from "./lib/utils";
import { Spinner } from "./components/ui/button";

function App() {
  const theme = useSelector((state) => state.theme.theme);
  const userData = useSelector((state) => state.auth.userData);
  const isSignedIn = useSelector((state) => state.auth.status);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Start each page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // If the session can't be renewed, sign out here too and send them to sign in.
  useEffect(() => {
    setSessionExpiredHandler(() => {
      dispatch(logout());
      resetAnalyticsUser();
      createToast("Your session ended. Please sign in again.", "info");
      navigate("/sign-in");
    });
  }, [dispatch, navigate]);

  // On load, check a remembered sign-in is still valid and refresh the user's details.
  useEffect(() => {
    if (!isSignedIn) return;
    getUser()
      .then((response) => {
        const user = response.data?.data;
        if (user) dispatch(updateUser({ _id: user._id, username: user.username, email: user.email }));
      })
      .catch(() => {});
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    identifyUser(userData);
  }, [userData]);

  useEffect(() => {
    const html = document.querySelector("html");
    html.classList.remove("dark", "light");
    html.classList.add(theme);
  }, [theme]);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
      <NavBar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <Suspense
          fallback={
            <div className="flex justify-center py-20 text-zinc-400">
              <Spinner className="h-6 w-6" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ToastContainer theme={theme} position="top-center" />
    </div>
  );
}

export default App;
