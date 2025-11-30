import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  
  const { forgotPassword, resetLoading, resetError } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("");

    if (!email) {
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      return;
    }

    const result = await forgotPassword({ email: email.toLowerCase() });

    if (result.success) {
      setSuccess("A password reset code has been sent to your email. Please check your inbox.");
      console.log("OTP sent successfully to:", email);
    }
  };

  const handleBackToLogin = () => {
    navigate('/auth/login');
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 w-full max-w-lg">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">
            Forgot your password
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Please enter the email address you'd like your password reset information sent to
          </p>
        </div>

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
            <div className="flex">
              <svg className="w-5 h-5 text-green-400 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <p className="text-sm text-green-700">{success}</p>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                onClick={handleBackToLogin}
                className="text-sm text-green-700 hover:text-green-600 font-medium underline focus:outline-none"
              >
                Back to Login
              </button>
            </div>
          </div>
        )}

        {!success && (
          <>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Enter email address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={resetLoading}
                  className={`w-full px-3 py-3 border rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                    resetError ? "border-red-400 bg-red-50" : "border-gray-300 bg-white"
                  } ${resetLoading ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
                {resetError && (
                  <p className="text-red-500 text-sm mt-2">{resetError}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={resetLoading}
                className={`w-full py-3 px-4 rounded-md text-sm font-medium transition-colors ${
                  resetLoading
                    ? "bg-gray-400 text-white cursor-not-allowed"
                    : "bg-blue-900 text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                }`}
              >
                {resetLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending OTP...
                  </span>
                ) : (
                  "Request an OTP"
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={handleBackToLogin}
                className="text-sm text-blue-600 hover:text-blue-500 font-medium transition-colors focus:outline-none focus:underline"
              >
                Back To Login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;