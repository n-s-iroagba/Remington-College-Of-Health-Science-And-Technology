'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { API } from '../../config/api';
import { ROUTES } from '../../config/routes';
import { apiClient } from '../../lib/api-client';

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [emailForResend, setEmailForResend] = useState('');

  const verifyMutation = useMutation({
    mutationFn: async (verifyToken: string) => {
      const response = await apiClient.post(API.AUTH.VERIFY_EMAIL, { token: verifyToken });
      return response.data;
    },
    onSuccess: () => {
      setStatus('success');
    },
    onError: () => {
      setStatus('error');
    }
  });

  const resendMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await apiClient.post(API.AUTH.RESEND_VERIFICATION, { email });
      return response.data;
    }
  });

  useEffect(() => {
    if (token) {
      verifyMutation.mutate(token);
    } else {
      setStatus('error');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <div className="bg-secondary/70 backdrop-blur-xl border border-surface-variant p-8 rounded-xl shadow-2xl" data-testid="verify-email-container">
      {status === 'verifying' && (
        <div className="text-center py-6">
          <span className="material-symbols-outlined animate-spin text-[48px] text-primary mb-4">progress_activity</span>
          <h2 className="text-xl font-bold mb-2">Verifying your email...</h2>
          <p className="text-sm text-text-secondary">Please wait while we validate your secure token.</p>
        </div>
      )}

      {status === 'success' && (
        <div className="text-center py-6">
          <span className="material-symbols-outlined text-[48px] text-green-500 mb-4">verified</span>
          <h2 className="text-xl font-bold mb-2">Email Verified Successfully</h2>
          <p className="text-sm text-text-secondary mb-6">
            Your email address has been verified. You now have full access to the Remington Admissions Portal.
          </p>
          <Link href={ROUTES.AUTH.LOGIN} className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-hover transition-all">
            Proceed to Login
          </Link>
        </div>
      )}

      {status === 'error' && (
        <div className="text-center py-6">
          <span className="material-symbols-outlined text-[48px] text-error mb-4">error</span>
          <h2 className="text-xl font-bold mb-2">Verification Failed</h2>
          <p className="text-sm text-text-secondary mb-6">
            The verification link is invalid or has expired. Please request a new link below.
          </p>
          
          <div className="space-y-4">
            <input
              type="email"
              data-testid="input-resend-email"
              value={emailForResend}
              onChange={(e) => setEmailForResend(e.target.value)}
              placeholder="Enter your email address"
              className="w-full bg-[#0b1326] border border-surface-variant rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-primary"
            />
            <button
              onClick={() => resendMutation.mutate(emailForResend)}
              disabled={resendMutation.isPending || !emailForResend}
              data-testid="button-resend"
              className="w-full bg-surface-variant text-white py-3 rounded-xl hover:bg-white/10 transition-all disabled:opacity-50"
            >
              {resendMutation.isPending ? 'Sending...' : 'Resend Verification Link'}
            </button>
            {resendMutation.isSuccess && (
              <p className="text-green-500 text-sm mt-2">If that email exists, a new link has been sent.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden bg-[#0b1326] text-white">
      <div className="absolute inset-0 z-0 opacity-40 blur-[80px]">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary rounded-full animate-pulse mix-blend-screen" style={{ animationDuration: '10s' }}></div>
      </div>

      <main className="w-full max-w-[480px] px-4 md:px-0 z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Email Verification</h1>
          <p className="text-sm text-text-secondary">Securing your Remington College Account</p>
        </div>
        
        <Suspense fallback={<div className="text-center p-4">Loading secure connection...</div>}>
          <VerifyEmailContent />
        </Suspense>
      </main>
    </div>
  );
}
