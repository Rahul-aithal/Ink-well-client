import React, { lazy } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import { Home } from "./pages/Home.jsx";
import { SignupForm } from "./pages/SignUp.jsx";
import { SigninForm } from "./pages/SignIn.jsx";
import store from "./store/store.js";
import { Provider } from "react-redux";
import AuthProvider from "./components/AuthProvider.jsx";
// Pages behind sign-in or off the main path load on demand, so the home page loads faster.
const DashBorad = lazy(() => import("./pages/DashBorad.jsx"));
const Story = lazy(() => import("./pages/Story.jsx"));
const UsersStories = lazy(() => import("./pages/UsersStories.jsx"));
const EditStory = lazy(() => import("./pages/EditStory.jsx"));
const UserSettings = lazy(() => import("./pages/UserSettings.jsx"));
const AboutUs = lazy(() => import("./pages/AboutUs.jsx"));
const ContactUs = lazy(() => import("./pages/ContactUs.jsx"));
const NewsUpdates = lazy(() => import("./pages/NewsUpates.jsx"));
const ViewStory = lazy(() => import("./pages/ViewStory.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));
import { initAnalytics } from "./lib/analytics.js";

initAnalytics();

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/",

        element: <Home />,
      },
      {
        path: "/dashboard",
        element: (
          <AuthProvider authentication={true}>
            <DashBorad />
          </AuthProvider>
        ),
      },
      {
        path: "/sign-up",
        element: (
          <AuthProvider authentication={false}>
            <SignupForm />
          </AuthProvider>
        ),
      },
      {
        path: "/sign-in",
        element: (
          <AuthProvider authentication={false}>
            <SigninForm />
          </AuthProvider>
        ),
      },

      {
        path: "/create-join-story",
        element: (
          <AuthProvider authentication={true}>
            <Story />
          </AuthProvider>
        ),
      },
      {
        path: "/story/:storyId",
        element: (
          <AuthProvider authentication={true}>
            <ViewStory />
          </AuthProvider>
        ),
      },
      {
        path: "/view-story",
        element: (
          <AuthProvider authentication={true}>
            <ViewStory />
          </AuthProvider>
        ),
      },
      {
        path: "/your-stories",
        element: (
          <AuthProvider authentication={true}>
            <UsersStories />
          </AuthProvider>
        ),
      },
      {
        path: "/edit-stories",
        element: (
          <AuthProvider authentication={true}>
            <EditStory />
          </AuthProvider>
        ),
      },
      {
        path: "/your-profile",
        element: (
          <AuthProvider authentication={true}>
            <UserSettings />
          </AuthProvider>
        ),
      },
      {
        path: "/about-us",
        element: <AboutUs />,
      },
      {
        path: "/contact-us",
        element: <ContactUs />,
      },
      {
        path: "/new-upadates",
        element: <NewsUpdates />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
