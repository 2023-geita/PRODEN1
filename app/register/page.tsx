'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthCard from '@/components/auth/AuthCard';
import FormField from '@/components/auth/FormField';
import PasswordField from '@/components/auth/PasswordField';
import SubmitButton from '@/components/auth/SubmitButton';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { AlertCircle } from 'lucide-react';
import { signup } from '@/lib/api/authApi';

interface RegistrationFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
  marketingConsent: boolean;
}

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<RegistrationFormData>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
    marketingConsent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleInputChange = (field: keyof RegistrationFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    // Clear field error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleCheckboxChange = (field: 'acceptTerms' | 'marketingConsent') => (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked
    }));

    // Clear field error when user interacts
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
    if (!formData.email) validationErrors.email = 'Email is required';
    if (!formData.password) validationErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) {
      validationErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.acceptTerms) {
      validationErrors.acceptTerms = 'You must accept the terms and conditions';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      // Prepare API request data
      const signupData = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      };

      const response = await signup(signupData);

      if (response.success) {
        // Set cookies for new user state
        document.cookie = 'first_time_user=true; path=/';
        document.cookie = 'law_firm_setup_required=true; path=/';
        document.cookie = 'email_verified=false; path=/';
        document.cookie = 'subscription_active=false; path=/';
        
        // Redirect to email verification page
        router.push(`/verify-email?username=${encodeURIComponent(formData.username)}`);
      } else {
        setApiError(response.error || 'Registration failed. Please try again.');
      }
    } catch (error) {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthCard
      title="Create Your Account"
      description="Join Denning to streamline your legal practice with powerful case management tools."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* API Error */}
        {apiError && (
          <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            <AlertCircle className="h-4 w-4" />
            <span>{apiError}</span>
          </div>
        )}

        <div className="space-y-6 lg:space-y-8">
          {/* Username and Email Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            <FormField
              id="username"
              label="Username"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleInputChange('username')}
              error={errors.username}
              required
              autoComplete="username"
            />

            <FormField
              id="email"
              label="Email Address"
              type="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleInputChange('email')}
              error={errors.email}
              required
              autoComplete="email"
            />
          </div>

          {/* Password Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            <PasswordField
              id="password"
              label="Password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleInputChange('password')}
              error={errors.password}
              required
              autoComplete="new-password"
            />

            <FormField
              id="confirmPassword"
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleInputChange('confirmPassword')}
              error={errors.confirmPassword}
              required
              autoComplete="new-password"
            />
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Checkbox
              id="acceptTerms"
              checked={formData.acceptTerms}
              onCheckedChange={handleCheckboxChange('acceptTerms')}
              className="mt-1"
            />
            <div className="space-y-1">
              <Label htmlFor="acceptTerms" className="text-sm font-medium cursor-pointer">
                I accept the{' '}
                <Link href="/terms" className="text-blue-600 hover:text-blue-700 underline">
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-blue-600 hover:text-blue-700 underline">
                  Privacy Policy
                </Link>
              </Label>
              {errors.acceptTerms && (
                <div className="flex items-center gap-2 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4" />
                  <span>{errors.acceptTerms}</span>
                </div>
              )}
            </div>
          </div>

          {/* Marketing Consent */}
          <div className="flex items-start gap-3">
            <Checkbox
              id="marketingConsent"
              checked={formData.marketingConsent}
              onCheckedChange={handleCheckboxChange('marketingConsent')}
              className="mt-1"
            />
            <Label htmlFor="marketingConsent" className="text-sm text-gray-600 cursor-pointer">
              I would like to receive updates about new features and legal practice tips
            </Label>
          </div>
        </div>

        {/* Submit Button */}
        <SubmitButton
          loading={isLoading}
          loadingText="Creating Account..."
        >
          Create Account
        </SubmitButton>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium underline">
              Sign in here
            </Link>
          </p>
        </div>
      </form>
    </AuthCard>
  );
}