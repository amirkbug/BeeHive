import ProtectedRoute from "./pages/ProtectedRoute";
import OuterLoading from "./pages/OuterLoading";

import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeContextProvider } from "./contexts/ThemeContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";

// Pages
const Authentication = lazy(() => import("./pages/Authentication"));
const ChangePassPage = lazy(() => import("./pages/ChangePassPage"));
const Analytics = lazy(() => import("./pages/Analytics"));

const Settings = lazy(() => import("./pages/Settings"));
const Data = lazy(() => import("./pages/Data"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const CommingSoon = lazy(() => import("./pages/CommingSoon"));

// Settings pages
const General = lazy(() => import("./features/settings/general/General"));

const Notifications = lazy(
  () => import("./features/settings/notifications/Notifications"),
);

const Customazation = lazy(
  () => import("./features/settings/customazation/Customazation"),
);

const KpiManegement = lazy(
  () => import("./features/settings/kpiManagement/KpiManegement"),
);

const AboutBeeHive = lazy(
  () => import("./features/settings/aboutBeeHive/AboutBeeHive"),
);

// Layout
const AppLayout = lazy(() => import("./ui/AppLayout"));

// Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <ThemeContextProvider>
          <BrowserRouter useTransitions={false}>
            <Suspense fallback={<OuterLoading />}>
              <Routes>
                <Route path="*" element={<PageNotFound />} />

                <Route index element={<Authentication />} />

                <Route path="comming-soong" element={<CommingSoon />} />

                <Route element={<ProtectedRoute />}>
                  <Route path="change-password" element={<ChangePassPage />} />
                  <Route path="app" element={<AppLayout />}>
                    <Route path="aboutus" element={<AboutUs />} />

                    <Route path="dashboard" element={<Dashboard />} />

                    <Route path="data" element={<Data />} />

                    <Route path="analytics" element={<Analytics />} />

                    <Route path="settings" element={<Settings />}>
                      <Route index element={<General />} />

                      <Route path="notifications" element={<Notifications />} />

                      <Route path="customazation" element={<Customazation />} />

                      <Route
                        path="kpi-management/:id"
                        element={<KpiManegement />}
                      />

                      <Route path="about-us" element={<AboutBeeHive />} />
                    </Route>
                  </Route>
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </ThemeContextProvider>
      </QueryClientProvider>

      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ margin: "8px" }}
        toastOptions={{
          duration: 3000,

          style: {
            fontSize: "14px",
            maxWidth: "500px",
            padding: "16px 24px",
            background: "var(--color-info-500)",
            color: "var(--color-neutral-100)",
          },

          success: {
            duration: 3000,
            style: {
              background: "var(--color-success-500)",
              color: "var(--color-neutral-100)",
            },
          },

          error: {
            duration: 5000,
            style: {
              background: "var(--color-destructive-500)",
              color: "var(--color-neutral-100)",
            },
          },
        }}
      />
    </>
  );
}

export default App;
