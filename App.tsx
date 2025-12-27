import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';

import LoginPage from './components/LoginPage';
import AdminDashboard from './components/admin/AdminDashboard';
import CreateAssignment from './components/admin/CreateAssignment';
import ViewAssignments from './components/admin/ViewAssignments';
import SubmissionsPage from './components/admin/SubmissionsPage';
import AdminGrades from './components/admin/AdminGrades';
import StudentDashboard from './components/student/StudentDashboard';
import AssignmentsPage from './components/student/AssignmentsPage';
import SubmitAssignment from './components/student/SubmitAssignment';
import StudentGrades from './components/student/StudentGrades';

export interface User {
  role: 'admin' | 'student';
  name: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (role: 'admin' | 'student', email: string) => {
    setUser({
      role,
      name: role === 'admin' ? 'Admin User' : 'John Doe',
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            !user ? (
              <LoginPage onLogin={handleLogin} />
            ) : (
              <Navigate to={user.role === 'admin' ? '/admin' : '/student'} />
            )
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            user?.role === 'admin' ? (
              <AdminDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/admin/create-assignment"
          element={
            user?.role === 'admin' ? (
              <CreateAssignment user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/admin/assignments"
          element={
            user?.role === 'admin' ? (
              <ViewAssignments user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/admin/submissions"
          element={
            user?.role === 'admin' ? (
              <SubmissionsPage user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/admin/grades"
          element={
            user?.role === 'admin' ? (
              <AdminGrades user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Student Routes */}
        <Route
          path="/student"
          element={
            user?.role === 'student' ? (
              <StudentDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/student/assignments"
          element={
            user?.role === 'student' ? (
              <AssignmentsPage user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/student/submit/:id"
          element={
            user?.role === 'student' ? (
              <SubmitAssignment user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/student/grades"
          element={
            user?.role === 'student' ? (
              <StudentGrades user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
