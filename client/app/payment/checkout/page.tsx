'use client';

import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import { API } from '../../../config/api';
import { ROUTES } from '../../../config/routes';
import { apiClient } from '../../../lib/api-client';

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isAcceptance = searchParams.get('type') === 'acceptance';

  const [activeTab, setActiveTab] = useState<'card' | 'bank' | 'ussd'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  // Values based on type
  const feeTitle = isAcceptance ? "Remington College Acceptance Fee" : "Remington College Application Fee";
  const progressStep = isAcceptance ? "Step 5: Acceptance Fee" : "Step 3: Secure Payment";
  const feeAmountStr = isAcceptance ? "50,000.00" : "6,000.00";
  const serviceChargeStr = isAcceptance ? "500.00" : "150.00";
  const totalAmountStr = isAcceptance ? "50,500.00" : "6,150.00";

  // Using a static ID for the demo if application is not fetched, or we could fetch application context.
  // In a real app we'd fetch applications to get the ID. For checkout, the INITIALIZE endpoint handles it.
  const initializePaymentMutation = useMutation({
    mutationFn: async (data: { type: 'APPLICATION' | 'ACCEPTANCE', metadata: any }) => {
      const res = await apiClient.post(API.PAYMENTS.INITIALIZE, data);
      return res.data;
    },
    onSuccess: (data) => {
      // In a real Paystack flow, data would contain `authorization_url` to redirect to.
      // Here, we simulate the webhook processing instantly for UX.
      if (data.authorizationUrl) {
        window.location.href = data.authorizationUrl;
      } else {
        alert('Payment Successful!');
        router.push(ROUTES.DASHBOARD.APPLICANT);
      }
    },
    onError: (error) => {
      console.error('Payment initialization failed:', error);
      alert('Payment initialization failed. Check your network or credentials.');
    }
  });

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    initializePaymentMutation.mutate({
      type: isAcceptance ? 'ACCEPTANCE' : 'APPLICATION',
      metadata: {
        paymentMethod: activeTab,
        // Card details would normally be tokenized by Paystack JS, not sent to our backend.
      }
    });
  };

  return (
    <div className="font-sans text-base bg-[#0b1326] text-[#dae2fd] overflow-x-hidden min-h-screen selection:bg-primary-hover selection:text-white">
      {/* TopNavBar */}
      <nav className="bg-[#0b1326] border-b border-surface-variant sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-4 md:px-12 max-w-[1440px] mx-auto h-16">
          <div className="text-xl font-bold text-primary">
            Remington College
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <Link href={ROUTES.DASHBOARD.APPLICANT} className="text-text-secondary font-medium hover:bg-[#131b2e] transition-colors duration-200 px-3 py-1 rounded">Dashboard</Link>
          </div>
        </div>
      </nav>

      <main className="min-h-[calc(100vh-128px)] max-w-[1440px] mx-auto px-4 md:px-12 py-8">
        {/* Application Progress Indicator */}
        <div className="w-full max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">{progressStep}</span>
            <span className="text-xs font-semibold text-text-secondary">Secure Checkout</span>
          </div>
          <div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: '75%' }}></div>
          </div>
        </div>

        {/* Main Checkout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Payment Summary */}
          <div className="lg:col-span-5 space-y-8">
            <section className="bg-[#1e293b]/70 backdrop-blur-md rounded-xl p-8 shadow-2xl border border-surface-variant">
              <h1 className="text-2xl font-medium text-white mb-6">Payment Summary</h1>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-surface-variant">
                  <div>
                    <p className="text-white font-medium">{feeTitle}</p>
                    <p className="text-sm text-text-secondary">2024/2025 Academic Session</p>
                  </div>
                  <span className="text-white font-semibold">₦ {feeAmountStr}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-surface-variant">
                  <div>
                    <p className="text-white font-medium">Service Charge</p>
                    <p className="text-sm text-text-secondary">Portal Maintenance Fee</p>
                  </div>
                  <span className="text-white font-semibold">₦ {serviceChargeStr}</span>
                </div>
                <div className="flex justify-between items-center pt-4">
                  <span className="text-lg font-bold text-white">Total Amount</span>
                  <span className="text-xl font-bold text-primary">₦ {totalAmountStr}</span>
                </div>
              </div>

              {/* Security Badge Card */}
              <div className="bg-[#131b2e] border border-surface-variant rounded-lg p-6 flex items-start space-x-4">
                <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">Guaranteed Security</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">Payments secured via Paystack. No card details are stored on our servers. All transactions are encrypted using industry-standard protocols.</p>
                </div>
              </div>
            </section>

            {/* Help Desk Card */}
            <div className="p-6 border border-surface-variant rounded-xl bg-[#060e20]">
              <div className="flex items-center space-x-3 mb-2">
                <span className="material-symbols-outlined text-success">help_outline</span>
                <span className="font-medium text-white">Need Assistance?</span>
              </div>
              <p className="text-sm text-text-secondary">Contact our admissions support at support@remington.edu.ng or call +234 (0) 800-REMINGTON.</p>
            </div>
          </div>

          {/* Right Column: Paystack Modal Simulation */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-[500px] bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row min-h-[500px]">
              
              {/* Paystack Sidebar */}
              <div className="w-full md:w-32 bg-slate-50 border-r border-slate-200 flex md:flex-col items-center md:py-8 overflow-x-auto md:overflow-visible">
                <div className="p-4 md:mb-8 font-bold text-slate-800 text-lg">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white mb-2 mx-auto">
                    =
                  </div>
                  PAYSTACK
                </div>
                <div className="flex md:flex-col w-full">
                  <button 
                    onClick={() => setActiveTab('card')}
                    className={`flex-1 md:w-full py-4 px-2 flex flex-col items-center transition-colors ${activeTab === 'card' ? 'border-l-4 border-primary bg-primary/10 text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <span className="material-symbols-outlined text-xl mb-1">credit_card</span>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Card</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('bank')}
                    className={`flex-1 md:w-full py-4 px-2 flex flex-col items-center transition-colors ${activeTab === 'bank' ? 'border-l-4 border-primary bg-primary/10 text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <span className="material-symbols-outlined text-xl mb-1">account_balance</span>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Bank</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('ussd')}
                    className={`flex-1 md:w-full py-4 px-2 flex flex-col items-center transition-colors ${activeTab === 'ussd' ? 'border-l-4 border-primary bg-primary/10 text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <span className="material-symbols-outlined text-xl mb-1">dialpad</span>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">USSD</span>
                  </button>
                </div>
              </div>

              {/* Paystack Content Area */}
              <div className="flex-1 p-8 bg-white flex flex-col text-slate-900">
                <div className="mb-8">
                  <h2 className="text-slate-900 font-bold text-lg">Use your card to pay</h2>
                  <p className="text-slate-500 text-sm">Enter your card details to complete payment</p>
                </div>
                
                <form className="space-y-6 flex-1" onSubmit={handlePayment} data-testid="form-main">
                  {initializePaymentMutation.isError && (
                     <div className="p-3 bg-red-100 text-red-600 text-sm rounded">Transaction could not be initialized.</div>
                  )}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Card Number</label>
                    <div className="relative">
                      <input 
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full border border-slate-200 rounded px-4 py-3 text-slate-800 placeholder:text-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                        placeholder="0000 0000 0000 0000" 
                        type="text"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">
                        <span className="material-symbols-outlined text-xl">lock</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Expiry Date</label>
                      <input 
                        required
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full border border-slate-200 rounded px-4 py-3 text-slate-800 placeholder:text-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                        placeholder="MM / YY" 
                        type="text"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">CVV</label>
                      <input 
                        required
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        className="w-full border border-slate-200 rounded px-4 py-3 text-slate-800 placeholder:text-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                        placeholder="123" 
                        type="text"
                      />
                    </div>
                  </div>
                  
                  <div className="pt-4 mt-auto">
                    <button 
                      disabled={initializePaymentMutation.isPending}
                      type="submit"
                      className="w-full bg-[#722F37] text-white py-4 rounded-lg font-bold shadow-lg hover:brightness-90 active:scale-95 transition-all flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {initializePaymentMutation.isPending ? (
                        <><span className="material-symbols-outlined animate-spin mr-2">refresh</span> Processing...</>
                      ) : (
                        <>
                          <span>Pay NGN {totalAmountStr}</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </>
                      )}
                    </button>
                    <div className="flex items-center justify-center space-x-2 mt-6">
                      <span className="material-symbols-outlined text-xs text-slate-400" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Secured by Paystack</span>
                    </div>
                  </div>
                </form>

              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#060e20] border-t border-surface-variant mt-8">
        <div className="w-full py-8 px-4 md:px-12 max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-white mb-4 md:mb-0">
            Remington College
          </div>
          <div className="flex flex-wrap justify-center gap-6 mb-4 md:mb-0">
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors">Terms of Service</Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors">Contact Support</Link>
          </div>
          <p className="text-sm text-text-secondary text-center md:text-right">
            © 2024 Remington College Medical Health Science Institution. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function PaymentCheckout() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0b1326] flex items-center justify-center"><span className="text-primary">Loading checkout...</span></div>}>
      <CheckoutContent />
    </Suspense>
  )
}
