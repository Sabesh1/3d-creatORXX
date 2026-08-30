import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Forbidden, NotFound } from './pages/ErrorPages';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DashboardLayout } from './layouts/DashboardLayout';

import { EmployeeDashboard } from './pages/employee/Dashboard';
import { EmployeeProfile } from './pages/employee/Profile';
import { EmployeeAttendance } from './pages/employee/Attendance';
import { EmployeeLeave } from './pages/employee/Leave';
import { EmployeePayroll } from './pages/employee/Payroll';
import { AdminDashboard } from './pages/admin/Dashboard';
import { EmployeeList } from './pages/admin/Employees';
import { AdminAttendance } from './pages/admin/Attendance';
import { AdminLeaveApprovals } from './pages/admin/LeaveApprovals';
import { AdminPayroll } from './pages/admin/Payroll';
import { AdminReports } from './pages/admin/Reports';
import { Notifications } from './pages/Notifications';
import { Settings } from './pages/Settings';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/403" element={<Forbidden />} />
            
            {/* Employee Routes */}
            <Route element={<ProtectedRoute allowedRoles={['Employee', 'Admin']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
                <Route path="/employee/profile" element={<EmployeeProfile />} />
                <Route path="/employee/attendance" element={<EmployeeAttendance />} />
                <Route path="/employee/leave" element={<EmployeeLeave />} />
                <Route path="/employee/payroll" element={<EmployeePayroll />} />
                <Route path="/employee/notifications" element={<Notifications />} />
              </Route>
            </Route>

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/employees" element={<EmployeeList />} />
                <Route path="/admin/attendance" element={<AdminAttendance />} />
                <Route path="/admin/leave" element={<AdminLeaveApprovals />} />
                <Route path="/admin/payroll" element={<AdminPayroll />} />
                <Route path="/admin/reports" element={<AdminReports />} />
                <Route path="/admin/notifications" element={<Notifications />} />
              </Route>
            </Route>
            
            <Route element={<ProtectedRoute allowedRoles={['Employee', 'Admin']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/settings" element={<Settings />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </AuthProvider>
    </DataProvider>
    </ThemeProvider>
  );
}

export default App;
