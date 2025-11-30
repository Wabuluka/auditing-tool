import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { loginUser, clearError } from "../../store/slices/authSlice";
import type { LoginRequest } from "../../Types/auth";

export default function Login() {
  const [show1, setShow1] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading, isAuthenticated, error } = useAppSelector((state) => state.auth);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm<LoginRequest>();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/admin/dashboard");
    }
  }, [isAuthenticated, navigate]);

  // Clear errors when component unmounts or when starting fresh
  useEffect(() => {
    dispatch(clearError());
    setFormError(null);
    clearErrors();
  }, [dispatch, clearErrors]);

  // Handle server errors and display them on form fields
  useEffect(() => {
    if (error) {
      if (typeof error === 'string') {
        // If it's a general error, set it as form error
        setFormError(error);
      } else if (typeof error === 'object') {
        // If it's an object with field-specific errors
        Object.entries(error).forEach(([field, message]) => {
          if (field === 'username' || field === 'password') {
            setError(field as keyof LoginRequest, {
              type: 'server',
              message: message as string
            });
          } else {
            // For non-field specific errors, set as form error
            setFormError(message as string);
          }
        });
      }
    }
  }, [error, setError]);

  const onSubmit = async (data: LoginRequest) => {
    setFormError(null);
    clearErrors();
    
    try {
      const result = await dispatch(loginUser(data));
      if (loginUser.fulfilled.match(result)) {
        toast.success("Login successful!", {
          description: "Welcome back! Redirecting to your dashboard...",
        });
        setTimeout(() => {
          navigate("/admin/dashboard");
        }, 500);
      } else if (loginUser.rejected.match(result)) {
        // Error handling is now done in the useEffect above
        // The error will be displayed on the form fields
        console.error("Login failed:", result.payload);
      }
    } catch (err) {
      console.error("Login failed:", err);
      setFormError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden relative">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1929] via-[#1a3a52] to-[#111724] animate-gradient"></div>
      
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-500/20 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Left side - Welcome section */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-center px-16 text-white">
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-5xl font-bold leading-tight">
            Welcome Back!
            <br />
            <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Audit. Refine. Succeed
            </span>
          </h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-md">
            Empowering Firms with smarter Audit Solutions
          </p>
          
          {/* Decorative elements */}
          <div className="flex gap-2 pt-8">
            <div className="w-12 h-1 bg-white rounded-full"></div>
            <div className="w-12 h-1 bg-white/60 rounded-full"></div>
            <div className="w-12 h-1 bg-white/30 rounded-full"></div>
          </div>
          
          {/* Powered by ICPAU */}
          <div className="pt-6">
            <p className="text-sm text-blue-200 font-medium">
              Powered by <span className="text-white font-bold">Institute of Certified Public Accountants of Uganda</span>
            </p>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md">
          <Card className="backdrop-blur-xl bg-white/95 shadow-2xl border-0 animate-fade-in-up animation-delay-200">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Mobile logo */}
                <div className="flex justify-center mb-6">
                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="flex items-center space-x-2 hover:cursor-pointer"
                  >
                    <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#103a63] to-[#1a5080] rounded-lg shadow-md">
                      <svg className="w-6 h-6 text-[#FFEA39]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-[#103a63] leading-none tracking-tight">Audit Tool</h1>
                      <p className="text-sm font-semibold text-[#FFEA39] bg-[#103a63] px-2 py-0.5 rounded inline-block mt-1">for SMPs</p>
                    </div>
                  </button>
                </div>

                <div className="text-center lg:text-left space-y-2">
                  <h2 className="text-2xl font-bold text-gray-900 text-center">Login into your workspace</h2>
                  <p className="text-sm text-gray-500 text-center">
                    Enter your credentials to access your account
                  </p>
                </div>

                {/* General form error message */}
                {formError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-700 flex items-center gap-2">
                      <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {formError}
                    </p>
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-sm font-medium text-gray-700">
                    User name
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Enter your email or username"
                    className={`h-12 text-base border-gray-300 focus:border-blue-800 focus:ring-2 focus:ring-blue-200 transition-all ${
                      errors.username ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : ''
                    }`}
                    {...register("username", {
                      required: "Username is required",
                      minLength: {
                        value: 2,
                        message: "Username must be at least 2 characters"
                      }
                    })}
                  />
                  {errors.username && (
                    <p className="text-sm text-red-700 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.username.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                      Password
                    </Label>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      type={show1 ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      className={`h-12 text-base pr-12 border-gray-300 focus:border-blue-800 focus:ring-2 focus:ring-blue-200 transition-all ${
                        errors.password ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : ''
                      }`}
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters"
                        }
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setShow1((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                      title={show1 ? "Hide password" : "Show password"}
                    >
                      {show1 ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-red-700 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <Button 
                  className="w-full h-12 bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-900 text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02]" 
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Signing in...
                    </span>
                  ) : (
                    "Login"
                  )}
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <button
                      type="button"
                      onClick={() => navigate("/auth/forgot-password")}
                      className="px-4 bg-white text-blue-600 hover:text-blue-700 font-medium transition-colors"
                    >
                      Forgot your password?
                    </button>
                  </div>
                </div>

                <div className="text-center text-xs text-gray-600">
                  By continuing, you agree to our{' '}
                  <a href="#" className="text-blue-600 hover:text-blue-700 hover:underline font-medium">
                    Terms of use
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-blue-600 hover:text-blue-700 hover:underline font-medium">
                    Privacy Policy
                  </a>
                  .
                </div>

                <div className=" lg:hidden text-center pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500 font-medium">
                    Powered by <span className="text-[#103a63] font-bold">Institute of Certified Public Accountants of Uganda</span>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}