'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { API } from '../../../config/api';
import { ROUTES } from '../../../config/routes';
import { apiClient } from '../../../lib/api-client';

export default function StaffLoginPage() {
  const router = useRouter();
  const [selectedStaffRole, setSelectedStaffRole] = useState('admission-officer');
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

      // Staff routing logic based on selected staff role
      switch (selectedStaffRole) {
        case 'administrator':
        case 'system-admin':
          router.push(ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL);
          break;
        case 'chairman':
          router.push(ROUTES.DASHBOARD.BOARD);
          break;
        case 'ict-officer':
          router.push(ROUTES.DASHBOARD.ICT_OFFICER);
          break;
        case 'head-admissions':
          router.push(ROUTES.DASHBOARD.HEAD_ADMISSIONS);
          break;
        case 'head-ict':
          router.push(ROUTES.DASHBOARD.HEAD_ICT);
          break;
        default:
          router.push(ROUTES.DASHBOARD.ADMIN);
      }
    },
    onError: (error: any) => {
      console.error('Login failed:', error);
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
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#800020] rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '10s' }}></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#ffb3b5] rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
      </div>

      <main className="w-full max-w-[480px] px-4 md:px-0 z-10">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Remington College</h1>
          <p className="text-sm text-[#e0bfbf]">Secure Staff & Administrative Portal</p>
        </div>

        {/* Glassmorphic Login Card */}
        <div className="bg-[#171f33]/80 backdrop-blur-xl border border-[#334155] p-8 rounded-xl shadow-2xl">
          <div className="mb-8">
            <label className="text-xs font-semibold text-[#e0bfbf] mb-2 block tracking-wider">AUTHORIZATION LEVEL</label>
            <div className="mt-2">
              <select
                data-testid="select-role"
                value={selectedStaffRole}
                onChange={(e) => setSelectedStaffRole(e.target.value)}
                className="w-full bg-[#060e20] border border-[#334155] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#800020] transition-all"
              >
                <option value="admission-officer">Admission Officer</option>
                <option value="ict-officer">ICT Officer</option>
                <option value="head-admissions">Head of Admissions</option>
                <option value="head-ict">Head of ICT</option>
                <option value="administrator">System Administrator</option>
                <option value="chairman">School Board Chairman</option>
              </select>
            </div>
          </div>

          {/* Login Form */}
          <form className="space-y-4" onSubmit={handleSubmit} data-testid="form-login">
            {loginMutation.isError && (
              <div className="p-3 bg-red-900/40 border border-red-500/50 rounded text-red-200 text-sm">
                Authentication failed. Please check your credentials.
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-[#e0bfbf] block tracking-wider mb-2" htmlFor="email">STAFF EMAIL</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#e0bfbf] text-[20px]">badge</span>
                <input
                  id="email"
                  type="email"
                  data-testid="input-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0b1326] border border-[#334155] rounded-xl pl-12 pr-4 py-3.5 text-white text-base placeholder:text-[#334155] focus:border-[#800020] focus:ring-1 focus:ring-[#800020] outline-none transition-all duration-300"
                  placeholder="staff@remington.edu"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-[#e0bfbf] block tracking-wider" htmlFor="password">PASSWORD</label>
                <Link href={ROUTES.AUTH.FORGOT_PASSWORD} className="text-xs font-semibold text-[#ffb3b5] hover:text-[#ffb3b5]/80 transition-all">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#e0bfbf] text-[20px]">lock</span>
                <input
                  id="password"
                  type="password"
                  data-testid="input-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0b1326] border border-[#334155] rounded-xl pl-12 pr-4 py-3.5 text-white text-base placeholder:text-[#334155] focus:border-[#800020] focus:ring-1 focus:ring-[#800020] outline-none transition-all duration-300"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              data-testid="button-submit"
              disabled={loginMutation.isPending}
              className="w-full bg-[#800020] text-white text-lg font-medium py-4 rounded-xl shadow-lg border-t border-white/10 hover:bg-[#af2b3e] active:scale-[0.98] transition-all duration-200 mt-4 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loginMutation.isPending ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span> Authenticating...
                </>
              ) : (
                <>
                  Access Admin Portal
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>login</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#334155]"></div>
            <span className="text-xs font-semibold text-[#334155] tracking-widest">INTERNAL NETWORK</span>
            <div className="h-px flex-1 bg-[#334155]"></div>
          </div>
        </div>
      </main>
    </div>
  );
}
