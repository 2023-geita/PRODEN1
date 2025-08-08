'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthCard from '@/components/auth/AuthCard';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { logout } from '@/lib/api/authApi';

export default function LogoutPage() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    performLogout();
  }, []);

  const performLogout = async () => {
    try {
      const response = await logout();
      
      if (response.success || response.error?.includes('already logged out')) {
        // Wait a moment to show success message
        setTimeout(() => {
          router.push('/login');
        }, 1500);
      } else {
        setError(response.error || 'Failed to log out. Please try again.');
        setIsLoggingOut(false);
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setIsLoggingOut(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    setIsLoggingOut(true);
    performLogout();
  };

  const handleRedirectToLogin = () => {
    router.push('/login');
  };

  if (isLoggingOut && !error) {
    return (
      <AuthCard
        title="Signing Out"
        description="Please wait while we securely sign you out of your account."
      >
        <div className="space-y-6">
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-600">Clearing your session...</p>
          </div>

          <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 p-4 rounded-lg">
            <CheckCircle className="h-5 w-5" />
            <div>
              <p className="font-medium">Successfully signed out!</p>
              <p className="text-xs text-green-700 mt-1">
                Redirecting you to the login page...
              </p>
            </div>
          </div>
        </div>
      </AuthCard>
    );
  }

  if (error) {
    return (
      <AuthCard
        title="Sign Out Error"
        description="We encountered an issue while signing you out."
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-4 rounded-lg">
            <AlertCircle className="h-5 w-5" />
            <span>{error}</span>
          </div>

          <div className="text-center space-y-4">
            <p className="text-sm text-gray-600">
              You can still access the login page to sign back in or try logging out again.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleRetry}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={handleRedirectToLogin}
                className="flex-1 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Go to Login
              </button>
            </div>
          </div>
        </div>
      </AuthCard>
    );
  }

  // This shouldn't be reached, but just in case
  return (
    <AuthCard
      title="Signed Out"
      description="You have been successfully signed out."
    >
      <div className="text-center">
        <button
          onClick={handleRedirectToLogin}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Return to Login
        </button>
      </div>
    </AuthCard>
  );
}