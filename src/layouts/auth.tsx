import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";
import  OtpAccountValidation from "../pages/auth/OtpAccountValidation";
import { PasswordResetConfirmation } from "../pages/auth/PasswordResetConfirmation";
import AccountActivation from "../pages/auth/AccountActivation";
import { Toaster } from "../components/ui/sonner";

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      <Toaster 
        position="top-center" 
        richColors
        closeButton
        duration={4000}
      />
      <Routes>
        {/* Default redirect to login */}
        <Route path="/" element={<Navigate to="/auth/login" replace />} />
        
        {/* Authentication routes */}
        <Route path="login" element={<Login />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="verify-otp" element={<OtpAccountValidation />} />

        <Route path="set-new-password" element={<PasswordResetConfirmation />} />
        <Route path="account-activation" element={<AccountActivation />} />

        {/* Catch any undefined auth routes and redirect to login */}
        <Route path="*" element={<Navigate to="/auth/login" replace />} />
      </Routes>
    </div>
  );
};

export default AuthLayout;
