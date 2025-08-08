import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that require authentication
const protectedRoutes = [
  '/dashboard',
  '/onboarding/setup',
  '/files',
  '/documents',
  '/tasks',
  '/diary',
  '/file',
  '/document',
  '/task',
  '/draft',
];

// Routes that should redirect to dashboard if already authenticated
const authRoutes = [
  '/login',
  '/register',
  '/verify-email',
  '/forgot-password',
  '/accept-invitation',
];

// Public routes that don't require any authentication checks
const publicRoutes = [
  '/',
  '/terms',
  '/privacy',
  '/logout',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if user has access token cookie or in localStorage (for hybrid approach)
  const cookieAccessToken = request.cookies.get('access_token')?.value;
  
  // Note: localStorage tokens are checked client-side in the app
  // For middleware, we primarily rely on cookies, but the app handles both
  const isAuthenticated = !!cookieAccessToken;
  
  // Check user state cookies for onboarding flow
  const isFirstTimeUser = request.cookies.get('first_time_user')?.value === 'true';
  const lawFirmSetupRequired = request.cookies.get('law_firm_setup_required')?.value === 'true';
  const emailVerified = request.cookies.get('email_verified')?.value === 'true';
  const subscriptionActive = request.cookies.get('subscription_active')?.value === 'true';

  // Handle protected routes
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  );

  if (isProtectedRoute && !isAuthenticated) {
    // Redirect to login if trying to access protected route without authentication
    const loginUrl = new URL('/login', request.url);
    // Add redirect query parameter to return after login
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Handle auth routes (redirect to dashboard if already authenticated)
  const isAuthRoute = authRoutes.some(route => 
    pathname.startsWith(route)
  );

  if (isAuthRoute && isAuthenticated) {
    // Check if there's a redirect parameter
    const redirectUrl = request.nextUrl.searchParams.get('redirect');
    
    if (redirectUrl && protectedRoutes.some(route => redirectUrl.startsWith(route))) {
      // Redirect to the requested page
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }
    
    // Smart routing based on user state
    if (isFirstTimeUser || lawFirmSetupRequired) {
      return NextResponse.redirect(new URL('/onboarding/setup', request.url));
    }
    
    // Default redirect to dashboard for existing users
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Handle root route
  if (pathname === '/') {
    if (isAuthenticated) {
      // Smart routing based on user state for authenticated users
      if (isFirstTimeUser || lawFirmSetupRequired) {
        return NextResponse.redirect(new URL('/onboarding/setup', request.url));
      }
      return NextResponse.redirect(new URL('/dashboard', request.url));
    } else {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Special handling for forgot password flow
  if (pathname === '/forgot-password/confirm') {
    const username = request.nextUrl.searchParams.get('username');
    if (!username) {
      // Redirect to forgot password page if no username provided
      return NextResponse.redirect(new URL('/forgot-password', request.url));
    }
  }

  // Special handling for invitation acceptance
  if (pathname === '/accept-invitation') {
    const token = request.nextUrl.searchParams.get('code') || 
                  request.nextUrl.searchParams.get('token');
    if (!token) {
      // Redirect to login if no invitation token provided
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Allow all other requests to proceed
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
};