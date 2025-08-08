'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AuthCard from '@/components/auth/AuthCard';
import FormField from '@/components/auth/FormField';
import PasswordField from '@/components/auth/PasswordField';
import SubmitButton from '@/components/auth/SubmitButton';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { confirmPasswordReset } from '@/lib/api/authApi';

interface ResetConfirmFormData {
  username: string;
  code: string;
  newPassword: string;
  confirmPassword: string;
}

export default function ForgotPasswordConfirmPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const usernameFromQuery = searchParams.get('username') || '';

  const [formData, setFormData] = useState<ResetConfirmFormData>({
    username: usernameFromQuery,
    code: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (field: keyof ResetConfirmFormData) => (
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
    setSuccess(false);

    // Simple validation
    const validationErrors: Record<string, string> = {};
    if (!formData.username) validationErrors.username = 'Username is required';
    if (!formData.code) validationErrors.code = 'Reset code is required';
    else if (!/^\d{6}$/.test(formData.code)) {
      validationErrors.code = 'Reset code must be 6 digits';
    }
    if (!formData.newPassword) validationErrors.newPassword = 'New password is required';
    if (formData.newPassword !== formData.confirmPassword) {
      validationErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await confirmPasswordReset({
        username: formData.username,
        code: formData.code,
        new_password: formData.newPassword,
      });

      if (response.success) {
        setSuccess(true);
        // Redirect to login after successful password reset
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      } else {
        if (response.error?.includes('expired') || response.error?.includes('invalid')) {
          setApiError('The reset code is invalid or has expired. Please request a new code.');
        } else {
          setApiError(response.error || 'Failed to reset password. Please try again.');
        }
      }
    } catch (error) {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <AuthCard
        title="Password Reset Successfully"
        description="Your password has been updated. You can now sign in with your new password."
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 p-4 rounded-lg">
            <CheckCircle className="h-5 w-5" />
            <div>
              <p className="font-medium">Password reset successful!</p>
              <p className="text-xs text-green-700 mt-1">
                Redirecting you to login page...
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link 
              href="/login"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue to Login
            </Link>
          </div>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Confirm Password Reset"
      description="Enter the reset code sent to your email and create a new password."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {apiError && (
          <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            <AlertCircle className="h-4 w-4" />
            <span>{apiError}</span>
          </div>
        )}

        <div className="space-y-6 lg:space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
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
              label="Reset Code"
              type="text"
              placeholder="Enter 6-digit reset code"
              value={formData.code}
              onChange={handleInputChange('code')}
              error={errors.code}
              required
              autoComplete="one-time-code"
              className="text-center text-lg font-mono tracking-wider"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            <PasswordField
              id="newPassword"
              label="New Password"
              placeholder="Create a new password"
              value={formData.newPassword}
              onChange={handleInputChange('newPassword')}
              error={errors.newPassword}
              required
              autoComplete="new-password"
            />

            <FormField
              id="confirmPassword"
              label="Confirm New Password"
              type="password"
              placeholder="Confirm your new password"
              value={formData.confirmPassword}
              onChange={handleInputChange('confirmPassword')}
              error={errors.confirmPassword}
              required
              autoComplete="new-password"
            />
          </div>
        </div>

        <SubmitButton
          loading={isLoading}
          loadingText="Resetting Password..."
        >
          Reset Password
        </SubmitButton>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Remember your password?{' '}
            <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium underline">
              Back to login
            </Link>
          </p>
        </div>

        <div className="text-center pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-600">
            Didn't receive the code?{' '}
            <Link href="/forgot-password" className="text-blue-600 hover:text-blue-700 font-medium underline">
              Request new code
            </Link>
          </p>
        </div>

        <div className="text-center">
          <div className="text-xs text-gray-500 space-y-1">
            <p>💡 Check your spam folder if you don't see the email</p>
            <p>⏰ Reset codes expire after 15 minutes</p>
          </div>
        </div>
      </form>
    </AuthCard>
  );
}