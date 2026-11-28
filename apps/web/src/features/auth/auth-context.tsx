'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  ChangePasswordPayload,
  CustomerAddressInput,
  CustomerProfile,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  UpdateProfilePayload,
} from '@vmi/contracts';

export interface AuthActionResult {
  ok: boolean;
  error?: string;
  code?: string;
  requiresVerification?: boolean;
}

interface AuthResponseBody {
  authenticated?: boolean;
  customer?: CustomerProfile | null;
  requiresVerification?: boolean;
  error?: string;
  code?: string;
}

interface AuthContextValue {
  customer: CustomerProfile | null;
  loading: boolean;
  refreshCustomer: () => Promise<void>;
  login: (input: LoginPayload) => Promise<AuthActionResult>;
  register: (input: RegisterPayload) => Promise<AuthActionResult>;
  logout: () => Promise<void>;
  updateProfile: (input: UpdateProfilePayload) => Promise<AuthActionResult>;
  changePassword: (input: ChangePasswordPayload) => Promise<AuthActionResult>;
  requestPasswordReset: (email: string) => Promise<AuthActionResult>;
  resetPassword: (input: ResetPasswordPayload) => Promise<AuthActionResult>;
  verifyAccount: (token: string, password?: string) => Promise<AuthActionResult>;
  addAddress: (input: CustomerAddressInput) => Promise<AuthActionResult>;
  removeAddress: (id: string) => Promise<AuthActionResult>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshCustomer = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      if (!res.ok) {
        setCustomer(null);
        return;
      }
      const data = (await res.json()) as AuthResponseBody;
      setCustomer(data.authenticated && data.customer ? data.customer : null);
    } catch {
      setCustomer(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(res => (res.ok ? (res.json() as Promise<AuthResponseBody>) : null))
      .then(data => {
        if (!active) return;
        setCustomer(data?.authenticated && data.customer ? data.customer : null);
      })
      .catch(() => {
        if (!active) return;
        setCustomer(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const authMutate = useCallback(
    async (
      url: string,
      method: 'POST' | 'PATCH' | 'DELETE',
      body?: unknown,
      syncCustomer = true,
    ): Promise<AuthActionResult> => {
      try {
        const res = await fetch(url, {
          method,
          headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
          body: body !== undefined ? JSON.stringify(body) : undefined,
          cache: 'no-store',
        });
        const data = (await res.json()) as AuthResponseBody;
        if (!res.ok) {
          return {
            ok: false,
            error: data.error ?? 'Request failed',
            code: data.code,
          };
        }
        if (syncCustomer && 'customer' in data) {
          setCustomer(data.customer ?? null);
        }
        return {
          ok: true,
          requiresVerification: Boolean(data.requiresVerification),
        };
      } catch {
        return {
          ok: false,
          error: 'Network error. Please try again.',
          code: 'NETWORK_ERROR',
        };
      }
    },
    [],
  );

  const login = useCallback(
    (input: LoginPayload) => authMutate('/api/auth/login', 'POST', input),
    [authMutate],
  );

  const register = useCallback(
    (input: RegisterPayload) => authMutate('/api/auth/register', 'POST', input),
    [authMutate],
  );

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', cache: 'no-store' });
    } finally {
      setCustomer(null);
    }
  }, []);

  const updateProfile = useCallback(
    (input: UpdateProfilePayload) => authMutate('/api/auth/profile', 'PATCH', input),
    [authMutate],
  );

  const changePassword = useCallback(
    (input: ChangePasswordPayload) =>
      authMutate('/api/auth/password', 'POST', input, false),
    [authMutate],
  );

  const requestPasswordReset = useCallback(
    (email: string) =>
      authMutate('/api/auth/forgot-password', 'POST', { email }, false),
    [authMutate],
  );

  const resetPassword = useCallback(
    (input: ResetPasswordPayload) =>
      authMutate('/api/auth/reset-password', 'POST', input),
    [authMutate],
  );

  const verifyAccount = useCallback(
    (token: string, password?: string) =>
      authMutate('/api/auth/verify', 'POST', { token, password }),
    [authMutate],
  );

  const addAddress = useCallback(
    (input: CustomerAddressInput) => authMutate('/api/auth/addresses', 'POST', input),
    [authMutate],
  );

  const removeAddress = useCallback(
    (id: string) =>
      authMutate(`/api/auth/addresses/${encodeURIComponent(id)}`, 'DELETE'),
    [authMutate],
  );

  return (
    <AuthContext.Provider
      value={{
        customer,
        loading,
        refreshCustomer,
        login,
        register,
        logout,
        updateProfile,
        changePassword,
        requestPasswordReset,
        resetPassword,
        verifyAccount,
        addAddress,
        removeAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}