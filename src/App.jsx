import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';

// Layout & Global Components
import AdminLayout from './layout/AdminLayout';
import Login from './pages/auth/Login';

// Admin Functional Pages
import Dashboard from './pages/dashboard/Dashboard';
import CarsManagement from './pages/CarsManagement';
import Reservations from './pages/Reservations';
import Contracts from './pages/Contracts';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              
              {/* The three main pillars you requested */}
              <Route path="cars" element={<CarsManagement />} />
              <Route path="reservations" element={<Reservations />} />
              <Route path="contracts" element={<Contracts />} />
            </Route>
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;