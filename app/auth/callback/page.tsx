'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import AuthCard from '@/components/auth/AuthCard';
import { handleOAuthCallback } from '@/lib/api/authApi';

export default function OAuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get('code');
      const state = searchParams.get('state');

      if (!code) {
        setError('Authorization code is missing. Please try signing in again.');
        return;
      }

      try {
        const response = await handleOAuthCallback(code, state || '');

        if (response.success && response.data) {
          // Set user state cookies for smart routing if available from API response
          if (response.data.user) {
            const user = response.data.user;
            // Set cookies based on user data from API
            document.cookie = `first_time_user=${user.status === 'pending_setup' ? 'true' : 'false'}; path=/`;
            document.cookie = `law_firm_setup_required=${user.law_firm_id ? 'false' : 'true'}; path=/`;
            document.cookie = `email_verified=${user.status === 'active' ? 'true' : 'false'}; path=/`;
            document.cookie = `subscription_active=true; path=/`; // Assume active if they can OAuth login
          }

          // Use redirect URL from backend or fallback to dashboard
          const redirectUrl = response.data.redirect_url || response.data.redirect_path || '/dashboard';
          router.replace(redirectUrl);
        } else {
          setError(response.error || 'OAuth authentication failed. Please try again.');
        }
      } catch (error) {
        setError('Network error during OAuth authentication. Please try again.');
      }
    };

    handleCallback();
  }, [searchParams, router]);

  if (error) {
    return (
      <AuthCard
        title="Authentication Error"
        description="There was an error during the OAuth authentication process."
      >
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-red-600 text-sm bg-red-50 p-4 rounded-lg mb-4">
              {error}
            </div>
            <button
              onClick={() => router.push('/login')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Return to Login
            </button>
          </div>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Completing Authentication"
      description="Please wait while we complete your sign-in..."
    >
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    </AuthCard>
  );
}