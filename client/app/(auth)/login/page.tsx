'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { API } from '../../config/api';
import { ROUTES } from '../../config/routes';
import { apiClient } from '../../lib/api-client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const response = await apiClient.post(API.AUTH.LOGIN, credentials);
      return response.data;
    },
    onSuccess: (data: any) => {
      if (data.token && typeof window !== 'undefined') {
        localStorage.setItem('token', data.token);
      }

      // Route based on role
      router.push(ROUTES.DASHBOARD.APPLICANT);
    },
    onError: (error: any) => {
      console.error('Login failed:', error);
      // Would normally show toast notification here
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden bg-[#0b1326] text-white">
      {/* Decorative Animated Background */}
      <div className="absolute inset-0 z-0 opacity-40 blur-[80px]">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '10s' }}></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
      </div>

      <main className="w-full max-w-[480px] px-4 md:px-0 z-10">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Remington College</h1>
          <p className="text-sm text-text-secondary">Medical Excellence Through Academic Precision</p>
        </div>

        {/* Glassmorphic Login Card */}
        <div className="bg-secondary/70 backdrop-blur-xl border border-surface-variant p-8 rounded-xl shadow-2xl">
          {/* Removed roleMode selector and expanded staff options */}

          {/* Login Form */}
          <form className="space-y-4" onSubmit={handleSubmit} data-testid="form-login">
            {loginMutation.isError && (
              <div className="p-3 bg-error/20 border border-error rounded text-error text-sm">
                Authentication failed. Please check your credentials.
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

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-text-secondary block tracking-wider" htmlFor="password">PASSWORD</label>
                <Link href={ROUTES.AUTH.FORGOT_PASSWORD} className="text-xs font-semibold text-primary hover:text-primary-hover transition-all">
                  Forgot?
                </Link>
              </div>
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

            <button
              type="submit"
              data-testid="button-submit"
              disabled={loginMutation.isPending}
              className="w-full bg-primary text-white text-lg font-medium py-4 rounded-xl shadow-lg border-t border-white/10 hover:bg-primary-hover active:scale-[0.98] transition-all duration-200 mt-4 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loginMutation.isPending ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span> Authenticating...
                </>
              ) : (
                <>
                  Access Portal
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_forward</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-surface-variant"></div>
            <span className="text-xs font-semibold text-surface-variant tracking-widest">SECURE ACCESS</span>
            <div className="h-px flex-1 bg-surface-variant"></div>
          </div>

          <div className="mt-8 flex justify-center items-center gap-6">
            <div className="flex items-center gap-2 text-surface-variant opacity-80">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span className="text-[10px] font-semibold tracking-wider">Powered By VantTech Ltd.</span>
            </div>

          </div>
        </div>

        <footer className="mt-8 text-center">
          <p className="text-sm text-text-secondary opacity-70 mb-2">
            © 2024 Remington College. All rights reserved. Built for Medical Excellence.
          </p>
          <div className="flex justify-center gap-4">
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
