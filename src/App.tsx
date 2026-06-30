import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { LeadsPage } from './pages/LeadsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { CalendarPage } from './pages/CalendarPage';
import { UsersPage } from './pages/UsersPage';
import { SettingsPage } from './pages/SettingsPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/dashboard"
        element={<AppLayout><DashboardPage /></AppLayout>}
      />
      <Route
        path="/leads"
        element={<AppLayout><LeadsPage /></AppLayout>}
      />
      <Route
        path="/analytics"
        element={<AppLayout><AnalyticsPage /></AppLayout>}
      />
      <Route
        path="/calendar"
        element={<AppLayout><CalendarPage /></AppLayout>}
      />
      <Route
        path="/users"
        element={<AppLayout><UsersPage /></AppLayout>}
      />
      <Route
        path="/settings"
        element={<AppLayout><SettingsPage /></AppLayout>}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
