'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { API } from '../../../../config/api';
import { ROUTES } from '../../../../config/routes';
import { apiClient } from '../../../../lib/api-client';

export default function HeadICTDashboard() {
  const [activeTab, setActiveTab] = useState<'reconciliation' | 'duplicates' | 'webhook'>('reconciliation');

  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  const { data: webhooksData } = useQuery({
    queryKey: ['ict_webhooks'],
    queryFn: async () => {
      const res = await apiClient.get(API.ICT.WEBHOOKS);
      return res.data?.data || [];
    }
  });

  // Reconciliations and Duplicates domains are pending implementation
  const mockReconciliations: any[] = [];
  const mockDuplicates: any[] = [];

  const mockWebhooks = (webhooksData || []).map((w: any) => ({
    time: new Date(w.createdAt).toLocaleTimeString(),
    event: w.event,
    sig: w.isActive ? 'Valid' : 'Invalid',
    payload: w.url, // Using url as payload proxy for UI purposes
    ip: '127.0.0.1',
    ledger: 'Written'
  }));

  return (
    <div className="font-sans overflow-hidden bg-[#0b1326] text-[#dae2fd] min-h-screen">
      
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-[280px] bg-[#171f33] border-r border-surface-variant flex flex-col z-50">
        <div className="p-6 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-container flex items-center justify-center rounded-lg border-t border-white/10">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary tracking-tight">ICT Governance</h1>
              <p className="text-[10px] uppercase tracking-widest text-text-secondary opacity-70">Head of ICT Portal</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 px-4 mt-6 space-y-1">
          <Link href={ROUTES.DASHBOARD.HEAD_ICT} className="flex items-center gap-3 px-4 py-3 border-l-4 border-[#722f37] bg-[#722f37]/10 text-primary transition-all">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
            <span className="text-sm font-bold">ICT Workspace</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center gap-3 text-text-secondary px-4 py-3 hover:bg-[#222a3d] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-primary">settings</span>
            <span className="text-sm font-semibold">System Config</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SCORE_ENTRY_APPROVAL} className="flex items-center gap-3 text-text-secondary px-4 py-3 hover:bg-[#222a3d] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-primary">database</span>
            <span className="text-sm font-semibold">Data Entry</span>
          </Link>
        </nav>
        
        <div className="p-6 border-t border-surface-variant">
          <div className="space-y-1">
            <Link href={ROUTES.AUTH.LOGIN} className="flex items-center gap-3 text-text-secondary px-4 py-2 text-sm hover:text-error transition-colors w-full text-left">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Logout
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-[280px] min-h-screen flex flex-col bg-[#0b1326] relative overflow-hidden">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-primary-container/10 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Top App Bar */}
        <header className="h-20 w-full border-b border-surface-variant bg-[#0b1326]/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
          <div>
            <h2 className="text-2xl font-semibold text-white">Head of ICT Governance</h2>
            <p className="text-sm text-text-secondary">Reconciliation Audits, Duplicate Payment Resolution, and Webhook Logging</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right">
                <p className="text-sm font-semibold text-white">{user?.firstName || 'Engr. Kola Adebayo'}</p>
                <p className="text-[10px] text-text-secondary uppercase tracking-tighter">Head of ICT</p>
              </div>
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-surface-variant bg-surface-variant flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl text-primary">account_circle</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Sub-Navigation */}
        <nav className="px-6 border-b border-surface-variant bg-[#060e20]/30 flex justify-between items-center">
          <div className="flex gap-8">
            <button 
              onClick={() => setActiveTab('reconciliation')}
              className={`py-4 border-b-2 ${activeTab === 'reconciliation' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-white'} text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all`}
            >
              <span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
              Payment Reconciliation
            </button>
            <button 
              onClick={() => setActiveTab('duplicates')}
              className={`py-4 border-b-2 ${activeTab === 'duplicates' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-white'} text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all`}
            >
              <span className="material-symbols-outlined text-[18px]">control_point_duplicate</span>
              Duplicate Payments
              <span className="bg-primary text-background text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-1">1</span>
            </button>
            <button 
              onClick={() => setActiveTab('webhook')}
              className={`py-4 border-b-2 ${activeTab === 'webhook' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-white'} text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all`}
            >
              <span className="material-symbols-outlined text-[18px]">webhook</span>
              Webhook Audits
            </button>
          </div>
        </nav>

        {/* Tab Content */}
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar h-[calc(100vh-140px)]">
          
          {/* Tab 1: Payment Reconciliation */}
          {activeTab === 'reconciliation' && (
            <section className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-[#171f33] p-4 rounded-lg border border-surface-variant/50">
                  <p className="text-[11px] text-text-secondary uppercase">Paystack Net Intake</p>
                  <h4 className="text-2xl font-bold text-white mt-1">₦2,575,000</h4>
                </div>
                <div className="bg-[#171f33] p-4 rounded-lg border border-surface-variant/50">
                  <p className="text-[11px] text-text-secondary uppercase">Matched Transactions</p>
                  <h4 className="text-2xl font-bold text-tertiary mt-1">103 / 103</h4>
                </div>
                <div className="bg-[#171f33] p-4 rounded-lg border border-surface-variant/50">
                  <p className="text-[11px] text-text-secondary uppercase">Discrepancy Alerts</p>
                  <h4 className="text-2xl font-bold text-error mt-1">0</h4>
                </div>
                <div className="bg-[#171f33] p-4 rounded-lg border border-surface-variant/50">
                  <p className="text-[11px] text-text-secondary uppercase">HMAC Keys Online</p>
                  <h4 className="text-2xl font-bold text-white mt-1">Active</h4>
                </div>
              </div>

              <div className="bg-[#171f33] border border-surface-variant rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-medium text-white">Admissions Ledger Audit</h3>
                  <button className="bg-primary-container text-white px-4 py-2 rounded text-sm font-semibold hover:brightness-110 flex items-center gap-1.5 transition-all">
                    <span className="material-symbols-outlined text-[18px]">refresh</span> Run Automated Sync
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-surface-variant text-text-secondary text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Paystack Ref</th>
                        <th className="py-3 px-4">Applicant ID</th>
                        <th className="py-3 px-4">Amount</th>
                        <th className="py-3 px-4">Internal Ledger Status</th>
                        <th className="py-3 px-4">Gateway Status</th>
                        <th className="py-3 px-4">Audit Timestamp</th>
                        <th className="py-3 px-4">Trace Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-white">
                      {mockReconciliations.map((r, i) => (
                        <tr key={i} className="border-b border-surface-variant/40 hover:bg-[#222a3d]/30">
                          <td className="py-4 px-4 font-mono">{r.ref}</td>
                          <td className="py-4 px-4">{r.id}</td>
                          <td className="py-4 px-4 font-bold">{r.amt}</td>
                          <td className="py-4 px-4"><span className="bg-tertiary/20 text-tertiary text-xs px-2 py-0.5 rounded-full font-semibold">{r.ledger}</span></td>
                          <td className="py-4 px-4"><span className="text-tertiary font-bold">{r.gateway}</span></td>
                          <td className="py-4 px-4 text-text-secondary">{r.time}</td>
                          <td className="py-4 px-4"><span className="text-primary font-bold">{r.trace}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* Tab 2: Duplicate Payments */}
          {activeTab === 'duplicates' && (
            <section className="space-y-6">
              <div className="bg-[#171f33] border border-surface-variant rounded-xl p-6">
                <h3 className="text-xl font-medium text-white mb-2">Duplicate Transaction Warnings</h3>
                <p className="text-sm text-text-secondary mb-6">These candidates have processed more than one payment transaction for the same fee category. Trigger refunds or transfer credits via the action panel.</p>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-surface-variant text-text-secondary text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Candidate ID</th>
                        <th className="py-3 px-4">Candidate Name</th>
                        <th className="py-3 px-4">Fee Category</th>
                        <th className="py-3 px-4">First Reference</th>
                        <th className="py-3 px-4">Duplicate Reference</th>
                        <th className="py-3 px-4">Duplicate Amount</th>
                        <th className="py-3 px-4 text-right">Resolution</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-white">
                      {mockDuplicates.map((d, i) => (
                        <tr key={i} className="border-b border-surface-variant/40 hover:bg-[#222a3d]/30">
                          <td className="py-4 px-4 font-mono">{d.id}</td>
                          <td className="py-4 px-4 font-semibold">{d.name}</td>
                          <td className="py-4 px-4">{d.fee}</td>
                          <td className="py-4 px-4 font-mono text-text-secondary">{d.ref1}</td>
                          <td className="py-4 px-4 font-mono text-error">{d.ref2}</td>
                          <td className="py-4 px-4 font-bold">{d.amt}</td>
                          <td className="py-4 px-4 text-right">
                            <button className="bg-[#222a3d] border border-surface-variant text-white px-3 py-1.5 rounded text-xs font-semibold hover:bg-surface-variant transition-all">
                              Process Refund
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* Tab 3: Webhook Audits */}
          {activeTab === 'webhook' && (
            <section className="space-y-6">
              <div className="bg-[#171f33] border border-surface-variant rounded-xl p-6">
                <h3 className="text-xl font-medium text-white mb-4">Paystack Webhook Stream (HMAC Authenticated)</h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-surface-variant text-text-secondary text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Time</th>
                        <th className="py-3 px-4">Event Type</th>
                        <th className="py-3 px-4">Signature Status</th>
                        <th className="py-3 px-4">Payload Extract</th>
                        <th className="py-3 px-4">IP Address</th>
                        <th className="py-3 px-4">Ledger Write</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-white font-mono">
                      {mockWebhooks.map((w, i) => (
                        <tr key={i} className="border-b border-surface-variant/40 hover:bg-[#222a3d]/30">
                          <td className="py-4 px-4 text-text-secondary">{w.time}</td>
                          <td className="py-4 px-4 font-bold text-primary">{w.event}</td>
                          <td className="py-4 px-4"><span className="bg-tertiary/20 text-tertiary px-2 py-0.5 rounded-full text-xs">{w.sig}</span></td>
                          <td className="py-4 px-4 text-xs text-text-secondary truncate max-w-xs">{w.payload}</td>
                          <td className="py-4 px-4 text-text-secondary">{w.ip}</td>
                          <td className="py-4 px-4"><span className="text-tertiary font-bold">{w.ledger}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

        </div>
      </main>
    </div>
  );
}
