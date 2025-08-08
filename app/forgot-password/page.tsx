'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthCard from '@/components/auth/AuthCard';
import FormField from '@/components/auth/FormField';
import SubmitButton from '@/components/auth/SubmitButton';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { requestPasswordReset } from '@/lib/api/authApi';

interface ForgotPasswordFormData {
  username: string;
}

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<ForgotPasswordFormData>({
    username: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (field: keyof ForgotPasswordFormData) => (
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
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await requestPasswordReset(formData.username);

      if (response.success) {
        setSuccess(true);
        // Show success and redirect after delay as specified in your prompt
        setTimeout(() => {
          router.push(`/forgot-password/confirm?username=${encodeURIComponent(formData.username)}`);
        }, 2000);
      } else {
        setApiError(response.error || 'Failed to send reset code. Please try again.');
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
        title="Reset Code Sent"
        description="We've sent a password reset code to your email address."
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 p-4 rounded-lg">
            <CheckCircle className="h-5 w-5" />
            <div>
              <p className="font-medium">Reset code sent successfully!</p>
              <p className="text-xs text-green-700 mt-1">
                Redirecting you to confirm the reset code...
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">
              Check your email for the reset code sent to: <strong>{formData.username}</strong>
            </p>
            <Link 
              href={`/forgot-password/confirm?username=${encodeURIComponent(formData.username)}`}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              Continue to reset confirmation
            </Link>
          </div>

          <div className="text-center pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-600">
              Remember your password?{' '}
              <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium underline">
                Back to login
              </Link>
            </p>
          </div>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Reset Your Password"
      description="Enter your username and we'll send you a code to reset your password."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {apiError && (
          <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            <AlertCircle className="h-4 w-4" />
            <span>{apiError}</span>
          </div>
        )}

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

        <SubmitButton
          loading={isLoading}
          loadingText="Sending Reset Code..."
        >
          Send Reset Code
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
            Don't have an account?{' '}
            <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium underline">
              Create account
            </Link>
          </p>
        </div>

        <div className="text-center">
          <div className="text-xs text-gray-500">
            💡 We'll send a 6-digit reset code to your registered email address
          </div>
        </div>
      </form>
    </AuthCard>
  );
}