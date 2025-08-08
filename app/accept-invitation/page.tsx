'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AuthCard from '@/components/auth/AuthCard';
import FormField from '@/components/auth/FormField';
import PasswordField from '@/components/auth/PasswordField';
import SubmitButton from '@/components/auth/SubmitButton';
import { AlertCircle, UserCheck, Building2 } from 'lucide-react';
import { getInvitation, acceptInvitation } from '@/lib/api/authApi';

interface InvitationData {
  law_firm_name: string;
  inviter_name: string;
  email: string;
  role: string;
  expires_at: string;
}

interface AcceptInvitationFormData {
  username: string;
  password: string;
  confirmPassword: string;
}

export default function AcceptInvitationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('code') || searchParams.get('token') || '';
  const state = searchParams.get('state') || '';

  const [invitation, setInvitation] = useState<InvitationData | null>(null);
  const [formData, setFormData] = useState<AcceptInvitationFormData>({
    username: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingInvitation, setIsLoadingInvitation] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      loadInvitation();
    } else {
      setApiError('No invitation token provided. Please check your invitation link.');
      setIsLoadingInvitation(false);
    }
  }, [token]);

  const loadInvitation = async () => {
    try {
      const response = await getInvitation(token);
      if (response.success && response.data) {
        setInvitation(response.data);
      } else {
        setApiError(response.error || 'Invalid or expired invitation. Please contact the law firm for a new invitation.');
      }
    } catch (error) {
      setApiError('Failed to load invitation details. Please try again.');
    } finally {
      setIsLoadingInvitation(false);
    }
  };

  const handleInputChange = (field: keyof AcceptInvitationFormData) => (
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
    if (!formData.password) validationErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) {
      validationErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await acceptInvitation({
        token: token,
        user_name: formData.username,
        cognito_code: formData.password, // This might need adjustment based on backend expectations
      });

      if (response.success && response.data) {
        // Set user state cookies for smart routing if available from API response
        if (response.data.user) {
          const user = response.data.user;
          // Set cookies based on user data from API
          document.cookie = `first_time_user=${user.status === 'pending_setup' ? 'true' : 'false'}; path=/`;
          document.cookie = `law_firm_setup_required=${user.law_firm_id ? 'false' : 'true'}; path=/`;
          document.cookie = `email_verified=${user.status === 'active' ? 'true' : 'false'}; path=/`;
          document.cookie = `subscription_active=true; path=/`; // Assume active if they can accept invitation
        } else {
          // Fallback for invitation acceptance
          document.cookie = 'first_time_user=true; path=/';
          document.cookie = 'law_firm_setup_required=false; path=/'; // Assuming they're joining an existing firm
          document.cookie = 'email_verified=true; path=/';
          document.cookie = 'subscription_active=true; path=/';
        }

        // Use redirect URL from backend or fallback to dashboard
        const redirectUrl = response.data.redirect_url || response.data.redirect_path || '/dashboard';
        router.push(redirectUrl);
      } else {
        if (response.error?.includes('expired')) {
          setApiError('This invitation has expired. Please request a new invitation from the law firm.');
        } else if (response.error?.includes('already accepted')) {
          setApiError('This invitation has already been accepted. Please sign in instead.');
        } else {
          setApiError(response.error || 'Failed to accept invitation. Please try again.');
        }
      }
    } catch (error) {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingInvitation) {
    return (
      <AuthCard
        title="Loading Invitation"
        description="Please wait while we load your invitation details..."
      >
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </AuthCard>
    );
  }

  if (!invitation || apiError) {
    return (
      <AuthCard
        title="Invalid Invitation"
        description="We couldn't load your invitation details."
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-4 rounded-lg">
            <AlertCircle className="h-5 w-5" />
            <span>{apiError || 'Invalid invitation link.'}</span>
          </div>

          <div className="text-center space-y-4">
            <p className="text-sm text-gray-600">
              If you believe this is an error, please contact the law firm that invited you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Link 
                href="/login"
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
              >
                Sign In Instead
              </Link>
              <Link 
                href="/register"
                className="flex-1 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-center"
              >
                Create New Account
              </Link>
            </div>
          </div>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Accept Invitation"
      description="Complete your account to join the law firm."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Invitation Details */}
        <div className="bg-blue-50 p-4 rounded-lg space-y-3">
          <div className="flex items-center gap-3">
            <Building2 className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-blue-900">You're invited to join:</p>
              <p className="text-lg font-semibold text-blue-800">{invitation.law_firm_name}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <UserCheck className="h-4 w-4 text-blue-600" />
            <div className="text-sm text-blue-700">
              <p>Invited by: <strong>{invitation.inviter_name}</strong></p>
              <p>Role: <strong>{invitation.role}</strong></p>
              <p>Email: <strong>{invitation.email}</strong></p>
            </div>
          </div>
        </div>

        {apiError && (
          <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            <AlertCircle className="h-4 w-4" />
            <span>{apiError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          <FormField
            id="username"
            label="Choose Username"
            placeholder="Enter your preferred username"
            value={formData.username}
            onChange={handleInputChange('username')}
            error={errors.username}
            required
            autoComplete="username"
          />

          <div className="lg:row-span-2">
            <PasswordField
              id="password"
              label="Create Password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleInputChange('password')}
              error={errors.password}
              required
              autoComplete="new-password"
            />
          </div>
        </div>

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

        <SubmitButton
          loading={isLoading}
          loadingText="Accepting Invitation..."
        >
          Accept Invitation & Join
        </SubmitButton>

        <div className="text-center pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium underline">
              Sign in instead
            </Link>
          </p>
        </div>

        <div className="text-center">
          <div className="text-xs text-gray-500">
            💡 By accepting this invitation, you'll gain access to {invitation.law_firm_name}'s workspace
          </div>
        </div>
      </form>
    </AuthCard>
  );
}