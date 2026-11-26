import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { ProfileProvider } from './context/ProfileContext';
import { BusinessPage } from './pages/BusinessPage';
import { CalendarPage } from './pages/CalendarPage';
import { DailyDetailsPage } from './pages/DailyDetailsPage';
import { Dashboard } from './pages/Dashboard';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <ProfileProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/day/:dateStr" element={<DailyDetailsPage />} />
            <Route path="/business" element={<BusinessPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </ProfileProvider>
  );
}
