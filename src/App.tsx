import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import UploadDocuments from './pages/UploadDocuments';
import AIChat from './pages/AIChat';
import AssetDashboard from './pages/AssetDashboard';
import ComplianceDashboard from './pages/ComplianceDashboard';
import Reports from './pages/Reports';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="upload" element={<UploadDocuments />} />
          <Route path="chat" element={<AIChat />} />
          <Route path="assets" element={<AssetDashboard />} />
          <Route path="compliance" element={<ComplianceDashboard />} />
          <Route path="reports" element={<Reports />} />
        </Route>
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
