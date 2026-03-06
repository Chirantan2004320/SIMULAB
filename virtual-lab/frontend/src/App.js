import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoutes.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import ExperimentRunner from "./pages/ExperimentRunner.jsx";

// 🌐 Public Pages
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Labs from "./pages/Labs.jsx";

// 🔒 Protected Pages
import Dashboard from "./pages/Dashboard.jsx";
import Profile from "./components/Profile.jsx";

// 🧪 Dynamic Lab System
import LabViewer from "./pages/LabViewer.jsx";
// ❌ TEMPORARILY COMMENT THIS
// import ExperimentRunner from "./pages/ExperimentRunner.jsx";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>

          {/* ================= PUBLIC ROUTES ================= */}
          <Route path="/" element={<Home />} />

          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />

          {/* ================= LABS LIST ================= */}
          <Route path="/labs" element={<Labs />} />

          {/* ================= PROTECTED ROUTES ================= */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* ================= LAB VIEWER ================= */}
          <Route
            path="/labs/:labId"
            element={
              <ProtectedRoute>
                <LabViewer />
              </ProtectedRoute>
            }
          />

          {/* ✅ DEBUG VERSION — EXPERIMENT RUNNER */}
          <Route
  path="/labs/:labId/:expId"
  element={
    <ProtectedRoute>
      <ExperimentRunner />
    </ProtectedRoute>
  }
/>

          {/* ================= 404 ================= */}
          <Route
            path="*"
            element={
              <h2 style={{ textAlign: "center", marginTop: "50px" }}>
                404 - Page Not Found
              </h2>
            }
          />

        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;