// API helpers for authentication endpoints - Backend Integration

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

// Token management helpers
const getAccessToken = () => (typeof window !== 'undefined' ? localStorage.getItem('access_token') : null);
const getRefreshToken = () => (typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null);
const getUserName = () => (typeof window !== 'undefined' ? localStorage.getItem('user_name') : null);

const setTokens = (accessToken: string, refreshToken?: string, userName?: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', accessToken);
    if (refreshToken) localStorage.setItem('refresh_token', refreshToken);
    if (userName) localStorage.setItem('user_name', userName);
  }
};

const clearTokens = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_name');
  }
};

// API Response interfaces matching backend
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp?: string;
}

export interface SigninResponse {
  success: boolean;
  message: string;
  data: {
    message: string;
    redirect_url: string;
    redirect_path?: string;
    access_token?: string;
    refresh_token?: string;
    user_name?: string;
    user?: {
      user_id: string;
      email: string;
      user_name: string;
      accounttype: string;
      law_firm_id: string;
      user_group_id: string;
      permissions: string[];
      settings: {
        timezone: string;
        language: string;
        theme: string;
      };
      status: string;
      cognito_sub_id: string;
      created_at: string;
      updated_at: string;
      last_login: string;
    };
    expires_in: number;
  };
  timestamp: string;
}

// Request interfaces
export interface SignupRequest {
  username: string;
  email: string;
  password: string;
}

export interface SigninRequest {
  username: string;
  password: string;
}

export interface EmailVerificationRequest {
  username: string;
  code: string;
}

export interface ResendCodeRequest {
  username: string;
}

export interface PasswordResetRequest {
  username: string;
}

export interface PasswordResetConfirmRequest {
  username: string;
  code: string;
  new_password: string;
}

export interface AcceptInvitationRequest {
  token: string;
  user_name: string;
  cognito_code: string;
}

export interface CompleteLawFirmSetupRequest {
  law_firm_name: string;
  address: {
    city: string;
    country: string;
    county: string;
    postal_code: string;
  };
  contact_info: {
    email: string;
    phone: string;
    website: string;
  };
  billing_info: {
    kra_pin: string;
    billing_address: string;
    payment_method: string;
  };
  settings: {
    jurisdiction: string;
    default_language: string;
    features_enabled: string[];
  };
  subscription_tier: string;
}

export interface SendInvitationRequest {
  email: string;
  name: string;
  user_group_id: string;
  permissions: string[];
  expires_at?: string;
  message?: string;
}

// Core API fetch function with auto-refresh
export async function apiFetch(path: string, init: RequestInit = {}, retry = true): Promise<Response> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init.headers as any)
  };

  // Add Authorization header if we have a token
  const token = getAccessToken();
  if (!headers.Authorization && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    credentials: 'include'
  });

  // Handle 401 - attempt token refresh
  if (response.status === 401 && getRefreshToken() && getUserName() && retry) {
    try {
      const refreshResponse = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          refresh_token: getRefreshToken(),
          username: getUserName()
        })
      });

      if (refreshResponse.ok) {
        const refreshData = await refreshResponse.json();
        if (refreshData.data?.access_token) {
          setTokens(refreshData.data.access_token);
          // Retry the original request once
          return apiFetch(path, init, false);
        }
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }

    // If refresh failed, clear tokens and redirect to login
    clearTokens();
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }

  return response;
}

// Helper function to handle API responses
async function handleApiResponse<T>(response: Response): Promise<ApiResponse<T>> {
  try {
    const result = await response.json();
    
    if (!response.ok) {
      return {
        success: false,
        error: result.error || result.message || 'Request failed',
        ...result
      };
    }

    return result;
  } catch (error) {
    return {
      success: false,
      error: 'Network error. Please check your connection and try again.',
    };
  }
}

class AuthApi {
  // User Registration
  async signup(data: SignupRequest): Promise<ApiResponse> {
    const response = await apiFetch('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return handleApiResponse(response);
  }

  // User Login
  async signin(data: SigninRequest): Promise<ApiResponse<SigninResponse['data']>> {
    const response = await apiFetch('/auth/signin', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    const result = await handleApiResponse<SigninResponse['data']>(response);
    
    // Store tokens if present in response
    if (result.success && result.data) {
      const { access_token, refresh_token, user_name, user } = result.data;
      if (access_token) {
        setTokens(
          access_token,
          refresh_token,
          user_name || user?.user_name
        );
      }
    }

    return result;
  }

  // Email Verification
  async verifyEmail(data: EmailVerificationRequest): Promise<ApiResponse> {
    const response = await apiFetch('/auth/verify', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return handleApiResponse(response);
  }

  // Resend Verification Code
  async resendCode(data: ResendCodeRequest): Promise<ApiResponse> {
    const response = await apiFetch('/auth/resend-code', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return handleApiResponse(response);
  }

  // Password Reset Request
  async requestPasswordReset(username: string): Promise<ApiResponse> {
    const response = await apiFetch('/auth/request-password-reset', {
      method: 'POST',
      body: JSON.stringify({ username }),
    });
    return handleApiResponse(response);
  }

  // Password Reset Confirmation
  async confirmPasswordReset(data: PasswordResetConfirmRequest): Promise<ApiResponse> {
    const response = await apiFetch('/auth/confirm-password-reset', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return handleApiResponse(response);
  }

  // Session Validation
  async validateSession(): Promise<ApiResponse> {
    const response = await apiFetch('/auth/validate', {
      method: 'GET',
    });
    return handleApiResponse(response);
  }

  // Token Refresh
  async refreshToken(data: { refresh_token: string; username: string }): Promise<ApiResponse> {
    const response = await apiFetch('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return handleApiResponse(response);
  }

  // User Logout
  async logout(): Promise<ApiResponse> {
    const response = await apiFetch('/auth/logout', {
      method: 'POST',
    });
    
    // Clear local tokens regardless of response
    clearTokens();
    
    return handleApiResponse(response);
  }

  // Get invitation details
  async getInvitation(token: string): Promise<ApiResponse> {
    const response = await apiFetch(`/auth/invitation/${token}`, {
      method: 'GET',
    });
    return handleApiResponse(response);
  }

  // Accept invitation
  async acceptInvitation(data: AcceptInvitationRequest): Promise<ApiResponse<SigninResponse['data']>> {
    const response = await apiFetch('/auth/accept-invitation', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    const result = await handleApiResponse<SigninResponse['data']>(response);
    
    // Store tokens if present in response
    if (result.success && result.data) {
      const { access_token, refresh_token, user_name, user } = result.data;
      if (access_token) {
        setTokens(
          access_token,
          refresh_token,
          user_name || user?.user_name || data.user_name
        );
      }
    }

    return result;
  }

  // Send invitation
  async sendInvitation(data: SendInvitationRequest): Promise<ApiResponse> {
    const response = await apiFetch('/auth/invite', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return handleApiResponse(response);
  }

  // Get invitations list
  async getInvitations(params: {
    email?: string;
    status?: string;
    limit?: number;
    offset?: number;
    order_by?: string;
  } = {}): Promise<ApiResponse> {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, value.toString());
      }
    });

    const queryString = searchParams.toString();
    const endpoint = `/auth/invitations${queryString ? `?${queryString}` : ''}`;

    const response = await apiFetch(endpoint, {
      method: 'GET',
    });
    return handleApiResponse(response);
  }

  // Complete law firm setup
  async completeLawFirmSetup(data: CompleteLawFirmSetupRequest): Promise<ApiResponse> {
    const response = await apiFetch('/auth/complete-setup', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return handleApiResponse(response);
  }

  // Initiate OAuth2 login
  async initiateOAuthLogin(redirect = '/dashboard'): Promise<ApiResponse> {
    const response = await apiFetch(`/auth/login?redirect=${encodeURIComponent(redirect)}`, {
      method: 'GET',
    });
    
    const result = await handleApiResponse<{ auth_url?: string }>(response);
    
    // If successful, redirect user to auth URL
    if (result.success && result.data?.auth_url) {
      window.location.href = result.data.auth_url;
    }
    
    return result;
  }

  // OAuth Callback
  async handleOAuthCallback(code: string, state: string): Promise<ApiResponse<SigninResponse['data']>> {
    const response = await apiFetch(`/auth/callback?code=${code}&state=${state}`, {
      method: 'GET',
    });

    const result = await handleApiResponse<SigninResponse['data']>(response);
    
    // Store tokens if present in response
    if (result.success && result.data) {
      const { access_token, refresh_token, user_name, user } = result.data;
      if (access_token) {
        setTokens(
          access_token,
          refresh_token,
          user_name || user?.user_name
        );
      }
    }

    return result;
  }

  // Update user custom fields
  async updateUserFields(data: {
    user_id: string;
    law_firm_id?: string;
    user_group_id?: string;
    permissions?: string[];
  }): Promise<ApiResponse> {
    const response = await apiFetch('/auth/users/custom-fields', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return handleApiResponse(response);
  }
}

// Create singleton instance
export const authApi = new AuthApi();

// Export individual functions for easier usage
export const {
  signup,
  signin,
  verifyEmail,
  resendCode,
  requestPasswordReset,
  confirmPasswordReset,
  validateSession,
  refreshToken,
  logout,
  getInvitation,
  acceptInvitation,
  sendInvitation,
  getInvitations,
  completeLawFirmSetup,
  initiateOAuthLogin,
  handleOAuthCallback,
  updateUserFields,
} = authApi;

// Export token management utilities
export { clearTokens, getAccessToken, getRefreshToken, getUserName };