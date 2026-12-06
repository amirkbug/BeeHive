import ProtectedRoute from "./pages/ProtectedRoute";
import Loading from "./pages/Loading";

import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ThemeContextProvider } from "./contexts/ThemeContext";

// Pages
const Authentication = lazy(() => import("./pages/Authentication"));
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

function App() {
  return (
    <ThemeContextProvider>
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="*" element={<PageNotFound />} />

            <Route index element={<Authentication />} />

            <Route path="comming-soong" element={<CommingSoon />} />

            <Route element={<ProtectedRoute />}>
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
  );
}

export default App;
