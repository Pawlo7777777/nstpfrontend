import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import LoginRegister from "./nstp/LoginRegister";
import DashboardStudent from "./nstp/DashboardStudent";
import Attendance from "./nstp/Attendance";
import DashboardAdmin from "./nstp/DashboardAdmin";
import Notifications from "./nstp/Notifications";
import StudentProfile from "./nstp/StudentProfile";
import GenerateQr from "./nstp/GenerateQr";
import "./App.css";
import SuperAdminDashboard from "./nstp/SuperAdminDashboard";
import TermsOfService from "./nstp/TermOfService";
import ContactSupport from "./nstp/ContactSupport";
import PrivacyPolicy from "./nstp/PrivacyPolicy";
import PostEvent from "./nstp/PostEvent"
import PostAnnouncement from "./nstp/PostAnnouncement";
import LandingPage from "./nstp/LandingPage";
import NotFound from "./nstp/NotFound";

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("authToken") !== null;
  console.log("ProtectedRoute - isAuthenticated:", isAuthenticated);

  if (!isAuthenticated) {
    console.log("Redirecting to login...");
    return <Navigate to="/login" replace />;
  }

  console.log("Access granted to protected route.");
  return children;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LandingPage />
            </motion.div>
          }
        />

        <Route
          path="/login"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoginRegister />
            </motion.div>
          }
        />
        <Route
          path="/dashboard"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DashboardStudent />
            </motion.div>
          }
        />
        <Route
          path="/view-attendance"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Attendance />
            </motion.div>
          }
        />
        <Route
          path="/notifications"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Notifications />
            </motion.div>
          }
        />
        <Route
          path="/profile"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <StudentProfile />
            </motion.div>
          }
        />
        <Route
          path="/contact-support"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ContactSupport />
            </motion.div>
          }
        />
        <Route
          path="/term-of-service"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <TermsOfService />
            </motion.div>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PrivacyPolicy />
            </motion.div>
          }
        />
        <Route
          path="/super-admin"
          element={
            <ProtectedRoute>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <SuperAdminDashboard />
              </motion.div>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard-admin"
          element={
            <ProtectedRoute>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <DashboardAdmin />
              </motion.div>
            </ProtectedRoute>
          }
        />
        <Route
          path="/post-announcement"
          element={
            <ProtectedRoute>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <PostAnnouncement />
              </motion.div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/post-event"
          element={
            <ProtectedRoute>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <PostEvent />
              </motion.div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/generate-qr"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <GenerateQr />
            </motion.div>
          }
        />
        <Route
          path="/landing-page"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LandingPage />
            </motion.div>
          }
        />
        <Route
          path="*"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <NotFound/>
            </motion.div>
          }

        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>

  );
}

export default App;