// Client-side authentication utilities
import { getAccessToken, clearTokens } from './api/authApi';

// Check if user is authenticated (checks both localStorage and cookies)
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  
  // Check localStorage first
  const localToken = getAccessToken();
  if (localToken) return true;
  
  // Check cookies as fallback (for server-set tokens)
  const cookieToken = document.cookie
    .split(';')
    .find(row => row.trim().startsWith('access_token='));
  
  return !!cookieToken;
}

// Get current user authentication status and redirect if needed
export function requireAuth(redirectTo: string = '/login'): boolean {
  if (!isAuthenticated()) {
    // Clear any invalid tokens
    clearTokens();
    
    // Redirect to login
    window.location.href = redirectTo;
    return false;
  }
  
  return true;
}

// Handle logout (clear tokens and redirect)
export function handleLogout(): void {
  // Clear client tokens
  clearTokens();
  
  // Clear any auth-related cookies
  const authCookies = [
    'access_token',
    'first_time_user', 
    'law_firm_setup_required',
    'email_verified',
    'subscription_active'
  ];
  
  authCookies.forEach(cookie => {
    document.cookie = `${cookie}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  });
  
  // Redirect to login
  window.location.href = '/login';
}

// Check authentication status on app load
export async function validateAuthOnLoad(): Promise<boolean> {
  if (!isAuthenticated()) {
    return false;
  }

  // Optionally validate token with backend
  try {
    const { validateSession } = await import('./api/authApi');
    const response = await validateSession();
    
    if (!response.success) {
      clearTokens();
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Auth validation failed:', error);
    return false;
  }
}