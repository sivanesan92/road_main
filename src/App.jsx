import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import "./App.css";

import HomePage from "./pages/Home";
import Login from "./Pages/login/Login";
import Signup from "./pages/login/Signup";
import AdminLogin from "./pages/login/AdminLogin";
import DepartmentLogin from "./pages/login/DepartmentLogin";

import UserProfile from "./pages/UserProfile";
import AdminProfile from "./pages/AdminProfile";
import DepartmentDashboard from "./pages/DepartmentDashboard";
import RoadMapPage from './pages/RoadSegmentMap';
function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<HomePage />} />
         <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/adminLogin" element={<AdminLogin />} />
        <Route path="/departmentLogin" element={<DepartmentLogin />} />
        <Route path="/road-map" element={<RoadMapPage />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/admin-profile" element={<AdminProfile />} />
        <Route path="/dept-dashboard" element={<DepartmentDashboard />} />
      </Routes>
    </div>
  );
}

export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
