'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AuthCard from '@/components/auth/AuthCard';
import FormField from '@/components/auth/FormField';
import SubmitButton from '@/components/auth/SubmitButton';
import { Button } from '@/components/ui/button';
import { AlertCircle, Mail, CheckCircle } from 'lucide-react';
import { verifyEmail, resendCode } from '@/lib/api/authApi';

interface VerificationFormData {
  username: string;
  code: string;
}

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const usernameFromQuery = searchParams.get('username') || '';

  const [formData, setFormData] = useState<VerificationFormData>({
    username: usernameFromQuery,
    code: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [resendSuccess, setResendSuccess] = useState(false);

  useEffect(() => {
    if (resendSuccess) {
      const timer = setTimeout(() => setResendSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [resendSuccess]);

  const handleInputChange = (field: keyof VerificationFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    // Simple validation
    const validationErrors: Record<string, string> = {};
    if (!formData.username) validationErrors.username = 'Username is required';
    if (!formData.code) validationErrors.code = 'Verification code is required';
    else if (!/^\d{6}$/.test(formData.code)) {
      validationErrors.code = 'Verification code must be 6 digits';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await verifyEmail({
        username: formData.username,
        code: formData.code,
      });

      if (response.success) {
        // Redirect to login after successful verification
        router.push('/login');
      } else {
        if (response.error?.includes('expired') || response.error?.includes('invalid')) {
          setApiError('The verification code is invalid or has expired. Please request a new code.');
        } else {
          setApiError(response.error || 'Verification failed. Please try again.');
        }
      }
    } catch (error) {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!formData.username) return;
    
    setIsResending(true);
    setApiError(null);

    try {
      const response = await resendCode({
        username: formData.username,
      });

      if (response.success) {
        setResendSuccess(true);
      } else {
        setApiError(response.error || 'Failed to resend verification code. Please try again.');
      }
    } catch (error) {
      setApiError('Failed to resend verification code. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AuthCard
      title="Verify Your Email"
      description="We've sent a verification code to your email address. Please enter the code below to continue."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {resendSuccess && (
          <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 p-3 rounded-lg">
            <CheckCircle className="h-4 w-4" />
            <span>Verification code sent! Please check your email.</span>
          </div>
        )}

        {apiError && (
          <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            <AlertCircle className="h-4 w-4" />
            <span>{apiError}</span>
          </div>
        )}

        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-blue-900">Verification code sent to:</p>
              <p className="text-sm text-blue-700">{formData.username || 'your email address'}</p>
            </div>
          </div>
        </div>

        <FormField
          id="username"
          label="Username"
          placeholder="Enter your username"
          value={formData.username}
          onChange={handleInputChange('username')}
          error={errors.username}
          required
          autoComplete="username"
        />

        <FormField
          id="code"
          label="Verification Code"
          type="text"
          placeholder="Enter 6-digit verification code"
          value={formData.code}
          onChange={handleInputChange('code')}
          error={errors.code}
          required
          autoComplete="one-time-code"
          className="text-center text-lg font-mono tracking-wider"
        />

        <SubmitButton
          loading={isLoading}
          loadingText="Verifying..."
        >
          Verify Email
        </SubmitButton>

        <div className="text-center space-y-4">
          <div className="text-sm text-gray-600">
            Didn't receive the code?
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleResendCode}
            disabled={isResending || !formData.username}
            className="w-full"
          >
            {isResending ? 'Sending...' : 'Resend Verification Code'}
          </Button>
        </div>

        <div className="text-center pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-600">
            Need to use a different username?{' '}
            <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium underline">
              Create new account
            </Link>
          </p>
        </div>

        <div className="text-center">
          <div className="text-xs text-gray-500 space-y-1">
            <p>💡 Check your spam folder if you don't see the email</p>
            <p>⏰ Verification codes expire after 15 minutes</p>
          </div>
        </div>
      </form>
    </AuthCard>
  );
}