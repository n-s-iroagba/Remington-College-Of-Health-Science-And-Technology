'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { API } from '../../config/api';
import { ROUTES } from '../../config/routes';
import { apiClient } from '../../lib/api-client';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const forgotMutation = useMutation({
    mutationFn: async (data: { email: string }) => {
      const response = await apiClient.post(API.AUTH.FORGOT_PASSWORD, data);
      return response.data;
    },
    onSuccess: () => {
      setSuccess(true);
    },
    onError: (error: any) => {
      console.error('Password reset request failed:', error);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    forgotMutation.mutate({ email });
  };

  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden bg-[#0b1326] text-white">
      {/* Decorative Animated Background */}
      <div className="absolute inset-0 z-0 opacity-40 blur-[80px]">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '10s' }}></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
      </div>

      <main className="w-full max-w-[480px] px-4 md:px-0 z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Password Recovery</h1>
          <p className="text-sm text-text-secondary">Enter your email to receive recovery instructions</p>
        </div>

        <div className="bg-secondary/70 backdrop-blur-xl border border-surface-variant p-8 rounded-xl shadow-2xl">
          {success ? (
            <div className="text-center py-6">
              <span className="material-symbols-outlined text-[48px] text-green-500 mb-4">mark_email_read</span>
              <h2 className="text-xl font-bold mb-2">Check your email</h2>
              <p className="text-sm text-text-secondary mb-6">
                We have sent password recovery instructions to your email address.
              </p>
              <Link href={ROUTES.AUTH.LOGIN} className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-hover transition-all">
                Return to Login
              </Link>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit} data-testid="form-forgot-password">
              {forgotMutation.isError && (
                <div className="p-3 bg-error/20 border border-error rounded text-error text-sm">
                  Failed to process request. Please try again.
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-text-secondary block tracking-wider mb-2" htmlFor="email">EMAIL ADDRESS</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary text-[20px]">mail</span>
                  <input
                    id="email"
                    type="email"
                    data-testid="input-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0b1326] border border-surface-variant rounded-xl pl-12 pr-4 py-3.5 text-white text-base placeholder:text-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300"
                    placeholder="name@remington.edu"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                data-testid="button-submit"
                disabled={forgotMutation.isPending}
                className="w-full bg-primary text-white text-lg font-medium py-4 rounded-xl shadow-lg border-t border-white/10 hover:bg-primary-hover active:scale-[0.98] transition-all duration-200 mt-4 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {forgotMutation.isPending ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span> Sending...
                  </>
                ) : (
                  <>
                    Send Recovery Link
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_forward</span>
                  </>
                )}
              </button>
            </form>
          )}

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
