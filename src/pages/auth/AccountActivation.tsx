import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Eye, EyeOff, Check, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { accountApi } from "../../lib/api";

interface PasswordFormData {
  password: string;
  confirmPassword: string;
}

interface PasswordRequirement {
  text: string;
  met: boolean;
}

export default function AccountActivation() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") || "";

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PasswordFormData>();

  const password = watch("password", "");
  const confirmPassword = watch("confirmPassword", "");

  // Redirect to login if no email parameter
  useEffect(() => {
    if (!email) {
      toast.error("Missing email parameter", {
        description: "Please use the link from your email.",
        icon: "❌",
      });
      navigate("/auth/login");
    }
  }, [email, navigate]);

  // Password requirements validation
  const [requirements, setRequirements] = useState<PasswordRequirement[]>([
    { text: "At least 8 characters", met: false },
    { text: "An uppercase and lowercase letter", met: false },
    { text: "A number and a special character", met: false },
  ]);

  useEffect(() => {
    const hasMinLength = password.length >= 8;
    const hasUpperAndLower = /[a-z]/.test(password) && /[A-Z]/.test(password);
    const hasNumberAndSpecial = /\d/.test(password) && /[!@#$%^&*(),.?":{}|<>]/.test(password);

    setRequirements([
      { text: "At least 8 characters", met: hasMinLength },
      { text: "An uppercase and lowercase letter", met: hasUpperAndLower },
      { text: "A number and a special character", met: hasNumberAndSpecial },
    ]);
  }, [password]);

  const allRequirementsMet = requirements.every((req) => req.met);

  // TanStack Query mutation for account activation
  const activationMutation = useMutation({
    mutationFn: (data: PasswordFormData) =>
      accountApi.activateAccount(email, data.password, data.confirmPassword),
    onSuccess: () => {
      toast.success("Account activated successfully!", {
        description: "Your password has been set. Redirecting to login...",
        icon: "✓",
      });

      setTimeout(() => {
        navigate("/auth/login");
      }, 1500);
    },
    onError: (error: Error) => {
      toast.error("Activation failed", {
        description: error.message || "Something went wrong. Please try again.",
        icon: "❌",
      });
    },
  });

  const onSubmit = async (data: PasswordFormData) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords don't match", {
        description: "Please ensure both passwords are the same.",
        icon: "🔒",
      });
      return;
    }

    if (!allRequirementsMet) {
      toast.error("Password requirements not met", {
        description: "Please ensure your password meets all requirements.",
        icon: "⚠️",
      });
      return;
    }

    activationMutation.mutate(data);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 relative overflow-hidden">

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md px-4 animate-fadeInUp">
        <Card className="backdrop-blur-sm bg-white/95 shadow-2xl border-0">
          <CardContent className="pt-8 pb-8 px-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                Account Activation
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed text-center">
               Your verification is complete. As the final step of your account activation process, please set a 
               new password to secure your account credentials.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* New Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  New Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="New Password"
                    className={`h-12 pr-12 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all ${
                      errors.password ? "border-red-500" : ""
                    }`}
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <X size={14} />
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                  Confirm New Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="confirm new password"
                    className={`h-12 pr-12 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all ${
                      errors.confirmPassword ? "border-red-500" : ""
                    }`}
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <X size={14} />
                    {errors.confirmPassword.message}
                  </p>
                )}
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <X size={14} />
                    Passwords do not match
                  </p>
                )}
              </div>

              {/* Password Requirements */}
              <div className="space-y-3 py-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div
                      className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        requirement.met
                          ? "bg-green-500 border-green-500"
                          : "border-gray-300 bg-white"
                      }`}
                    >
                      {requirement.met && <Check size={14} className="text-white" />}
                    </div>
                    <span
                      className={`text-sm transition-colors ${
                        requirement.met ? "text-gray-700 font-medium" : "text-gray-500"
                      }`}
                    >
                      {requirement.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={activationMutation.isPending || !allRequirementsMet}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-yellow-400 font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {activationMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                    <span>Setting Password...</span>
                  </div>
                ) : (
                  "Verify & Set Password"
                )}
              </Button>

              {/* Already set up link */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => navigate("/auth/login")}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors"
                >
                  Already set up? Log in here.
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
