import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import VerifierLogin from "./pages/VerifierLogin";
import AdminLogin from "./pages/AdminLogin";
import StudentRegister from "./pages/StudentRegister";
import StudentDashboard from "./pages/StudentDashboard";
import UploadCredential from "./pages/UploadCredential";
import CredentialResult from "./pages/CredentialResult";
import VerifierDashboard from "./pages/VerifierDashboard";
import VerifierCredentialResult from "./pages/VerifierCredentialResult";
import AdminDashboard from "./pages/AdminDashboard";
import AdminStudents from "./pages/AdminStudents";
import AdminVerifiers from "./pages/AdminVerifiers";
import AdminCredentials from "./pages/AdminCredentials";
import AdminActivityLogs from "./pages/AdminActivityLogs";
import AdminSettings from "./pages/AdminSettings";
import StudentCredentials from "./pages/StudentCredentials";
import StudentVerifyCredential from "./pages/StudentVerifyCredential";
import StudentProfile from "./pages/StudentProfile";
import StudentSettings from "./pages/StudentSettings";
import VerifierVerifyCredential from "./pages/VerifierVerifyCredential";
import VerifierProfile from "./pages/VerifierProfile";
import VerifierSettings from "./pages/VerifierSettings";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/student/register" element={<StudentRegister />} />
          <Route path="/verifier/login" element={<VerifierLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Student Routes */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/upload-credential"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <UploadCredential />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/credential-result"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <CredentialResult />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/credentials"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentCredentials />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/verify"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentVerifyCredential />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/verify-credential"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentVerifyCredential />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/profile"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/settings"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentSettings />
              </ProtectedRoute>
            }
          />

          {/* Protected Verifier Routes */}
          <Route
            path="/verifier/dashboard"
            element={
              <ProtectedRoute allowedRoles={["verifier"]}>
                <VerifierDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/verifier/verify-credential"
            element={
              <ProtectedRoute allowedRoles={["verifier"]}>
                <VerifierVerifyCredential />
              </ProtectedRoute>
            }
          />
          <Route
            path="/verifier/credential-result"
            element={
              <ProtectedRoute allowedRoles={["verifier"]}>
                <VerifierCredentialResult />
              </ProtectedRoute>
            }
          />
          <Route
            path="/verifier/profile"
            element={
              <ProtectedRoute allowedRoles={["verifier"]}>
                <VerifierProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/verifier/settings"
            element={
              <ProtectedRoute allowedRoles={["verifier"]}>
                <VerifierSettings />
              </ProtectedRoute>
            }
          />

          {/* Protected Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/students"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminStudents />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/verifiers"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminVerifiers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/credentials"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminCredentials />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/activity-logs"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminActivityLogs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminSettings />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;