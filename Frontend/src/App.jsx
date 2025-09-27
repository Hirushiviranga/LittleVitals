import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";

//  Import pages/components
import BabyRecords from "./Components/babyrecords";
import DailyMeals from "./Components/dailymeals";
import Height from "./Components/heighttracking";
import Weight from "./Components/weighttracking";
import Signin from "./Components/signin";
import Dashboard from "./Components/dashboard";
import Home from "./Components/home";
import DoctorReviews from "./Components/doctorreviews";
import Tips from "./Components/tips";
import About from "./Components/about";
import Contact from "./Components/contact";
import BabyProfile from "./Components/babyprofile";
import Footer from "./Components/Footer";
import MedicalRecords from "./Components/MedicalRecords";
import ClinicalData from "./Components/clinicaldata";

// Import Navbars
import Navbar1 from "./Components/navbar1";
import Navbar2 from "./Components/navbar2";

// Import Admin components & PrivateRoute
import AdminLogin from "./Components/AdminLogin";
import PrivateRoute from "./Components/PrivateRoute";

// Import global CSS
import "./app.css";

// ---------------- Layout Components ---------------- //
const PublicLayout = ({ children }) => (
  <>
    <Navbar1 />
    {children}
    <Footer />
  </>
);

const PrivateLayout = ({ children }) => (
  <>
    <Navbar2 />
    {children}
    <Footer />
  </>
);

// ---------------- Admin Login Wrapper ---------------- //
const AdminLoginWrapper = () => {
  const location = useLocation();

  // Only allow access if navigated from Navbar
  if (location.state?.fromNavbar) {
    return <AdminLogin />;
  } else {
    // Redirect to home if someone types URL manually
    return <Navigate to="/" replace />;
  }
};

// ---------------- Main App ---------------- //
const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Public Pages with Navbar1 */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

          {/* Dashboard Page with Baby ID */}
          <Route
            path="/dashboard/:babyId"
            element={
              <PrivateLayout>
                <Dashboard />
              </PrivateLayout>
            }
          />

          {/* Baby Records (No Navbar/Footer) */}
          <Route path="/babyrecords" element={<BabyRecords />} />

          {/* Medical Records (No Navbar/Footer) */}
          <Route path="/medical/:babyId" element={<MedicalRecords />} />

          {/* Clinical Data (No Navbar/Footer) */}
          <Route
            path="/clinical/:babyId"
            element={
              <PrivateRoute>
                <ClinicalData />
              </PrivateRoute>
            }
          />

          {/* Other Private Pages */}
          <Route
            path="/dailymeals/:id"
            element={
              <PrivateLayout>
                <DailyMeals />
              </PrivateLayout>
            }
          />
          <Route
            path="/heighttracking/:id"
            element={
              <PrivateLayout>
                <Height />
              </PrivateLayout>
            }
          />
          <Route
            path="/weighttracking/:id"
            element={
              <PrivateLayout>
                <Weight />
              </PrivateLayout>
            }
          />
          <Route
            path="/doctorreviews/:id"
            element={
              <PrivateLayout>
                <DoctorReviews />
              </PrivateLayout>
            }
          />
          <Route
            path="/tips"
            element={
              <PrivateLayout>
                <Tips />
              </PrivateLayout>
            }
          />
          

          {/* Baby Profile */}
          <Route
            path="/babyrecords/:babyId"
            element={
              <PrivateLayout>
                <BabyProfile />
              </PrivateLayout>
            }
          />

          {/* Auth Pages (no Navbar/Footer) */}
          <Route path="/signin" element={<Signin />} />

          {/* Admin Login (only via Navbar) */}
          <Route path="/admin-login" element={<AdminLoginWrapper />} />

          {/* Fallback Page */}
          <Route
            path="*"
            element={
              <h2 style={{ textAlign: "center", marginTop: "50px" }}>
                404 – Page Not Found
              </h2>
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;



