
import React, { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Eye, EyeOff, CheckCircle2, Circle } from "lucide-react";
import { toast } from "sonner";
import { API_BASE_URL } from "../../lib/api";

export function PasswordResetConfirmation() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") || "";
  const code = searchParams.get("code") || "";

  // Redirect to login if no email or code parameter
  useEffect(() => {
    if (!email || !code) {
      toast.error("Invalid reset link", {
        description: "Please use the link from your email or request a new password reset.",
      });
      navigate("/auth/login");
    }
  }, [email, code, navigate]);

  // Password validation checks
  const passwordChecks = useMemo(() => {
    return {
      minLength: password.length >= 8,
      hasUpperAndLower: /[a-z]/.test(password) && /[A-Z]/.test(password),
      hasNumberAndSpecial: /[0-9]/.test(password) && /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };
  }, [password]);

  const allRequirementsMet = passwordChecks.minLength && passwordChecks.hasUpperAndLower && passwordChecks.hasNumberAndSpecial;

  // TanStack Query mutation for password reset
  const resetPasswordMutation = useMutation({
    mutationFn: async (newPassword: string) => {
      const response = await fetch(`${API_BASE_URL}/api/reset-password-with-otp/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          code: code,
          new_password: newPassword,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || errorData.detail || "Failed to reset password");
      }

      return response.json();
    },
    onSuccess: () => {
      toast.success("Password reset successfully!", {
        description: "Your password has been updated. Redirecting to login...",
        duration: 3000,
      });

      setTimeout(() => {
        navigate("/auth/login");
      }, 1500);
    },
    onError: (error: Error) => {
      toast.error("Password reset failed", {
        description: error.message || "Something went wrong. Please try again.",
        duration: 5000,
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords don't match", {
        description: "Please ensure both passwords are the same.",
      });
      return;
    }

    // Check all password requirements
    if (!allRequirementsMet) {
      toast.error("Password requirements not met", {
        description: "Please ensure your password meets all requirements.",
      });
      return;
    }

    resetPasswordMutation.mutate(password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-3">
          Reset Password
        </h1>
        <p className="text-sm text-gray-600 text-center mb-8">
          Please enter your new password below. Make sure it meets all security requirements to keep your account safe.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* New Password field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm New Password field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Password Requirements */}
          <div className="space-y-2 mt-2">
            <div className="flex items-center gap-2">
              {passwordChecks.minLength ? (
                <CheckCircle2 size={18} className="text-green-600" />
              ) : (
                <Circle size={18} className="text-gray-300" />
              )}
              <span className={`text-sm ${passwordChecks.minLength ? 'text-green-600 font-medium' : 'text-gray-600'}`}>
                At least 8 characters
              </span>
            </div>
            <div className="flex items-center gap-2">
              {passwordChecks.hasUpperAndLower ? (
                <CheckCircle2 size={18} className="text-green-600" />
              ) : (
                <Circle size={18} className="text-gray-300" />
              )}
              <span className={`text-sm ${passwordChecks.hasUpperAndLower ? 'text-green-600 font-medium' : 'text-gray-600'}`}>
                An uppercase and lowercase letter
              </span>
            </div>
            <div className="flex items-center gap-2">
              {passwordChecks.hasNumberAndSpecial ? (
                <CheckCircle2 size={18} className="text-green-600" />
              ) : (
                <Circle size={18} className="text-gray-300" />
              )}
              <span className={`text-sm ${passwordChecks.hasNumberAndSpecial ? 'text-green-600 font-medium' : 'text-gray-600'}`}>
                A number and a special character
              </span>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={resetPasswordMutation.isPending || !allRequirementsMet}
            className="w-full bg-blue-500 text-yellow-400 font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {resetPasswordMutation.isPending ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                <span>Resetting Password...</span>
              </div>
            ) : (
              "Verify & Set Password"
            )}
          </button>

          {/* Login link */}
          <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => navigate('/auth/login')}
              className="text-sm text-blue-600 hover:text-blue-700 hover:underline font-medium"
            >
              Already set up? Log in here.
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
