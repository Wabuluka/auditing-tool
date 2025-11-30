import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { otpApi } from '../../lib/api';

interface OtpAccountValidationProps {
  codeLength?: number;
  maxAttempts?: number;
}

const OtpAccountValidation: React.FC<OtpAccountValidationProps> = ({ 
  codeLength = 6,
  maxAttempts = 3
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';

  const [verificationCode, setVerificationCode] = useState<string[]>(
    Array(codeLength).fill('')
  );
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Redirect if no email parameter
  useEffect(() => {
    if (!email) {
      navigate('/auth/login');
    }
  }, [email, navigate]);

  // TanStack Query mutation for OTP verification
  const verifyMutation = useMutation({
    mutationFn: (otpCode: string) => otpApi.verifyOtp(email, otpCode),
    onSuccess: () => {
      setAttempts(0);
      setError('');
      // Navigate to account activation page with email parameter
      navigate(`/auth/account-activation?email=${encodeURIComponent(email)}`);
    },
    onError: (error: Error) => {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      if (newAttempts >= maxAttempts) {
        setIsLocked(true);
        setError('Too many failed attempts. Please request a new OTP.');
      } else {
        setError(error.message || `Invalid OTP code. ${maxAttempts - newAttempts} attempts remaining.`);
      }

      setVerificationCode(Array(codeLength).fill(''));
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 10);
    },
  });

  // TanStack Query mutation for resending OTP
  const resendMutation = useMutation({
    mutationFn: () => otpApi.sendOtp(email),
    onSuccess: () => {
      setCountdown(30);
      setAttempts(0);
      setIsLocked(false);
      setError('');
      setVerificationCode(Array(codeLength).fill(''));
      
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 10);
    },
    onError: (error: Error) => {
      setError(error.message || 'Failed to resend OTP. Please try again.');
      setCountdown(0);
    },
  });

  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, codeLength);
  }, [codeLength]);

  // Handle initial locked state based on maxAttempts
  useEffect(() => {
    if (maxAttempts === 0) {
      setIsLocked(true);
    }
  }, [maxAttempts]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleVerifyCode = useCallback(async () => {
    if (isLocked || verifyMutation.isPending) return;

    const code = verificationCode.join('');
    if (code.length !== codeLength) {
      setError(`Please enter all ${codeLength} digits`);
      return;
    }

    setError('');
    verifyMutation.mutate(code);
  }, [verificationCode, codeLength, isLocked, verifyMutation]);

  useEffect(() => {
    const code = verificationCode.join('');
    if (code.length === codeLength && !verifyMutation.isPending && !isLocked) {
      handleVerifyCode();
    }
  }, [verificationCode, verifyMutation.isPending, codeLength, isLocked, handleVerifyCode]);

  const handleDigitChange = useCallback((index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    if (isLocked || verifyMutation.isPending) return;

    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
    setError('');

    // Auto-focus next input
    if (value && index < codeLength - 1) {
      setTimeout(() => {
        inputRefs.current[index + 1]?.focus();
      }, 10);
    }
  }, [verificationCode, isLocked, verifyMutation.isPending, codeLength]);

  const handleKeyDown = useCallback((index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isLocked || verifyMutation.isPending) return;

    if (e.key === 'Backspace') {
      if (verificationCode[index] === '') {
        // Move to previous field if current is empty
        if (index > 0) {
          const newCode = [...verificationCode];
          newCode[index - 1] = '';
          setVerificationCode(newCode);
          setTimeout(() => {
            inputRefs.current[index - 1]?.focus();
          }, 10);
        }
      } else {
        // Clear current field but stay focused
        const newCode = [...verificationCode];
        newCode[index] = '';
        setVerificationCode(newCode);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      setTimeout(() => {
        inputRefs.current[index - 1]?.focus();
      }, 10);
    } else if (e.key === 'ArrowRight' && index < codeLength - 1) {
      e.preventDefault();
      setTimeout(() => {
        inputRefs.current[index + 1]?.focus();
      }, 10);
    }
  }, [verificationCode, codeLength, isLocked, verifyMutation.isPending]);

  const handlePaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
    if (isLocked || verifyMutation.isPending) return;
    
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').replace(/\D/g, '');
    
    if (pasteData.length > 0) {
      const newCode = Array(codeLength).fill(''); // Start with empty array
      const digitsToPaste = pasteData.split('').slice(0, codeLength);
      
      digitsToPaste.forEach((digit, index) => {
        newCode[index] = digit;
      });
      
      setVerificationCode(newCode);
      setError('');
      
      // Focus the next empty field or last field
      const nextFocusIndex = Math.min(digitsToPaste.length, codeLength - 1);
      setTimeout(() => {
        inputRefs.current[nextFocusIndex]?.focus();
      }, 10);
    }
  }, [codeLength, isLocked, verifyMutation.isPending]);

  const handleResendEmail = () => {
    if (countdown > 0 || isLocked || resendMutation.isPending) return;
    resendMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="border-0 border-gray-300 rounded-lg shadow-sm bg-white p-1">
          <div className="p-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                {isLocked ? 'Account Locked' : 'Enter One-Time Password (OTP)'}
              </h1>

              <div className="space-y-2 mb-8">
                <p className="text-gray-600 text-sm">
                  {isLocked 
                    ? 'Too many failed attempts. Please request a new verification code.'
                    : 'Please check your registered email or phone for the One-Time Password (OTP) and enter it below.'}
                </p>
              </div>

              {error && (
                <div 
                  className="w-full mb-4 p-3 bg-red-50 border border-red-200 rounded-md"
                  data-testid="error-message"
                >
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              {!isLocked && (
                <>
                  <div className="flex justify-center gap-3 mb-6" data-testid="verification-inputs">
                    {verificationCode.map((digit, index) => (
                      <input
                        key={index}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleDigitChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={index === 0 ? handlePaste : undefined}
                        ref={(el: HTMLInputElement | null) => {
                          inputRefs.current[index] = el;
                        }}
                        className="w-12 h-12 text-center text-lg font-semibold bg-white text-gray-900 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent disabled:opacity-50"
                        disabled={verifyMutation.isPending || isLocked}
                        aria-label={`Digit ${index + 1} of ${codeLength}`}
                        data-testid={`verification-input-${index}`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleVerifyCode}
                    disabled={verificationCode.join('').length !== codeLength || verifyMutation.isPending || isLocked}
                    className="w-full py-3 rounded-lg font-semibold text-yellow-400 bg-blue-900 hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-4"
                    data-testid="verify-button"
                  >
                    {verifyMutation.isPending ? 'Verifying...' : 'Verify'}
                  </button>
                </>
              )}

              <div className="text-sm text-gray-600 mb-6">
                <button
                  className={`font-medium transition-colors ${
                    countdown > 0 || resendMutation.isPending || isLocked
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-blue-900 hover:text-blue-700'
                  }`}
                  onClick={handleResendEmail}
                  disabled={countdown > 0 || resendMutation.isPending || isLocked}
                  data-testid="resend-button"
                >
                  {resendMutation.isPending ? 'Sending...' : 
                   countdown > 0 ? `Resend in ${countdown}s` : 
                   'Resend OTP'}
                </button>
              </div>
            </div>

            <div className="text-center mt-6 text-xs text-gray-500">
              <p>Check your spam folder if you don't see the email</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpAccountValidation;