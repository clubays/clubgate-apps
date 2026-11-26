import { lazy, Suspense } from "react";
import { HashRouter, Route, Routes } from "react-router";
import { init } from "@clubays/clubgate-sdk";
import RouteSync from "@/components/RouteSync";
import { ClubgateProvider } from "@/context/ClubgateContext";
import Layout from "@/components/Layout";
import Spinner from "@/components/Spinner";

import { BusinessPage } from "./pages/BusinessPage";
import { CalendarPage } from "./pages/CalendarPage";
import { DailyDetailsPage } from "./pages/DailyDetailsPage";
import { Dashboard } from "./pages/Dashboard";
import { SettingsPage } from "./pages/SettingsPage";
const NotFound = lazy(() => import("./pages/NotFound"));

if (import.meta.env.VITE_HOST_ORIGIN) {
  init({ hostOrigin: import.meta.env.VITE_HOST_ORIGIN });
}

// HashRouter: the app is served from /<version>/ inside the Clubays iframe,
// so hash routes work without any base-path setup. RouteSync mirrors the
// current route into the Clubays page URL.
export default function App() {
  return (
    <ClubgateProvider>
      <HashRouter>
        <Suspense fallback={<Spinner />}>
          <RouteSync />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/day/:dateStr" element={<DailyDetailsPage />} />
              <Route path="/business" element={<BusinessPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </ClubgateProvider>
  );
}
