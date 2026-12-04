import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { Dashboard } from './pages/Dashboard';
import { VoiceAssistant } from './pages/VoiceAssistant';
import { MedicineSearch } from './pages/MedicineSearch';
import { MedicineDetails } from './pages/MedicineDetails';
import { PrescriptionScan } from './pages/PrescriptionScan';
import { PrescriptionReview } from './pages/PrescriptionReview';
import { DispensingCheck } from './pages/DispensingCheck';
import { ActivityHistory } from './pages/ActivityHistory';
import { StaffManagement } from './pages/StaffManagement';
import { MedicineCatalogue } from './pages/MedicineCatalogue';
import { Settings } from './pages/Settings';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Pharmacy Staff & Admin Application */}
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="assistant" element={<VoiceAssistant />} />
            <Route path="medicines" element={<MedicineSearch />} />
            <Route path="medicines/search" element={<MedicineSearch />} />
            <Route path="medicines/:medicineId" element={<MedicineDetails />} />
            <Route path="prescription/scan" element={<PrescriptionScan />} />
            <Route path="prescription/:prescriptionId/verify" element={<PrescriptionReview />} />
            <Route path="dispense/:caseId" element={<DispensingCheck />} />
            <Route path="history" element={<ActivityHistory />} />
            <Route path="admin/staff" element={<StaffManagement />} />
            <Route path="catalogue" element={<MedicineCatalogue />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
