'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { API } from '../../config/api';
import { ROUTES } from '../../config/routes';
import { apiClient } from '../../lib/api-client';

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const resetMutation = useMutation({
    mutationFn: async (data: { password: string; token: string }) => {
      const response = await apiClient.post(API.AUTH.RESET_PASSWORD, data);
      return response.data;
    },
    onSuccess: () => {
      // Redirect to login on success
      router.push(ROUTES.AUTH.LOGIN);
    },
    onError: (err: any) => {
      console.error('Password reset failed:', err);
      setError('Password reset failed. The token may be expired or invalid.');
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      setError('Invalid or missing recovery token.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    resetMutation.mutate({ password, token });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit} data-testid="form-reset-password">
      {(error || resetMutation.isError) && (
        <div className="p-3 bg-error/20 border border-error rounded text-error text-sm">
          {error || 'An error occurred processing your request.'}
        </div>
      )}

      <div>
        <label className="text-xs font-semibold text-text-secondary block tracking-wider mb-2" htmlFor="password">NEW PASSWORD</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary text-[20px]">lock</span>
          <input
            id="password"
            type="password"
            data-testid="input-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#0b1326] border border-surface-variant rounded-xl pl-12 pr-4 py-3.5 text-white text-base placeholder:text-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300"
            placeholder="••••••••"
            required
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-text-secondary block tracking-wider mb-2" htmlFor="confirmPassword">CONFIRM PASSWORD</label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary text-[20px]">lock_reset</span>
          <input
            id="confirmPassword"
            type="password"
            data-testid="input-confirm-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full bg-[#0b1326] border border-surface-variant rounded-xl pl-12 pr-4 py-3.5 text-white text-base placeholder:text-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300"
            placeholder="••••••••"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        data-testid="button-submit"
        disabled={resetMutation.isPending}
        className="w-full bg-primary text-white text-lg font-medium py-4 rounded-xl shadow-lg border-t border-white/10 hover:bg-primary-hover active:scale-[0.98] transition-all duration-200 mt-4 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {resetMutation.isPending ? (
          <>
            <span className="material-symbols-outlined animate-spin">progress_activity</span> Processing...
          </>
        ) : (
          <>
            Reset Password
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>update</span>
          </>
        )}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden bg-[#0b1326] text-white">
      {/* Decorative Animated Background */}
      <div className="absolute inset-0 z-0 opacity-40 blur-[80px]">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '10s' }}></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
      </div>

      <main className="w-full max-w-[480px] px-4 md:px-0 z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Set New Password</h1>
          <p className="text-sm text-text-secondary">Please enter your new secure password below</p>
        </div>

        <div className="bg-secondary/70 backdrop-blur-xl border border-surface-variant p-8 rounded-xl shadow-2xl">
          <Suspense fallback={<div className="text-center p-4">Loading secure connection...</div>}>
            <ResetPasswordForm />
          </Suspense>

          <div className="mt-8 text-center">
            <Link href={ROUTES.AUTH.LOGIN} className="text-sm font-semibold text-primary hover:text-primary-hover transition-all">
              &larr; Back to Login
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
