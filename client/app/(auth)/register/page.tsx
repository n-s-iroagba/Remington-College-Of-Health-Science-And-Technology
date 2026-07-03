'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { API } from '../../config/api';
import { ROUTES } from '../../config/routes';
import { apiClient } from '../../lib/api-client';

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  const registerMutation = useMutation({
    mutationFn: async (data: { email: string; password: string; firstName: string; lastName: string }) => {
      const response = await apiClient.post(API.AUTH.REGISTER, data);
      return response.data;
    },
    onSuccess: () => {
      setIsRegistered(true);
    },
    onError: (error: any) => {
      console.error('Registration failed:', error);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate({ email, password, firstName, lastName });
  };

  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden bg-[#0b1326] text-white">
      {/* Decorative Animated Background */}
      <div className="absolute inset-0 z-0 opacity-40 blur-[80px]">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '10s' }}></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
      </div>

      <main className="w-full max-w-[500px] px-4 md:px-0 z-10 my-12">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Applicant Registration</h1>
          <p className="text-sm text-text-secondary">Begin your journey toward medical excellence</p>
        </div>

        {/* Glassmorphic Register Card */}
        <div className="bg-secondary/70 backdrop-blur-xl border border-surface-variant p-8 rounded-xl shadow-2xl">
          {isRegistered ? (
            <div className="text-center py-6" data-testid="registration-success">
              <span className="material-symbols-outlined text-[48px] text-green-500 mb-4">mark_email_unread</span>
              <h2 className="text-xl font-bold mb-2">Verify Your Email</h2>
              <p className="text-sm text-text-secondary mb-6">
                Your account has been created successfully! A verification link has been sent to <strong className="text-white">{email}</strong>. Please verify your email before logging in.
              </p>
              <Link href={ROUTES.AUTH.LOGIN} className="w-full inline-block bg-primary text-white px-6 py-4 rounded-xl font-medium hover:bg-primary-hover transition-all">
                Continue to Login
              </Link>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit} data-testid="form-register">
            {registerMutation.isError && (
              <div className="p-3 bg-error/20 border border-error rounded text-error text-sm">
                Registration failed. Email might already be in use.
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-text-secondary block tracking-wider mb-2" htmlFor="firstName">FIRST NAME</label>
                <input
                  id="firstName"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-[#0b1326] border border-surface-variant rounded-xl px-4 py-3 text-white text-sm placeholder:text-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300"
                  placeholder="John"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-text-secondary block tracking-wider mb-2" htmlFor="lastName">LAST NAME</label>
                <input
                  id="lastName"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full bg-[#0b1326] border border-surface-variant rounded-xl px-4 py-3 text-white text-sm placeholder:text-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300"
                  placeholder="Doe"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-text-secondary block tracking-wider mb-2" htmlFor="email">EMAIL ADDRESS</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary text-[20px]">mail</span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0b1326] border border-surface-variant rounded-xl pl-12 pr-4 py-3.5 text-white text-base placeholder:text-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300"
                  placeholder="name@remington.edu"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-text-secondary block tracking-wider mb-2" htmlFor="password">PASSWORD</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary text-[20px]">lock</span>
                <input
                  id="password"
                  type="password"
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
              disabled={registerMutation.isPending}
              className="w-full bg-primary text-white text-lg font-medium py-4 rounded-xl shadow-lg border-t border-white/10 hover:bg-primary-hover active:scale-[0.98] transition-all duration-200 mt-6 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {registerMutation.isPending ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span> Processing...
                </>
              ) : (
                <>
                  Create Account
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>person_add</span>
                </>
              )}
            </button>
            </form>
          )}

          {!isRegistered && (
            <div className="mt-6 text-center">
              <span className="text-sm text-text-secondary">Already have an account? </span>
              <Link href={ROUTES.AUTH.LOGIN} className="text-sm font-semibold text-primary hover:text-primary-hover transition-all">
                Sign In
              </Link>
            </div>
          )}
        </div>

        <footer className="mt-8 text-center">
          <p className="text-sm text-text-secondary opacity-70 mb-2">
            © 2024 Remington College. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
