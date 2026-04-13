import { AuthUser } from "@/store/slices/authSlice";
import { User } from "@/types";
import { AuthResponse, VerifyMagicLinkResponse } from "@/types/api";

import { baseSlice } from "./apiSlice";

// Auth request/response types

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface LoginResponse {
  user: AuthUser;
  access_token: string;
  token_type: string;
  refresh_token?: string;
}

export interface MagicLinkRequest {
  email: string;
  redirectUrl?: string;
}

export interface SendEmailOtpRequest {
  email: string;
  channel: "email";
}

export interface SocialLoginRequest {
  provider: "google" | "twitter" | "x";
  token: string;
  redirectUrl?: string;
}

export interface OnboardingRequest {
  first_name: string;
  last_name: string;
  address: string;
  phone: string;
  profile_picture?: string;
  country_code: string;
  dob: string; // 2025-12-17T09:10:53.572Z"
}

export interface KycVerificationRequest {
  id_num: string;
  type?: "old_voters_card" | "new_voters_card"; // Only required for Ghana voters card
}

export interface PushSubscriptionRequest {
  auth: string;
  exp_time: string; // ISO date string
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

// API Error Response Interface
export interface ApiErrorDetail {
  type: string;
  loc: (string | number)[];
  msg: string;
  input?: unknown;
  ctx?: {
    expected?: string;
    [key: string]: unknown;
  };
}

export interface ApiErrorResponse {
  detail: ApiErrorDetail[];
}

// Extend the baseSlice with auth-specific endpoints
export const authApi = baseSlice.injectEndpoints({
  endpoints: (builder) => ({
    // User login
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["Auth", "User"],
    }),

    // User registration
    register: builder.mutation<LoginResponse, RegisterRequest>({
      query: (data) => ({
        url: "/auth/register",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth", "User"],
    }),

    // Logout user
    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth", "User"],
    }),

    // Refresh token
    refreshToken: builder.mutation<LoginResponse, void>({
      query: () => ({
        url: "/auth/refresh",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),

    // Forgot password
    forgotPassword: builder.mutation<
      { message: string },
      ForgotPasswordRequest
    >({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: data,
      }),
    }),

    // Reset password
    resetPassword: builder.mutation<{ message: string }, ResetPasswordRequest>({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: data,
      }),
    }),

    sendEmailOtp: builder.mutation<void, SendEmailOtpRequest>({
      query: (body) => ({
        url: "/auth/code",
        method: "POST",
        body,
      }),
    }),

    // Send magic link to email
    sendMagicLink: builder.mutation<
      {
        access_token: string;
        token_type: string;
      },
      MagicLinkRequest
    >({
      query: (data) => ({
        url: "/auth/magiclink",
        method: "POST",
        body: data,
      }),
    }),

    // Verify magic link and get user details
    verifyMagicLink: builder.mutation<
      VerifyMagicLinkResponse,
      { token: string }
    >({
      query: ({ token }) => ({
        url: "/auth/token",
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),

    // Social login with X (Twitter)
    loginWithX: builder.mutation<
      AuthResponse,
      { token: string; redirectUrl?: string }
    >({
      query: (data) => ({
        url: "/auth/x",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth", "User"],
    }),

    // Get user details by token
    getUserDetails: builder.query<AuthResponse, void>({
      query: () => "/auth/me",
      providesTags: ["Auth", "User"],
    }),

    // Check if user is authenticated
    checkAuth: builder.query<{ isAuthenticated: boolean; user?: User }, void>({
      query: () => "/auth/check",
      providesTags: ["Auth"],
    }),

    completeProfile: builder.mutation<void, OnboardingRequest>({
      query: (data) => ({
        url: "/auth/onboarding",
        method: "POST",
        body: data,
      }),
    }),

    kycVerification: builder.mutation<void, KycVerificationRequest>({
      query: (data) => ({
        url: "/auth/verify",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth", "User"],
    }),

    // Save push notification subscription
    saveSubscription: builder.mutation<void, PushSubscriptionRequest>({
      query: (data) => ({
        url: "/auth/subscription",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth", "User"],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useSendEmailOtpMutation,
  useSendMagicLinkMutation,
  useVerifyMagicLinkMutation,
  useLoginWithXMutation,
  useGetUserDetailsQuery,
  useCheckAuthQuery,
  useCompleteProfileMutation,
  useKycVerificationMutation,
  useSaveSubscriptionMutation,
} = authApi;
