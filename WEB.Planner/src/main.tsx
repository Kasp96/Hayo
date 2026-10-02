import "./styles/globals.css";
import "./styles/theme.css";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.js";
import { AuthLoginSection } from "./views/auth/AuthLoginSection/AuthLoginSection";
import { AuthSignupSection } from "./views/auth/AuthSignupSection/AuthSignupSection";
import { AuthForgotPassSection } from "./views/auth/AuthForgotPassSection/AuthForgotPassSection";
import { AuthResetPassSection } from "./views/auth/AuthResetPassSection/AuthResetPassSection";
import { AuthVerifySuccessSection } from "./views/auth/AuthVerifySection/AuthVerifySuccessSection";
import { ProfileSetupView } from "./views/profileSetup/ProfileSetupView";
import { AuthVerifyPendingSection } from "./views/auth/AuthVerifySection/AuthVerifyPendingSection";
import { MainMenuView } from "./views/MainMenu/MainMenuView";
import { NotFoundView } from "./views/notFound/NotFoundView";
import { LoadingScreen } from "./views/LoadingScreen/LoadingScreen";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const router = createBrowserRouter([
  {
    element: <App />,
    path: "/",

    children: [
      {
        element: <MainMenuView />,
        path: "/main",
      },
      {
        element: <AuthLoginSection />,
        path: "/",
      },
      {
        element: <AuthSignupSection />,
        path: "/sign-up",
      },
      {
        element: <AuthForgotPassSection />,
        path: "/users/forgot-password",
      },
      {
        element: <AuthResetPassSection />,
        path: "/users/reset-password",
      },
      {
        element: <AuthVerifyPendingSection />,
        path: "/users/verify-pending",
      },
      {
        element: <AuthVerifySuccessSection />,
        path: "/users/verify",
      },
      {
        element: <ProfileSetupView />,
        path: "/profile-setup",
      },
      { element: <NotFoundView />, path: "*" },
    ],
  },
  { element: <LoadingScreen />, path: "/login/success" },
]);

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>,
);
