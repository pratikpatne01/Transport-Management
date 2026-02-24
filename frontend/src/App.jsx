import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./Registration/Register";
import VerifyOtp from "./Registration/VerifyOtp";
import Login from "./Login/login";
import Home from "./Home/Home";
import Dashboard from "./AdminDashboard/dashboard";
import AddVehical from "./AdminDashboard/Vehical/AddVehical";
import PrivateRoute from "./Routes/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/login" element={<Login />} />

        {/* ADMIN PROTECTED ROUTES */}
        <Route element={<PrivateRoute role="ADMIN" />}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/add-vehicle" element={<AddVehical />} />
        </Route>

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
