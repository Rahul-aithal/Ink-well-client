import { Suspense, useEffect } from "react";
import { Outlet } from "react-router";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import { identifyUser } from "./lib/analytics";
import { Spinner } from "./components/ui/button";

function App() {
  const theme = useSelector((state) => state.theme.theme);
  const userData = useSelector((state) => state.auth.userData);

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
