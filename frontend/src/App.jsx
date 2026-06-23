import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import TicketSubmission from './pages/TicketSubmission.jsx';
import SubmissionResult from './pages/SubmissionResult.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Analytics from './pages/Analytics.jsx';
import TicketDetails from './pages/TicketDetails.jsx';

function App() {
  return (
    <Router>
      <Routes>
        {/* Customer Portal */}
        <Route path="/" element={<TicketSubmission />} />
        <Route path="/result" element={<SubmissionResult />} />
        
        {/* Admin Dashboard Portal (Wrapped in MainLayout) */}
        <Route path="/admin" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="tickets/:id" element={<TicketDetails />} />
        </Route>

        {/* Catch-all Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
