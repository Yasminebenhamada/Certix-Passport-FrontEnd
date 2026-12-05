
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastProvider } from "./components/ui/global/Toast";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import App from "./App";
import { SettingsPage } from "./pages/dashboard/settings/SettingsPage";
import ExperiencePage from "./pages/dashboard/experiences/ExperiencePage";
import ActivitiesPage from "./pages/dashboard/activities/ActivitiesPage";
import PersonalProjectsPage from "./pages/dashboard/projects/PersonalProjectsPage";
import HelpPage from "./pages/dashboard/help/HelpPage";
import CertificationsPage from "./pages/dashboard/certifications/CertificationsPage";
import PassportPage from "./pages/dashboard/passport/PassportPage";
import AchievementsPage from "./pages/dashboard/AchievementsPage";

function Certix() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/app" element={<App />} />
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          <Route
            path="passport"
            element={<PassportPage />}
          />

          <Route
            path="achievements"
            element={<AchievementsPage />}
          />

          <Route
            path="certifications"
            element={<CertificationsPage />}
          />

          <Route
            path="experiences"
            element={<ExperiencePage />}
          />

          <Route
            path="activities"
            element={<ActivitiesPage />}
          />

          <Route
            path="projects"
            element={<PersonalProjectsPage />}
          />

          <Route
            path="badges"
            element={<Page title="Badges & milestones" />}
          />

          <Route
            path="settings"
            element={<SettingsPage />}
          />

          <Route
            path="help"
            element={<HelpPage />}
          />
        </Route>

        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />
      </Routes>
    </ToastProvider>
  );
}

function Page({ title }: { title: string }) {
  return (
    <section>
      <h1>{title}</h1>
      <p>Manage your {title.toLowerCase()} here.</p>
    </section>
  );
}

export default Certix;
