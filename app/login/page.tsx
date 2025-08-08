'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthCard from '@/components/auth/AuthCard';
import FormField from '@/components/auth/FormField';
import SubmitButton from '@/components/auth/SubmitButton';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { AlertCircle } from 'lucide-react';
import { signin } from '@/lib/api/authApi';

interface LoginFormData {
  username: string;
  password: string;
  rememberMe: boolean;
}

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    username: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleInputChange = (field: keyof LoginFormData) => (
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

  const handleRememberMeChange = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      rememberMe: checked
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    // Enhanced validation
    const validationErrors: Record<string, string> = {};
    if (!formData.username.trim()) validationErrors.username = 'Username is required';
    if (!formData.password) {
      validationErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      validationErrors.password = 'Password must be at least 6 characters';
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const signinData = {
        username: formData.username,
        password: formData.password,
      };

      const response = await signin(signinData);

      if (response.success && response.data) {
        // Set user state cookies for smart routing if available from API response
        if (response.data.user) {
          const user = response.data.user;
          // Set cookies based on user data from API
          document.cookie = `first_time_user=${user.status === 'pending_setup' ? 'true' : 'false'}; path=/`;
          document.cookie = `law_firm_setup_required=${user.law_firm_id ? 'false' : 'true'}; path=/`;
          document.cookie = `email_verified=${user.status === 'active' ? 'true' : 'false'}; path=/`;
          document.cookie = `subscription_active=true; path=/`; // Assume active if they can login
        } else {
          // Fallback for basic setup
          document.cookie = 'first_time_user=false; path=/';
          document.cookie = 'law_firm_setup_required=false; path=/';
          document.cookie = 'email_verified=true; path=/';
          document.cookie = 'subscription_active=true; path=/';
        }
        
        // Show brief success message before redirect
        setApiError(null);
        
        // Use redirect URL from backend or fallback to dashboard
        const redirectUrl = response.data.redirect_url || response.data.redirect_path || '/dashboard';
        router.push(redirectUrl);
      } else {
        if (response.error?.includes('not confirmed') || response.error?.includes('not verified')) {
          setApiError('Please verify your email address before signing in.');
        } else if (response.error?.includes('Invalid credentials') || response.error?.includes('Incorrect username or password')) {
          setApiError('Invalid username or password. Please check your credentials and try again.');
        } else {
          setApiError(response.error || 'Sign in failed. Please try again.');
        }
      }
    } catch (error) {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthCard
      title="Welcome Back to Denning"
      description="Sign in to your account to access your comprehensive legal practice management platform."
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

        <FormField
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleInputChange('password')}
          error={errors.password}
          required
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Checkbox
              id="rememberMe"
              checked={formData.rememberMe}
              onCheckedChange={handleRememberMeChange}
            />
            <Label htmlFor="rememberMe" className="text-sm text-gray-600 cursor-pointer">
              Remember me
            </Label>
          </div>
          <Link 
            href="/forgot-password" 
            className="text-sm text-blue-600 hover:text-blue-700 underline"
          >
            Forgot password?
          </Link>
        </div>

        <SubmitButton
          loading={isLoading}
          loadingText="Signing In..."
        >
          Sign In
        </SubmitButton>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium underline">
              Create account
            </Link>
          </p>
        </div>

      </form>
    </AuthCard>
  );
}