import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "../shared/components/AppLayout";
import { HomePage } from "../pages/HomePage";
import { TodayPage } from "../pages/TodayPage";
import { TogetherPage } from "../pages/TogetherPage";
import { ProfilePage } from "../pages/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "today", element: <TodayPage /> },
      { path: "together", element: <TogetherPage /> },
      { path: "profile", element: <ProfilePage /> },
    ],
  },
]);
